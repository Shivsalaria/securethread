import React, { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTerminal, faCopy, faFileDownload, faChevronLeft, faChevronRight } from '@fortawesome/free-solid-svg-icons';
import { useAppDispatch, useAppSelector } from '@/redux/store/hooks';
import { fetchProfileHistory } from '@/redux/actions/profileActions22';

const CommandHistory: React.FC = () => {
  const dispatch = useAppDispatch();
  const activeProfile = useAppSelector((state) => state.profile.activeProfile);
  const profileHistory = useAppSelector((state) => activeProfile ? state.profile.profileHistory[activeProfile] || [] : []);
  const loading = useAppSelector((state) => state.profile.loading);
  // console.log(profileHistory);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    if (activeProfile) {
      dispatch(fetchProfileHistory(activeProfile));
    }
  }, [dispatch, activeProfile]);

  const totalPages = Math.ceil(profileHistory.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentItems = profileHistory.slice(startIndex, endIndex);

  const handlePreviousPage = () => {
    setCurrentPage((prev) => Math.max(prev - 1, 1));
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!activeProfile) {
    return <div>No active profile selected</div>;
  }

  if (!Array.isArray(profileHistory)) {
    return <div>No command history available</div>;
  }


  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleString('en-IN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };


  return (
    <div className="space-y-4">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="text-left py-3 px-4 font-medium text-slate-500">Timestamp</th>
              <th className="text-left py-3 px-4 font-medium text-slate-500">Tool</th>
              <th className="text-left py-3 px-4 font-medium text-slate-500">Command</th>
              <th className="text-left py-3 px-4 font-medium text-slate-500">Status</th>
              <th className="text-left py-3 px-4 font-medium text-slate-500">Duration</th>
              <th className="text-left py-3 px-4 font-medium text-slate-500">Actions</th>
            </tr>
          </thead>
          <tbody>
            {currentItems.length === 0 ? (
              <tr>
                <td colSpan={6} className="py-4 text-center text-slate-500">
                  No commands executed yet
                </td>
              </tr>
            ) : (
              currentItems.map((history: any, index: number) => (
                <tr key={index} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="py-3 px-4">{history.time_stamp}</td>
                  <td className="py-3 px-4">
                    <Badge variant="outline" className="bg-blue-50 text-blue-600 border-blue-200">
                      {history.tool}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 font-mono text-sm">{history.cmd}</td>
                  <td className="py-3 px-4">
                    <Badge variant="outline" className="bg-green-50 text-green-600 border-green-200">
                      {history.status}
                    </Badge>
                  </td>
                  <td className="py-3 px-4">{history.duration || '-'}</td>
                  <td className="py-3 px-4">
                    <div className="flex space-x-2">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0 !rounded-button">
                            <FontAwesomeIcon icon={faTerminal} className="text-slate-500" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-3xl">
                          <DialogHeader>
                            <DialogTitle>Terminal Output</DialogTitle>
                            <DialogDescription>
                              Command executed at {formatDate(history.time_stamp)}
                            </DialogDescription>
                          </DialogHeader>
                          <div className="bg-slate-900 rounded-md p-4 my-4">
                            <div className="flex items-center justify-between mb-2">
                              <code className="text-green-400 text-sm">$ {history.cmd}</code>
                              <div className="flex items-center gap-2">
                                <Button variant="ghost" size="sm" className="h-8 !rounded-button whitespace-nowrap">
                                  <FontAwesomeIcon icon={faCopy} className="mr-2" />
                                  Copy
                                </Button>
                                <Button variant="ghost" size="sm" className="h-8 !rounded-button whitespace-nowrap">
                                  <FontAwesomeIcon icon={faFileDownload} className="mr-2" />
                                  Download
                                </Button>
                              </div>
                            </div>
                            <ScrollArea className="h-[400px]">
                              <pre className="text-slate-100 text-sm font-mono whitespace-pre-wrap">
                                {history.output}
                              </pre>
                            </ScrollArea>
                          </div>
                          <DialogFooter>
                            <Button variant="outline" className="!rounded-button whitespace-nowrap">
                              Close
                            </Button>
                          </DialogFooter>
                        </DialogContent>
                      </Dialog>
                      {/* <Button variant="ghost" size="sm" className="h-8 w-8 p-0 !rounded-button">
                        <FontAwesomeIcon icon={faCopy} className="text-slate-500" />
                      </Button>
                      <Button variant="ghost" size="sm" className="h-8 w-8 p-0 !rounded-button">
                        <FontAwesomeIcon icon={faFileDownload} className="text-slate-500" />
                      </Button> */}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {profileHistory.length > 0 && (
        <div className="flex items-center justify-between px-4 py-3">
          <div className="text-sm text-slate-500">
            Showing {startIndex + 1} to {Math.min(endIndex, profileHistory.length)} of {profileHistory.length} entries
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handlePreviousPage}
              disabled={currentPage === 1}
              className="!rounded-button"
            >
              <FontAwesomeIcon icon={faChevronLeft} className="mr-2" />
              Previous
            </Button>
            <span className="text-sm text-slate-500">
              Page {currentPage} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={handleNextPage}
              disabled={currentPage === totalPages}
              className="!rounded-button"
            >
              Next
              <FontAwesomeIcon icon={faChevronRight} className="ml-2" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommandHistory; 