import React, { useEffect, useState, useMemo, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '@/redux/store/store';
import { getAllFindings, getFindingsByTactic, getFindingsByTechnique, getFindingsBySubTechnique, updateNote } from '@/redux/asyncthunk/notes';
import { clearFindings } from '@/redux/slices/notesSlice';
import { useLocation } from 'react-router-dom';
import { extractAttackProfileFromPath, titleCaseToSnakeCase } from '@/utils/findingsUtils';
import { attackMatrixData } from '@/components/layout/AppRoutes';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { CheckCircle2, Clock, Circle, X, Download, Loader2 } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { useToast } from '@/components/ui/use-toast';

export const FindingsList: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const location = useLocation();
  const { toast } = useToast();
  const activeProfile = useSelector((state: RootState) => state.profile.activeProfile);
  const profiles = useSelector((state: RootState) => state.profile.profiles);
  const profilesArray = Array.isArray(profiles) ? profiles : [];
  const activeProfileDetails = profilesArray.find(profile => profile.name === activeProfile);
  const currentPathName = location.pathname || '/';

  // Sub-profile context (kept in sync with Notes drawer & navbar selector)
  const [selectedSubProfileId, setSelectedSubProfileId] = useState<string>(
    () => (typeof window !== 'undefined' && localStorage.getItem('selectedSubProfile')) || ''
  );
  const effectiveSubProfileId =
    selectedSubProfileId && selectedSubProfileId !== 'null' ? selectedSubProfileId : '';
  const subprofileId = effectiveSubProfileId || undefined;
  
  // Extract attackProfile from path
  const extractedAttackProfile = extractAttackProfileFromPath(currentPathName);
  
  const { findings, loading } = useSelector((state: RootState) => state.notes);
  const findingsList = Array.isArray(findings) ? findings : [];

  // Filter states
  const [tacticFilter, setTacticFilter] = useState<string>('all');
  const [techniqueFilter, setTechniqueFilter] = useState<string>('all');
  const [subTechniqueFilter, setSubTechniqueFilter] = useState<string>('all');
  
  // Status update loading state
  const [updatingStatusId, setUpdatingStatusId] = useState<string | null>(null);

  // Extract tactics, techniques, and sub-techniques from attackMatrixData
  const tactics = useMemo(() => {
    return attackMatrixData.techniques.map((tactic) => ({
      value: tactic.tactic.toLowerCase().replace(/\s+/g, '_'),
      label: tactic.tactic,
      actualName: tactic.tactic, // Store actual name for path building
    }));
  }, []);

  const techniques = useMemo(() => {
    if (tacticFilter === 'all') return [];
    const selectedTactic = attackMatrixData.techniques.find(
      (t) => t.tactic.toLowerCase().replace(/\s+/g, '_') === tacticFilter
    );
    if (!selectedTactic || !Array.isArray(selectedTactic.sub_tactics)) return [];
    
    return selectedTactic.sub_tactics
      .filter((technique: any) => technique.technique_name)
      .map((technique: any) => ({
        value: technique.techniqueId || technique.technique_name.toLowerCase().replace(/\s+/g, '_'),
        label: technique.technique_name,
        actualName: technique.technique_name, // Store actual name for path building
        techniqueId: technique.techniqueId,
      }));
  }, [tacticFilter]);

  const subTechniques = useMemo(() => {
    if (techniqueFilter === 'all' || !techniqueFilter) return [];
    if (tacticFilter === 'all') return [];
    
    const selectedTactic = attackMatrixData.techniques.find(
      (t) => t.tactic.toLowerCase().replace(/\s+/g, '_') === tacticFilter
    );
    if (!selectedTactic || !Array.isArray(selectedTactic.sub_tactics)) return [];
    
    const selectedTechnique = selectedTactic.sub_tactics.find(
      (t) => (t.techniqueId || (t.technique_name?.toLowerCase().replace(/\s+/g, '_') || '')) === techniqueFilter
    );
    if (!selectedTechnique || !Array.isArray(selectedTechnique.sub_techniques) || selectedTechnique.sub_techniques.length === 0) return [];
    
    return selectedTechnique.sub_techniques
      .filter((subTechnique: any) => subTechnique.subtechnique_name)
      .map((subTechnique: any) => ({
        value: subTechnique.subtechniqueId || subTechnique.subtechnique_name.toLowerCase().replace(/\s+/g, '_'),
        label: subTechnique.subtechnique_name,
        actualName: subTechnique.subtechnique_name, // Store actual name for path building
        subtechniqueId: subTechnique.subtechniqueId,
      }));
  }, [techniqueFilter, tacticFilter]);

  // Build the API path based on selected filters - SIMPLE LOGIC
  const buildFilterPath = useCallback(() => {
    // Sub-technique selected: tactic/technique/subTechnique (e.g., "reconnaissance/active_scanning/scanning_ip_blocks")
    if (subTechniqueFilter !== 'all' && subTechniqueFilter && techniqueFilter !== 'all' && tacticFilter !== 'all') {
      const selectedTactic = tactics.find(t => t.value === tacticFilter);
      const selectedTechnique = techniques.find(t => t.value === techniqueFilter);
      const selectedSubTechnique = subTechniques.find((st: any) => st.value === subTechniqueFilter);
      
      if (selectedTactic && selectedTechnique && selectedSubTechnique) {
        const tacticPath = titleCaseToSnakeCase(selectedTactic.actualName);
        const techniquePath = titleCaseToSnakeCase(selectedTechnique.actualName);
        const subTechniquePath = titleCaseToSnakeCase(selectedSubTechnique.actualName);
        return { path: `${tacticPath}/${techniquePath}/${subTechniquePath}`, type: 'subTechnique' };
      }
    }
    // Technique selected: tactic/technique (e.g., "reconnaissance/active_scanning")
    else if (techniqueFilter !== 'all' && techniqueFilter && tacticFilter !== 'all') {
      const selectedTactic = tactics.find(t => t.value === tacticFilter);
      const selectedTechnique = techniques.find(t => t.value === techniqueFilter);
      
      if (selectedTactic && selectedTechnique) {
        const tacticPath = titleCaseToSnakeCase(selectedTactic.actualName);
        const techniquePath = titleCaseToSnakeCase(selectedTechnique.actualName);
        return { path: `${tacticPath}/${techniquePath}`, type: 'technique' };
      }
    }
    // Tactic selected: tactic (e.g., "reconnaissance")
    else if (tacticFilter !== 'all' && tacticFilter) {
      const selectedTactic = tactics.find(t => t.value === tacticFilter);
      if (selectedTactic) {
        return { path: titleCaseToSnakeCase(selectedTactic.actualName), type: 'tactic' };
      }
    }
    
    // Default: return 'all' to get all findings
    return { path: 'all', type: 'all' };
  }, [tacticFilter, techniqueFilter, subTechniqueFilter, tactics, techniques, subTechniques]);

  // Reset dependent filters when parent filter changes
  useEffect(() => {
    // Reset technique and sub-technique filters when tactic changes
    // This ensures filters are properly reset when a new tactic is selected
    setTechniqueFilter('all');
    setSubTechniqueFilter('all');
  }, [tacticFilter]);

  useEffect(() => {
    // Reset sub-technique filter when technique changes
    setSubTechniqueFilter('all');
  }, [techniqueFilter]);

  // Keep subprofileId in sync with navbar selector (listens to same custom event)
  useEffect(() => {
    const handleSubProfileChange = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail || '';
      setSelectedSubProfileId(detail);
    };

    window.addEventListener('subprofilechange', handleSubProfileChange);
    return () => {
      window.removeEventListener('subprofilechange', handleSubProfileChange);
    };
  }, []);

  // Fetch findings when filters change or on mount - SIMPLE API CALLS
  useEffect(() => {
    if (!activeProfileDetails?._id || !extractedAttackProfile) return;

    const filterResult = buildFilterPath();
    dispatch(clearFindings());
    
    // Call appropriate API based on filter type
    const baseParams = {
      profileId: activeProfileDetails._id,
      path: filterResult.path,
      page: 1,
      limit: 10,
      attackProfile: extractedAttackProfile,
      subprofileId,
    };

    if (filterResult.type === 'subTechnique') {
      dispatch(getFindingsBySubTechnique(baseParams));
    } else if (filterResult.type === 'technique') {
      dispatch(getFindingsByTechnique(baseParams));
    } else if (filterResult.type === 'tactic') {
      dispatch(getFindingsByTactic(baseParams));
    } else {
      dispatch(getAllFindings(baseParams));
    }
  }, [dispatch, activeProfileDetails?._id, extractedAttackProfile, buildFilterPath]);

  // Clear all filters handler
  const handleClearFilters = useCallback(() => {
    setTacticFilter('all');
    setTechniqueFilter('all');
    setSubTechniqueFilter('all');
  }, []);

  const getStatusBadge = (status?: string) => {
    const statusText = status?.replace(/_/g, ' ') || 'Pending';
    const formattedStatus = statusText.charAt(0).toUpperCase() + statusText.slice(1).toLowerCase();

    switch (status?.toLowerCase()) {
      case 'completed':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
            <CheckCircle2 className="h-3 w-3" />
            {formattedStatus}
          </span>
        );
      case 'in_progress':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium bg-blue-500/20 text-blue-300 border border-blue-500/40">
            <Clock className="h-3 w-3" />
            {formattedStatus}
          </span>
        );
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium bg-slate-500/20 text-slate-300 border border-slate-500/40">
            <Circle className="h-3 w-3" />
            {formattedStatus}
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded text-xs font-medium bg-slate-500/20 text-slate-300 border border-slate-500/40">
            <Circle className="h-3 w-3" />
            {formattedStatus}
          </span>
        );
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const handleImageDownload = async (imageUrl: string, title: string) => {
    try {
      // Fetch image as blob to force download
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      
      // Get file extension from blob MIME type
      const mimeType = blob.type;
      let extension = 'jpg'; // default
      
      if (mimeType.includes('png')) {
        extension = 'png';
      } else if (mimeType.includes('jpeg') || mimeType.includes('jpg')) {
        extension = 'jpg';
      } else if (mimeType.includes('gif')) {
        extension = 'gif';
      } else if (mimeType.includes('webp')) {
        extension = 'webp';
      } else if (mimeType.includes('svg')) {
        extension = 'svg';
      } else {
        // Try to get extension from URL as fallback
        const urlMatch = imageUrl.match(/\.(jpg|jpeg|png|gif|webp|svg)(\?|$)/i);
        if (urlMatch) {
          extension = urlMatch[1].toLowerCase();
        }
      }
      
      const fileName = `${title || 'finding'}-${Date.now()}.${extension}`;
      const blobUrl = window.URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = fileName;
      link.target = '_blank'; // Fallback: open in new tab if download doesn't work
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Clean up blob URL after a delay
      setTimeout(() => {
        window.URL.revokeObjectURL(blobUrl);
      }, 100);
    } catch (error) {
      console.error('Error downloading image:', error);
      // Fallback: open in new tab if fetch fails
      const link = document.createElement('a');
      link.href = imageUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const handleStatusToggle = async (finding: any, checked: boolean) => {
    if (!activeProfileDetails?._id || !finding._id || !finding.id) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Missing required information to update status',
      });
      return;
    }
    
    const currentStatus = finding.status?.toLowerCase();
    if (currentStatus !== 'completed' && currentStatus !== 'in_progress') {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Cannot update this status type',
      });
      return;
    }

    // checked = true means completed, false means in_progress
    const newStatus = checked ? 'completed' : 'in_progress';
    const findingId = finding._id || finding.id;
    setUpdatingStatusId(findingId);

    try {
      const filterResult = buildFilterPath();
      await dispatch(updateNote({
        id: findingId,
        title: finding.title || '',
        description: finding.description || '',
        profileId: activeProfileDetails._id,
        path_name: finding.path_name || filterResult.path,
        attackProfile: extractedAttackProfile,
        status: newStatus,
        subprofileId,
      })).unwrap();

      // Show success toast notification
      toast({
        title: 'Status Updated Successfully',
        description: `Finding status changed to ${newStatus === 'completed' ? 'Completed' : 'In Progress'}`,
      });

      // Refresh findings after update
      const baseParams = {
        profileId: activeProfileDetails._id,
        path: filterResult.path,
        page: 1,
        limit: 10,
        attackProfile: extractedAttackProfile,
        subprofileId,
      };

      if (filterResult.type === 'subTechnique') {
        await dispatch(getFindingsBySubTechnique(baseParams));
      } else if (filterResult.type === 'technique') {
        await dispatch(getFindingsByTechnique(baseParams));
      } else if (filterResult.type === 'tactic') {
        await dispatch(getFindingsByTactic(baseParams));
      } else {
        await dispatch(getAllFindings(baseParams));
      }
    } catch (error: any) {
      console.error('Error updating status:', error);
      // Show error toast notification
      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: error?.message || error?.data?.message || 'Failed to update finding status. Please try again.',
      });
    } finally {
      setUpdatingStatusId(null);
    }
  };

  if (loading) {
    return (
      <div className="px-4 py-6">
        <div className="text-white text-center text-lg">
          Loading findings...
        </div>
      </div>
    );
  }

  return (
    <div className="px-4 py-6 space-y-4">
      {/* Header with Filters */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-white text-xl font-bold tracking-tight">
            Findings 
            <span className="ml-2 text-sm font-normal text-slate-400">
              ({findingsList.length} {findingsList.length === 1 ? 'result' : 'results'})
            </span>
          </h2>
          {(tacticFilter !== 'all' || techniqueFilter !== 'all' || subTechniqueFilter !== 'all') && (
            <Button
              onClick={handleClearFilters}
              variant="outline"
              size="sm"
              className="gap-2 bg-slate-800/50 border-slate-600/50 text-slate-300 hover:bg-slate-700/50 hover:text-white hover:border-slate-500 transition-all"
            >
              <X className="h-4 w-4" />
              Clear Filters
            </Button>
          )}
        </div>

        {/* Filter Section */}
        <div className="relative p-5 rounded-xl border border-white/10 bg-gradient-to-br from-[#050f22] to-[#0a1829] shadow-lg shadow-black/20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="space-y-2.5">
              <label className="text-sm font-semibold text-emerald-400 block tracking-wide">
                Get Finding By Tactics
              </label>
              <Select value={tacticFilter} onValueChange={setTacticFilter}>
                <SelectTrigger className="w-full h-11 bg-slate-900/50 border-slate-700/50 text-white hover:border-emerald-500/50 focus:border-emerald-500 transition-colors">
                  <SelectValue placeholder="Select Tactic" />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-slate-700">
                  <SelectItem value="all" className="text-slate-300 focus:bg-slate-800 focus:text-white">
                    All Tactics
                  </SelectItem>
                  {tactics.map((tactic) => (
                    <SelectItem 
                      key={tactic.value} 
                      value={tactic.value}
                      className="text-slate-300 focus:bg-slate-800 focus:text-white cursor-pointer"
                    >
                      {tactic.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2.5">
              <label className="text-sm font-semibold text-emerald-400 block tracking-wide">
                Get Finding By Technique
              </label>
              <Select 
                value={techniqueFilter} 
                onValueChange={setTechniqueFilter}
                disabled={tacticFilter === 'all'}
              >
                <SelectTrigger 
                  className={`w-full h-11 bg-slate-900/50 border-slate-700/50 text-white hover:border-emerald-500/50 focus:border-emerald-500 transition-colors ${
                    tacticFilter === 'all' ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <SelectValue placeholder={tacticFilter === 'all' ? 'Select Tactic first' : 'Select Technique'} />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-slate-700">
                  <SelectItem value="all" className="text-slate-300 focus:bg-slate-800 focus:text-white">
                    All Techniques
                  </SelectItem>
                  {techniques.map((technique) => (
                    <SelectItem 
                      key={technique.value} 
                      value={technique.value}
                      className="text-slate-300 focus:bg-slate-800 focus:text-white cursor-pointer"
                    >
                      {technique.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2.5">
              <label className="text-sm font-semibold text-emerald-400 block tracking-wide">
                Get Finding By Sub Technique
              </label>
              <Select 
                value={subTechniqueFilter} 
                onValueChange={setSubTechniqueFilter}
                disabled={techniqueFilter === 'all' || tacticFilter === 'all'}
              >
                <SelectTrigger 
                  className={`w-full h-11 bg-slate-900/50 border-slate-700/50 text-white hover:border-emerald-500/50 focus:border-emerald-500 transition-colors ${
                    (techniqueFilter === 'all' || tacticFilter === 'all') ? 'opacity-50 cursor-not-allowed' : ''
                  }`}
                >
                  <SelectValue placeholder={techniqueFilter === 'all' ? 'Select Technique first' : 'Select Sub Technique'} />
                </SelectTrigger>
                <SelectContent className="bg-slate-900 border-slate-700">
                  <SelectItem value="all" className="text-slate-300 focus:bg-slate-800 focus:text-white">
                    All Sub Techniques
                  </SelectItem>
                  {subTechniques.map((subTechnique: any) => (
                    <SelectItem 
                      key={subTechnique.value} 
                      value={subTechnique.value}
                      className="text-slate-300 focus:bg-slate-800 focus:text-white cursor-pointer"
                    >
                      {subTechnique.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      {/* Table */}
      {findingsList.length === 0 && !loading ? (
        <div className="text-center py-16 border border-white/10 rounded-xl bg-gradient-to-br from-[#050f22] to-[#0a1829] shadow-lg shadow-black/20">
          <div className="flex flex-col items-center justify-center space-y-3">
            <Circle className="h-12 w-12 text-slate-600/50" />
            <p className="text-slate-400 text-lg font-medium">No findings found</p>
            <p className="text-slate-500 text-sm">
              {tacticFilter !== 'all' || techniqueFilter !== 'all' || subTechniqueFilter !== 'all' 
                ? 'Try adjusting your filters to see more results'
                : 'Start by creating a finding or adjusting your search criteria'}
            </p>
          </div>
        </div>
      ) : (
        <div className="border border-white/10 rounded-xl bg-gradient-to-br from-[#050f22] to-[#0a1829] overflow-hidden shadow-lg shadow-black/20">
          <ScrollArea className="h-[calc(100vh)]">
            <Table>
              <TableHeader className="sticky top-0 z-10">
                <TableRow className="border-white/10 bg-gradient-to-r from-[#061528] to-[#0a1f35] hover:from-[#061528] hover:to-[#0a1f35]">
                  <TableHead className="text-slate-300 font-bold h-14 text-sm uppercase tracking-wider">Title</TableHead>
                  <TableHead className="text-slate-300 font-bold h-14 text-sm uppercase tracking-wider">Description</TableHead>
                  <TableHead className="text-slate-300 font-bold h-14 text-sm uppercase tracking-wider">Status</TableHead>
                  <TableHead className="text-slate-300 font-bold h-14 text-sm uppercase tracking-wider text-center">Image</TableHead>
                  <TableHead className="text-slate-300 font-bold h-14 text-sm uppercase tracking-wider">Created At</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {findingsList.map((finding, index) => (
                  <TableRow
                    key={finding._id || finding.id}
                    className={`border-white/10 hover:bg-gradient-to-r hover:from-slate-800/30 hover:to-slate-900/30 transition-all duration-200 ${
                      index % 2 === 0 ? 'bg-slate-900/20' : 'bg-slate-900/10'
                    }`}
                  >
                    <TableCell className="font-semibold text-white py-5">
                      <div className="flex items-center gap-2">
                        <div className="h-2 w-2 rounded-full bg-emerald-400/60"></div>
                        {finding.title || 'N/A'}
                      </div>
                    </TableCell>
                    <TableCell className="text-slate-300 max-w-md py-5">
                      <div className="line-clamp-2 leading-relaxed">
                        {finding.description || <span className="text-slate-500 italic">No description</span>}
                      </div>
                    </TableCell>
                    <TableCell className="py-5">
                      {finding.status?.toLowerCase() === 'completed' || finding.status?.toLowerCase() === 'in_progress' ? (
                        <div className="flex items-center gap-3">
                          <div 
                            className="relative flex items-center"
                            onClick={(e) => {
                              // Prevent row click from interfering
                              e.stopPropagation();
                            }}
                          >
                            {updatingStatusId === (finding._id || finding.id) ? (
                              <div className="flex items-center justify-center w-11 h-6 rounded-full bg-slate-800/50 border border-slate-700/50">
                                <Loader2 className="h-4 w-4 animate-spin text-emerald-400" />
                              </div>
                            ) : (
                              <div
                                onClick={(e) => e.stopPropagation()}
                                onMouseDown={(e) => e.stopPropagation()}
                              >
                                <Switch
                                  checked={finding.status?.toLowerCase() === 'completed'}
                                  onCheckedChange={(checked) => {
                                    handleStatusToggle(finding, checked);
                                  }}
                                  disabled={updatingStatusId === (finding._id || finding.id)}
                                  className="data-[state=checked]:bg-emerald-500 data-[state=unchecked]:bg-blue-500 hover:data-[state=checked]:bg-emerald-600 hover:data-[state=unchecked]:bg-blue-600 transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
                                  aria-label={`Toggle status to ${finding.status?.toLowerCase() === 'completed' ? 'In Progress' : 'Completed'}`}
                                />
                              </div>
                            )}
                          </div>
                          <span className={`text-xs font-semibold flex items-center gap-1.5 transition-colors duration-200 ${
                            finding.status?.toLowerCase() === 'completed'
                              ? 'text-emerald-400'
                              : 'text-blue-400'
                          }`}>
                            {finding.status?.toLowerCase() === 'completed' ? (
                              <>
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                <span>Completed</span>
                              </>
                            ) : (
                              <>
                                <Clock className="h-3.5 w-3.5" />
                                <span>In Progress</span>
                              </>
                            )}
                          </span>
                        </div>
                      ) : (
                        getStatusBadge(finding.status)
                      )}
                    </TableCell>
                    <TableCell className="py-5 text-center">
                      {finding.image ? (
                        <button
                          onClick={() => handleImageDownload(finding.image!, finding.title || 'finding')}
                          className="relative h-12 w-12 rounded-xl overflow-hidden border-2 border-emerald-400/40 hover:border-emerald-400 transition-all hover:ring-2 hover:ring-emerald-500/30 cursor-pointer group mx-auto shadow-lg shadow-emerald-500/10"
                          title="Click to download image"
                        >
                          <img
                            src={finding.image}
                            alt={finding.title || 'Finding image'}
                            className="h-full w-full object-cover"
                            onError={(e) => {
                              const target = e.target as HTMLImageElement;
                              target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"%3E%3Crect x="3" y="3" width="18" height="18" rx="2"/%3E%3Cpath d="M9 9h6v6H9z"/%3E%3C/svg%3E';
                            }}
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                            <Download className="h-5 w-5 text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg" />
                          </div>
                        </button>
                      ) : (
                        <div className="h-12 w-12 rounded-xl bg-slate-800/50 border-2 border-slate-700/50 flex items-center justify-center mx-auto">
                          <Circle className="h-5 w-5 text-slate-600" />
                        </div>
                      )}
                    </TableCell>
                    <TableCell className="text-slate-300 text-sm py-5 font-medium">
                      {formatDate(finding.createdAt)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </ScrollArea>
        </div>
      )}

    </div>
  );
};
