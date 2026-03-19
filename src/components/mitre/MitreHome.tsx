import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import Chart from 'chart.js/auto';
import MitreControls from './MitreControls';
import MitreCharts from './MitreCharts';
// import MitreOverallProgress from './MitreOverallProgress';
import MitreTacticsGrid from './MitreTacticsGrid';
import MitreTacticsGridScope from './MitreTacticsGridScope';
import { C2Channel } from '@/components/C2Channel';
import { MitreProfile, StatusState, StatusType } from './types';
import { useAppDispatch, useAppSelector } from '@/redux/store/hooks';
import {
  fetchMitreMatrix,
  persistMitreMatrix,
} from '@/redux/asyncthunk/mitre';
import { fetchProfiles as fetchProfilesThunk } from '@/redux/asyncthunk/profile';
import {
  resetMitreData,
  restoreMitreFromOriginal,
  toggleMitreSubTechnique,
  toggleMitreTechnique,
  toggleMitreTechniqueScope,
  toggleMitreSubTechniqueScope,
  updateMitreTechniqueNote,
  updateMitreSubTechniqueNote,
} from '@/redux/slices/MitreSlice';
import { setActiveProfile } from '@/redux/slices/profileSlice';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useToast } from '@/components/ui/use-toast';
import { Home, GitBranch, ClipboardList, Network, Clock } from 'lucide-react';
import Timeline, { TimelineItem } from '../mitre/Timeline';
import { useLocation } from 'react-router-dom';
import {
  getScopeCompletion,
  SCOPE_COMPLETION_EVENT,
  setScopeCompletion,
} from '@/utils/scopeCompletion';
import { MitreDataset } from '@/redux/types/Mitre';

// console.log('persistMitreMatrix',persistMitreMatrix);

const statusIcons: Record<StatusType, string> = {
  success: '✓',
  error: '✗',
  loading: '⏳',
  warning: '⚠',
  info: 'ℹ',
};

const statusClasses: Record<StatusType, string> = {
  success: 'text-green-400',
  error: 'text-red-400',
  loading: 'text-blue-400',
  warning: 'text-yellow-400',
  info: 'text-gray-400',
};

const AttackHome: React.FC = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const { toast } = useToast();
  const { dataset, loading, saving, hasUnsavedChanges, error } = useAppSelector(
    (state) => state.mitre,
  );

  const {
    profiles: profileList,
    activeProfile,
    loading: profilesLoading,
    error: profileError,
  } = useAppSelector((state) => state.profile);
  const currentUser = useAppSelector((state) => state.auth.user);
  const rawProfile = activeProfile ?? '';
  const [status, setStatus] = useState<StatusState>({
    message: 'Idle',
    type: 'info',
  });
  const [expandedTactics, setExpandedTactics] = useState<Record<string, boolean>>(
    {},
  );
  const [expandedTechniques, setExpandedTechniques] = useState<
    Record<string, boolean>
  >({});
  const [activeTab, setActiveTab] = useState<string>('home');
  const [scopeCompletionLocked, setScopeCompletionLocked] = useState(false);
  const [scopeCompletedBy, setScopeCompletedBy] = useState<string | null>(null);
  const [scopeCompletedAt, setScopeCompletedAt] = useState<string | null>(null);
  const [recentUpdate, setRecentUpdate] = useState<{
    tacticIndex: number;
    techniqueIndex: number;
    subIndex?: number;
  } | null>(null);

  const tacticsCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const coverageCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const topTacticsCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const tacticsChartRef = useRef<Chart | null>(null);
  const coverageChartRef = useRef<Chart | null>(null);
  const autoSelectedProfileRef = useRef(false);

  const availableProfiles = useMemo<MitreProfile[]>(
    () => profileList.map((profile) => ({ name: profile.name })),
    [profileList],
  );
  const hasCurrentProfile = useMemo(
    () => !!rawProfile && profileList.some((profile) => profile.name === rawProfile),
    [profileList, rawProfile],
  );
  const currentProfile = hasCurrentProfile ? rawProfile : '';
  const disableActions = !currentProfile || !dataset;
  const isAdmin = currentUser?.role === 'ADMIN' || currentUser?.role === 'SUPER_ADMIN';
  const scopeKey = useMemo(
    () => `attack-infra-home:${currentProfile || 'no-profile'}`,
    [currentProfile],
  );
  const isDashboardScopeRoute = location.pathname === '/dashboard/attack-infra-scope';
  const hideTopTabs = isDashboardScopeRoute;
  const enforceInScopeOnly = !isDashboardScopeRoute;
  const isScopeReadOnly = false;
  const disableScopeSelection = enforceInScopeOnly;

  useEffect(() => {
    if (location.pathname === '/dashboard/attack-infra-scope') {
      setActiveTab('project-scope');
      return;
    }
    if (
      location.pathname === '/mitreAttack/attackHome/attack-infra-home' ||
      location.pathname === '/mitreAttack/attackHome/attack-home'
    ) {
      setActiveTab('home');
    }
  }, [location.pathname]);

  useEffect(() => {
    const syncCompletionState = () => {
      const record = getScopeCompletion(scopeKey);
      setScopeCompletionLocked(!!record?.completed);
      setScopeCompletedBy(record?.completedBy ?? null);
      setScopeCompletedAt(record?.completedAt ?? null);
    };

    syncCompletionState();
    window.addEventListener(SCOPE_COMPLETION_EVENT, syncCompletionState);
    window.addEventListener('storage', syncCompletionState);
    return () => {
      window.removeEventListener(SCOPE_COMPLETION_EVENT, syncCompletionState);
      window.removeEventListener('storage', syncCompletionState);
    };
  }, [scopeKey]);

  const handleProfileChange = useCallback(
    (value: string) => {
      if (!value) {
        localStorage.removeItem('selectedProfile');
        dispatch(setActiveProfile(null));
        dispatch(resetMitreData());
        return;
      }
      localStorage.setItem('selectedProfile', value);
      dispatch(setActiveProfile(value));
    },
    [dispatch],
  );

  const handleSave = useCallback(
    async (silent = false) => {
      if (!currentProfile || !dataset) {
        if (!silent) {
          window.alert('Please select a profile first');
        }
        return;
      }

      if (silent && !hasUnsavedChanges) {
        return;
      }

      try {
        await dispatch(
          persistMitreMatrix({ profileName: currentProfile, dataset }),
        ).unwrap();

        const now = new Date().toLocaleTimeString();
        setStatus({
          message: silent ? `Auto-saved at ${now}` : 'Saved successfully!',
          type: 'success',
        });
        // if (!silent) {
        //   window.alert('✓ Progress saved successfully!');
        // }
      } catch (saveError) {
        setStatus({ message: 'Save failed', type: 'error' });
        if (!silent) {
          window.alert(
            `Failed to save progress:\n${saveError instanceof Error ? saveError.message : saveError}`,
          );
        }
      }
    },
    [currentProfile, dataset, dispatch, hasUnsavedChanges],
  );

  const handleReset = useCallback(async () => {
    if (!currentProfile) {
      window.alert('Please select a profile first');
      return;
    }
    const confirmed = window.confirm(
      'Are you sure you want to reset all progress to default? This cannot be undone.',
    );
    if (!confirmed) {
      return;
    }
    dispatch(restoreMitreFromOriginal());
    await dispatch(fetchMitreMatrix({ profileName: currentProfile }));
    setStatus({ message: 'Reset complete', type: 'success' });
  }, [currentProfile, dispatch]);

  const handleRefresh = useCallback(async () => {
    if (!currentProfile) {
      window.alert('Please select a profile first');
      return;
    }
    await dispatch(fetchMitreMatrix({ profileName: currentProfile }));
    setStatus({ message: 'Data refreshed', type: 'success' });
  }, [currentProfile, dispatch]);

  const handleExport = useCallback(() => {
    if (!currentProfile || !dataset) {
      window.alert('No data to export. Please select a profile first.');
      return;
    }
    const dataStr = JSON.stringify(dataset, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `mitre-${currentProfile}-${new Date()
      .toISOString()
      .split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
    setStatus({ message: 'Exported successfully', type: 'success' });
  }, [currentProfile, dataset]);

  const handleScopeCompletionToggle = useCallback(() => {
    if (!currentProfile) {
      toast({
        title: 'Select profile first',
        description: 'Please select an active profile before completing scope.',
        variant: 'destructive',
      });
      return;
    }

    if (scopeCompletionLocked && !isAdmin) {
      toast({
        title: 'Scope is locked',
        description: 'Only admin can modify completed scope status now.',
        variant: 'destructive',
      });
      return;
    }

    const willComplete = !scopeCompletionLocked;
    setScopeCompletion({
      scopeKey,
      scopeName: 'Attack Infra Home Scope',
      profileName: currentProfile,
      completed: willComplete,
      user: currentUser,
    });

    toast({
      title: willComplete ? 'Scope completed' : 'Scope unlocked',
      description: willComplete
        ? 'Project scope is now locked for non-admin users.'
        : 'Admin unlocked scope status for updates.',
    });
  }, [currentProfile, currentUser, isAdmin, scopeCompletionLocked, scopeKey, toast]);

  const toggleTacticExpansion = useCallback((key: string) => {
    setExpandedTactics((prev) => {
      const currentState = prev[key] !== false;
      return {
        ...prev,
        [key]: !currentState,
      };
    });
  }, []);

  const toggleSubtechExpansion = useCallback((key: string) => {
    setExpandedTechniques((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }, []);

  const handleTechniqueToggle = useCallback(
    (tacticIndex: number, techniqueIndex: number) => {
      dispatch(toggleMitreTechnique({ tacticIndex, techniqueIndex }));
      setRecentUpdate({ tacticIndex, techniqueIndex });
    },
    [dispatch],
  );

  const handleSubTechniqueToggle = useCallback(
    (tacticIndex: number, techniqueIndex: number, subIndex: number) => {
      dispatch(toggleMitreSubTechnique({ tacticIndex, techniqueIndex, subIndex }));
      setRecentUpdate({ tacticIndex, techniqueIndex, subIndex });
    },
    [dispatch],
  );

  const handleTechniqueScopeToggle = useCallback(
    async (tacticIndex: number, techniqueIndex: number) => {
      if (disableScopeSelection) {
        toast({
          title: 'Scope managed by admin',
          description: 'Scope selection can be changed only from dashboard scope page.',
          variant: 'destructive',
        });
        return;
      }
      if (!dataset || !currentProfile) return;

      const tactic = dataset.techniques[tacticIndex];
      if (!tactic) return;

      const technique = tactic.sub_tactics[techniqueIndex];
      if (!technique) return;
      if (technique.scopeCompleted) {
        toast({
          title: 'Technique completed',
          description: 'This technique is already completed.',
          variant: 'destructive',
        });
        return;
      }

      const currentInScope = technique.inScope ?? false;
      const techniqueName = technique.technique_name;

      // Dispatch the toggle action
      dispatch(toggleMitreTechniqueScope({ tacticIndex, techniqueIndex }));

      // Create updated dataset for API call
      const updatedDataset = JSON.parse(JSON.stringify(dataset));
      const updatedTactic = updatedDataset.techniques[tacticIndex];
      const updatedTechnique = updatedTactic.sub_tactics[techniqueIndex];
      const newInScope = !currentInScope;

      updatedTechnique.inScope = newInScope;
      updatedTechnique.sub_techniques = (updatedTechnique.sub_techniques ?? []).map((sub: any) => ({
        ...sub,
        inScope: newInScope ? true : (sub.inScope ?? false),
      }));

      // Save to API
      try {
        await dispatch(
          persistMitreMatrix({ profileName: currentProfile, dataset: updatedDataset }),
        ).unwrap();

        // Show toast only after successful API response (status 200)
        toast({
          title: currentInScope ? 'Removed from Scope' : 'Added to Scope',
          description: `${techniqueName} ${currentInScope ? 'removed from' : 'added to'} project scope`,
        });
      } catch (error) {
        toast({
          title: 'Save failed',
          description: 'Failed to save scope changes',
          variant: 'destructive',
        });
      }
    },
    [dispatch, dataset, currentProfile, disableScopeSelection, toast],
  );

  const handleSubTechniqueScopeToggle = useCallback(
    async (tacticIndex: number, techniqueIndex: number, subIndex: number) => {
      if (disableScopeSelection) {
        toast({
          title: 'Scope managed by admin',
          description: 'Scope selection can be changed only from dashboard scope page.',
          variant: 'destructive',
        });
        return;
      }
      if (!dataset || !currentProfile) return;

      const tactic = dataset.techniques[tacticIndex];
      if (!tactic) return;

      const technique = tactic.sub_tactics[techniqueIndex];
      if (!technique || !technique.sub_techniques?.[subIndex]) return;
      if (technique.scopeCompleted) {
        toast({
          title: 'Technique completed',
          description: 'This technique is already completed.',
          variant: 'destructive',
        });
        return;
      }

      const subTechnique = technique.sub_techniques[subIndex];
      const currentInScope = subTechnique.inScope ?? false;
      const subTechniqueName = subTechnique.subtechnique_name;

      // Dispatch the toggle action
      dispatch(toggleMitreSubTechniqueScope({ tacticIndex, techniqueIndex, subIndex }));

      // Create updated dataset for API call
      const updatedDataset = JSON.parse(JSON.stringify(dataset));
      const updatedTactic = updatedDataset.techniques[tacticIndex];
      const updatedTechnique = updatedTactic.sub_tactics[techniqueIndex];
      const updatedSubTechnique = updatedTechnique.sub_techniques[subIndex];
      const newInScope = !currentInScope;

      updatedSubTechnique.inScope = newInScope;

      // Update parent technique if all sub-techniques are in scope
      const allInScope = updatedTechnique.sub_techniques.every((sub: any) => sub.inScope ?? false);
      updatedTechnique.inScope = allInScope ? true : (updatedTechnique.inScope ?? false);

      // Save to API
      try {
        await dispatch(
          persistMitreMatrix({ profileName: currentProfile, dataset: updatedDataset }),
        ).unwrap();

        // Show toast only after successful API response (status 200)
        toast({
          title: currentInScope ? 'Removed from Scope' : 'Added to Scope',
          description: `${subTechniqueName} ${currentInScope ? 'removed from' : 'added to'} project scope`,
        });
      } catch (error) {
        toast({
          title: 'Save failed',
          description: 'Failed to save scope changes',
          variant: 'destructive',
        });
      }
    },
    [dispatch, dataset, currentProfile, disableScopeSelection, toast],
  );

  const handleTechniqueScopeNoteUpdate = useCallback(
    async (tacticIndex: number, techniqueIndex: number, note: string) => {
      if (!dataset || !currentProfile) return;

      dispatch(updateMitreTechniqueNote({ tacticIndex, techniqueIndex, note }));

      const updatedDataset = JSON.parse(JSON.stringify(dataset)) as typeof dataset;
      const tactic = updatedDataset.techniques[tacticIndex];
      if (!tactic) return;
      const technique = tactic.sub_tactics[techniqueIndex];
      if (!technique) return;
      if (technique.scopeCompleted) {
        toast({ title: 'Technique completed', description: 'Completed technique note cannot be edited.', variant: 'destructive' });
        return;
      }
      technique.note = note;

      try {
        await dispatch(
          persistMitreMatrix({ profileName: currentProfile, dataset: updatedDataset }),
        ).unwrap();
        toast({ title: 'Note saved', description: 'Technique note has been saved.' });
      } catch {
        toast({ title: 'Save failed', description: 'Failed to save note.', variant: 'destructive' });
      }
    },
    [dispatch, dataset, currentProfile, toast],
  );

  const handleSubTechniqueScopeNoteUpdate = useCallback(
    async (tacticIndex: number, techniqueIndex: number, subIndex: number, note: string) => {
      if (!dataset || !currentProfile) return;

      dispatch(updateMitreSubTechniqueNote({ tacticIndex, techniqueIndex, subIndex, note }));

      const updatedDataset = JSON.parse(JSON.stringify(dataset)) as typeof dataset;
      const tactic = updatedDataset.techniques[tacticIndex];
      if (!tactic) return;
      const technique = tactic.sub_tactics[techniqueIndex];
      if (!technique) return;
      if (technique.scopeCompleted) {
        toast({ title: 'Technique completed', description: 'Completed technique note cannot be edited.', variant: 'destructive' });
        return;
      }
      const sub = technique.sub_techniques?.[subIndex];
      if (!sub) return;
      sub.note = note;

      try {
        await dispatch(
          persistMitreMatrix({ profileName: currentProfile, dataset: updatedDataset }),
        ).unwrap();
        toast({ title: 'Note saved', description: 'Sub-technique note has been saved.' });
      } catch {
        toast({ title: 'Save failed', description: 'Failed to save note.', variant: 'destructive' });
      }
    },
    [dispatch, dataset, currentProfile, toast],
  );

  const handleTechniqueScopeCompleted = useCallback(
    async (tacticIndex: number, techniqueIndex: number) => {
      if (!dataset || !currentProfile || !currentUser) return;

      const tactic = dataset.techniques[tacticIndex];
      const technique = tactic?.sub_tactics?.[techniqueIndex];
      if (!technique || technique.scopeCompleted) return;

      const updatedDataset = JSON.parse(JSON.stringify(dataset)) as MitreDataset;
      const updatedTechnique = updatedDataset.techniques[tacticIndex]?.sub_tactics?.[techniqueIndex];
      if (!updatedTechnique) return;

      const completedByName =
        `${currentUser.firstName ?? ''} ${currentUser.lastName ?? ''}`.trim() ||
        currentUser.email ||
        'Unknown User';

      updatedTechnique.scopeCompleted = true;
      updatedTechnique.scopeCompletedAt = new Date().toISOString();
      updatedTechnique.scopeCompletedBy = completedByName;

      try {
        await dispatch(
          persistMitreMatrix({ profileName: currentProfile, dataset: updatedDataset }),
        ).unwrap();
        await dispatch(fetchMitreMatrix({ profileName: currentProfile })).unwrap();
        toast({
          title: 'Technique completed',
          description: `${updatedTechnique.technique_name} marked as completed.`,
        });
      } catch {
        toast({
          title: 'Update failed',
          description: 'Could not mark technique as completed.',
          variant: 'destructive',
        });
      }
    },
    [currentProfile, currentUser, dataset, dispatch, toast],
  );

  const chartStats = useMemo(() => {
    if (!dataset) return null;

    let completedTactics = 0;
    let inProgressTactics = 0;
    let notStartedTactics = 0;
    let totalTechniques = 0;
    let completedTechniques = 0;
    let totalSubtechniques = 0;
    let completedSubtechniques = 0;
    const tacticProgress: { name: string; progress: number }[] = [];

    dataset.techniques.forEach((tactic) => {
      const totalTechs = tactic.sub_tactics.length;
      const completedTechs = tactic.sub_tactics.filter((t) => t.state).length;
      const progress =
        totalTechs > 0 ? Math.round((completedTechs / totalTechs) * 100) : 0;

      if (progress === 100) completedTactics += 1;
      else if (progress > 0) inProgressTactics += 1;
      else notStartedTactics += 1;

      tacticProgress.push({ name: tactic.tactic, progress });

      tactic.sub_tactics.forEach((technique) => {
        totalTechniques += 1;
        if (technique.state) completedTechniques += 1;

        const subs = technique.sub_techniques ?? [];
        totalSubtechniques += subs.length;
        completedSubtechniques += subs.filter((sub) => sub.state).length;
      });
    });

    tacticProgress.sort((a, b) => b.progress - a.progress);

    return {
      completedTactics,
      inProgressTactics,
      notStartedTactics,
      totalTechniques,
      completedTechniques,
      totalSubtechniques,
      completedSubtechniques,
      tacticsProgress: tacticProgress,
    };
  }, [dataset]);

  const overallStats = useMemo(() => {
    if (!dataset) {
      return {
        total: 0,
        completed: 0,
        progress: 0,
      };
    }
    let total = 0;
    let completed = 0;

    dataset.techniques.forEach((tactic) => {
      tactic.sub_tactics.forEach((technique) => {
        total += 1;
        if (technique.state) completed += 1;
        technique.sub_techniques.forEach((sub) => {
          total += 1;
          if (sub.state) completed += 1;
        });
      });
    });

    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, progress };
  }, [dataset]);

  const statsSummary = useMemo(
    () => ({
      totalTechniques: overallStats.total,
      completedTechniques: overallStats.completed,
      inProgressTechniques: chartStats?.inProgressTactics ?? 0,
      coveragePercent: overallStats.progress,
    }),
    [chartStats?.inProgressTactics, overallStats.completed, overallStats.progress, overallStats.total],
  );

  useEffect(() => {
    if (saving) {
      setStatus({ message: 'Saving...', type: 'loading' });
      return;
    }
    if (loading) {
      setStatus({ message: 'Loading...', type: 'loading' });
      return;
    }
    if (profilesLoading) {
      setStatus({ message: 'Loading profiles...', type: 'loading' });
      return;
    }
    if (error || profileError) {
      setStatus({ message: error ?? profileError ?? 'Unknown error', type: 'error' });
      return;
    }
    if (hasUnsavedChanges) {
      setStatus({ message: '● Unsaved changes', type: 'warning' });
      return;
    }
    setStatus((prev) => (prev.type === 'success' ? prev : { message: 'Idle', type: 'info' }));
  }, [loading, saving, profilesLoading, error, profileError, hasUnsavedChanges]);

  useEffect(() => {
    void dispatch(fetchProfilesThunk({ page: 1, limit: 100 }));
  }, [dispatch]);

  useEffect(() => {
    if (autoSelectedProfileRef.current) {
      return;
    }
    if (currentProfile && profileList.some((profile) => profile.name === currentProfile)) {
      autoSelectedProfileRef.current = true;
      return;
    }
    if (!profileList.length) {
      return;
    }
    const fallback = profileList[0].name;
    autoSelectedProfileRef.current = true;
    localStorage.setItem('selectedProfile', fallback);
    dispatch(setActiveProfile(fallback));
  }, [currentProfile, profileList, dispatch]);

  useEffect(() => {
    if (!currentProfile) {
      dispatch(resetMitreData());
      return;
    }
    if (!hasCurrentProfile) {
      return;
    }
    void dispatch(fetchMitreMatrix({ profileName: currentProfile }));
  }, [currentProfile, hasCurrentProfile, dispatch]);

  useEffect(() => {
    setExpandedTactics({});
    setExpandedTechniques({});
    setRecentUpdate(null);
  }, [currentProfile]);

  // Clear recent update highlight after 3 seconds
  useEffect(() => {
    if (recentUpdate) {
      const timer = setTimeout(() => {
        setRecentUpdate(null);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [recentUpdate]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      void handleSave(true);
    }, 30000);
    return () => clearInterval(interval);
  }, [handleSave]);

  // Chart configuration with new colors/styles
  // Use the same "retry until sized" pattern as Coverage By Tactic (MitreCharts.tsx 88-113)
  // so that charts render correctly even after tab switches.
  useEffect(() => {
    let cancelled = false;

    const destroyChart = () => {
      tacticsChartRef.current?.destroy();
      tacticsChartRef.current = null;
    };

    const applyStatsToTacticsChart = () => {
      if (!chartStats || !tacticsChartRef.current) return;
      tacticsChartRef.current.data.datasets[0].data = [
        chartStats.completedTactics,
        chartStats.inProgressTactics,
        chartStats.notStartedTactics,
      ];
      tacticsChartRef.current.update();
    };

    const tryInit = () => {
      if (cancelled) return;
      if (activeTab !== 'home') return;
      if (!tacticsCanvasRef.current) {
        window.setTimeout(tryInit, 100);
        return;
      }

      const rect = tacticsCanvasRef.current.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        window.setTimeout(tryInit, 100);
        return;
      }

      destroyChart();
      tacticsChartRef.current = new Chart(tacticsCanvasRef.current, {
        type: 'doughnut',
        data: {
          labels: ['Completed', 'In Progress', 'Not Started'],
          datasets: [
            {
              data: [0, 0, 0],
              backgroundColor: [
                '#4CAF50', // Green for Completed
                '#FFC107', // Amber for In Progress
                '#F44336', // Red for Not Started
              ],
              borderColor: ['transparent', 'transparent', 'transparent'],
              borderWidth: 0,
              hoverOffset: 4,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                color: '#9CA3AF',
                padding: 10,
                font: { size: 11 },
              },
            },
            tooltip: {
              backgroundColor: 'rgba(17, 24, 39, 0.95)',
              titleColor: '#60A5FA',
              bodyColor: '#E5E7EB',
              borderColor: '#374151',
              borderWidth: 1,
            },
          },
          cutout: '75%', // Thinner donut
        },
      });

      // Apply current stats immediately so donut is visible on first render.
      applyStatsToTacticsChart();
    };

    tryInit();

    return () => {
      cancelled = true;
      destroyChart();
    };
  }, [activeTab]);

  useEffect(() => {
    let cancelled = false;

    const destroyChart = () => {
      coverageChartRef.current?.destroy();
      coverageChartRef.current = null;
    };

    const applyStatsToCoverageChart = () => {
      if (!chartStats || !coverageChartRef.current) return;
      coverageChartRef.current.data.datasets[0].data = [
        chartStats.completedTechniques,
        chartStats.completedSubtechniques,
      ];
      coverageChartRef.current.data.datasets[1].data = [
        chartStats.totalTechniques - chartStats.completedTechniques,
        chartStats.totalSubtechniques - chartStats.completedSubtechniques,
      ];
      coverageChartRef.current.update();
    };

    const tryInit = () => {
      if (cancelled) return;
      if (activeTab !== 'home') return;
      if (!coverageCanvasRef.current) {
        window.setTimeout(tryInit, 100);
        return;
      }

      const rect = coverageCanvasRef.current.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        window.setTimeout(tryInit, 100);
        return;
      }

      destroyChart();
      coverageChartRef.current = new Chart(coverageCanvasRef.current, {
        type: 'bar',
        data: {
          labels: ['Techniques', 'Sub-techniques'],
          datasets: [
            {
              label: 'Completed',
              data: [0, 0],
              backgroundColor: '#4CAF50', // Green for Completed
              borderColor: 'transparent',
              borderRadius: 4, // Rounded bars
              borderWidth: 0,
              barPercentage: 0.6,
            },
            {
              label: 'Pending',
              data: [0, 0],
              backgroundColor: '#F44336', // Red for Pending
              borderColor: 'transparent',
              borderRadius: 4,
              borderWidth: 0,
              barPercentage: 0.6,
            },
          ],
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: {
                color: '#9CA3AF',
                padding: 10,
                font: { size: 11 },
              },
            },
            tooltip: {
              backgroundColor: 'rgba(17, 24, 39, 0.95)',
              titleColor: '#60A5FA',
              bodyColor: '#E5E7EB',
              borderColor: '#374151',
              borderWidth: 1,
            },
          },
          scales: {
            y: {
              beginAtZero: true,
              ticks: { color: '#9CA3AF' },
              grid: { color: 'rgba(75, 85, 99, 0.1)' },
            },
            x: {
              ticks: { color: '#9CA3AF' },
              grid: { color: 'rgba(75, 85, 99, 0.1)' },
            },
          },
        },
      });

      // Apply current stats immediately so bars are visible on first render.
      applyStatsToCoverageChart();
    };

    tryInit();

    return () => {
      cancelled = true;
      destroyChart();
    };
  }, [activeTab]);

  useEffect(() => {
    if (!chartStats || activeTab !== 'home') return;
    if (tacticsChartRef.current) {
      tacticsChartRef.current.data.datasets[0].data = [
        chartStats.completedTactics,
        chartStats.inProgressTactics,
        chartStats.notStartedTactics,
      ];
      tacticsChartRef.current.update();
    }
    if (coverageChartRef.current) {
      coverageChartRef.current.data.datasets[0].data = [
        chartStats.completedTechniques,
        chartStats.completedSubtechniques,
      ];
      coverageChartRef.current.data.datasets[1].data = [
        chartStats.totalTechniques - chartStats.completedTechniques,
        chartStats.totalSubtechniques - chartStats.completedSubtechniques,
      ];
      coverageChartRef.current.update();
    }
  }, [chartStats, activeTab]);

  return (
    <div className="min-h-screen p-2 text-slate-100 font-sans bg-[#0f172a]">
      <div className="overflow-x-hidden">
        <div className="mb-2">
          <Tabs defaultValue="home" value={activeTab} onValueChange={setActiveTab} className="w-full">
            {!hideTopTabs && (
            <TabsList className="grid grid-cols-5 h-11 w-full items-center rounded-sm bg-slate-800/50 backdrop-blur-sm p-0 text-slate-400 border border-slate-700/50 shadow-lg">
              <TabsTrigger
                value="home"
                className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-sm px-6 py-2 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white data-[state=active]:shadow-md hover:text-slate-200 hover:bg-slate-700/50"
              >
                <Home className="h-4 w-4 mr-2" />
                Home
              </TabsTrigger>
              <TabsTrigger
                value="kill-chain"
                className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-sm px-6 py-2 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white data-[state=active]:shadow-md hover:text-slate-200 hover:bg-slate-700/50"
              >
                <GitBranch className="h-4 w-4 mr-2" />
                Kill Chain
              </TabsTrigger>
              <TabsTrigger
                value="project-scope"
                className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-sm px-6 py-2 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white data-[state=active]:shadow-md hover:text-slate-200 hover:bg-slate-700/50"
              >
                <ClipboardList className="h-4 w-4 mr-2" />
                Project Scope
              </TabsTrigger>
              <TabsTrigger
                value="threat-map"
                className="inline-flex w-full items-center justify-center whitespace-nowrap rounded-sm px-6 py-2 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white data-[state=active]:shadow-md hover:text-slate-200 hover:bg-slate-700/50"
              >
                <Network className="h-4 w-4 mr-2" />
                C2 Mapping
              </TabsTrigger>

              <TabsTrigger
                value="timeline"
                className="inline-flex items-center justify-center whitespace-nowrap rounded-sm px-6 py-2 text-sm font-medium ring-offset-background transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-blue-700 data-[state=active]:text-white data-[state=active]:shadow-md hover:text-slate-200 hover:bg-slate-700/50"
              >
                <Clock className="h-4 w-4 mr-2" />
                Timeline
              </TabsTrigger>

            </TabsList>
            )}

            <TabsContent value="home" className="mt-2 focus-visible:outline-none focus-visible:ring-0">
              <div className="space-y-2">
                <MitreControls
                  profiles={availableProfiles}
                  currentProfile={currentProfile}
                  disableActions={disableActions}
                  status={status}
                  statusIcons={statusIcons}
                  statusClasses={statusClasses}
                  onProfileChange={handleProfileChange}
                  onSave={() => void handleSave(false)}
                  onReset={() => void handleReset()}
                  onExport={handleExport}
                  onRefresh={() => void handleRefresh()}
                  showActionButtons={activeTab === 'home'}
                />

                <MitreCharts
                  tacticsCanvasRef={tacticsCanvasRef}
                  coverageCanvasRef={coverageCanvasRef}
                  topTacticsCanvasRef={topTacticsCanvasRef}
                  stats={statsSummary}
                  tacticsProgress={chartStats?.tacticsProgress ?? []}
                  dataset={dataset}
                />
              </div>
            </TabsContent>

            <TabsContent value="kill-chain" className="mt-6 focus-visible:outline-none focus-visible:ring-0">
              <MitreTacticsGrid
                data={dataset}
                expandedTactics={expandedTactics}
                expandedTechniques={expandedTechniques}
                onToggleTactic={toggleTacticExpansion}
                onToggleTechniqueExpansion={toggleSubtechExpansion}
                onToggleTechnique={handleTechniqueToggle}
                onToggleSubTechnique={handleSubTechniqueToggle}
                recentUpdate={recentUpdate}
              />
            </TabsContent>

            <TabsContent value="project-scope" className={`${hideTopTabs ? 'mt-2' : 'mt-6'} focus-visible:outline-none focus-visible:ring-0`}>
              {!hideTopTabs && isAdmin && (
                <div className="mb-3 rounded-md border border-slate-700/70 bg-slate-900/60 px-3 py-2 flex items-center justify-between gap-3 flex-wrap">
                <div className="text-xs text-slate-300">
                  <span className="font-semibold text-slate-100">Scope Status:</span>{' '}
                  {scopeCompletionLocked ? (
                    <span className="text-emerald-300">
                      Completed
                      {scopeCompletedBy ? ` by ${scopeCompletedBy}` : ''}
                      {scopeCompletedAt ? ` (${new Date(scopeCompletedAt).toLocaleString()})` : ''}
                    </span>
                  ) : (
                    <span className="text-amber-300">In Progress</span>
                  )}
                  {isScopeReadOnly && <span className="ml-2 text-red-300">- Locked for non-admin</span>}
                </div>
                <button
                  type="button"
                  onClick={handleScopeCompletionToggle}
                  className={`h-8 px-3 rounded-md border text-xs font-medium transition-colors ${
                    scopeCompletionLocked
                      ? isAdmin
                        ? 'border-amber-500/50 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20'
                        : 'border-slate-600/70 bg-slate-800/70 text-slate-400 cursor-not-allowed'
                      : 'border-emerald-500/50 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                  }`}
                  disabled={scopeCompletionLocked && !isAdmin}
                >
                  {scopeCompletionLocked ? (isAdmin ? 'Unlock Completed Scope' : 'Completed Scope Locked') : 'Mark Completed Scope'}
                </button>
                </div>
              )}
              <MitreTacticsGridScope
                data={dataset}
                expandedTactics={expandedTactics}
                expandedTechniques={expandedTechniques}
                onToggleTactic={toggleTacticExpansion}
                onToggleTechniqueExpansion={toggleSubtechExpansion}
                onToggleTechnique={handleTechniqueScopeToggle}
                onToggleSubTechnique={handleSubTechniqueScopeToggle}
                onUpdateTechniqueNote={handleTechniqueScopeNoteUpdate}
                onUpdateSubTechniqueNote={handleSubTechniqueScopeNoteUpdate}
                forceInScopeOnly={enforceInScopeOnly}
                hideScopeControls={enforceInScopeOnly}
                isReadOnly={disableScopeSelection}
                showTacticCompletion={false}
                showTechniqueCompletion={enforceInScopeOnly}
                onMarkTechniqueCompleted={handleTechniqueScopeCompleted}
              />
            </TabsContent>

            <TabsContent value="threat-map" className="mt-6 focus-visible:outline-none focus-visible:ring-0">
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-xl blur-lg opacity-40"></div>
                <div className="relative bg-slate-900/40 backdrop-blur-xl rounded-xl border border-white/10 overflow-hidden">
                  <C2Channel hideSessionTab={true} />
                </div>
              </div>
            </TabsContent>

            <TabsContent value="timeline" className="mt-6 focus-visible:outline-none focus-visible:ring-0">
              <Timeline
                data={(Array.isArray(dataset?.timeline) ? dataset.timeline : null) as TimelineItem[] | null}
              />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default AttackHome;
