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
import MitreOverallProgress from './MitreOverallProgress';
import MitreTacticsGrid from './MitreTacticsGrid';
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
} from '@/redux/slices/MitreSlice';
import { setActiveProfile } from '@/redux/slices/profileSlice';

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

const MitreHome: React.FC = () => {
  const dispatch = useAppDispatch();
  const { dataset, loading, saving, hasUnsavedChanges, error } = useAppSelector(
    (state) => state.mitre,
  );
  const {
    profiles: profileList,
    activeProfile,
    loading: profilesLoading,
    error: profileError,
  } = useAppSelector((state) => state.profile);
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

  const tacticsCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const coverageCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const topTacticsCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const tacticsChartRef = useRef<Chart | null>(null);
  const coverageChartRef = useRef<Chart | null>(null);
  const topTacticsChartRef = useRef<Chart | null>(null);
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
    await dispatch(fetchMitreMatrix(currentProfile));
    setStatus({ message: 'Reset complete', type: 'success' });
  }, [currentProfile, dispatch]);

  const handleRefresh = useCallback(async () => {
    if (!currentProfile) {
      window.alert('Please select a profile first');
      return;
    }
    await dispatch(fetchMitreMatrix(currentProfile));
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
    },
    [dispatch],
  );

  const handleSubTechniqueToggle = useCallback(
    (tacticIndex: number, techniqueIndex: number, subIndex: number) => {
      dispatch(toggleMitreSubTechnique({ tacticIndex, techniqueIndex, subIndex }));
    },
    [dispatch],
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
    const top5 = tacticProgress.slice(0, 5);

    return {
      completedTactics,
      inProgressTactics,
      notStartedTactics,
      totalTechniques,
      completedTechniques,
      totalSubtechniques,
      completedSubtechniques,
      top5,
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
    void dispatch(fetchMitreMatrix(currentProfile));
  }, [currentProfile, hasCurrentProfile, dispatch]);

  useEffect(() => {
    setExpandedTactics({});
    setExpandedTechniques({});
  }, [currentProfile]);

  useEffect(() => {
    const interval = window.setInterval(() => {
      void handleSave(true);
    }, 30000);
    return () => clearInterval(interval);
  }, [handleSave]);

  useEffect(() => {
    if (!tacticsCanvasRef.current) return;
    tacticsChartRef.current?.destroy();
    tacticsChartRef.current = new Chart(tacticsCanvasRef.current, {
      type: 'doughnut',
      data: {
        labels: ['Completed', 'In Progress', 'Not Started'],
        datasets: [
          {
            data: [0, 0, 0],
            backgroundColor: [
              'rgba(34, 197, 94, 0.8)',
              'rgba(59, 130, 246, 0.8)',
              'rgba(107, 114, 128, 0.8)',
            ],
            borderColor: [
              'rgba(34, 197, 94, 1)',
              'rgba(59, 130, 246, 1)',
              'rgba(107, 114, 128, 1)',
            ],
            borderWidth: 2,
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
      },
    });
    return () => {
      tacticsChartRef.current?.destroy();
    };
  }, []);

  useEffect(() => {
    if (!coverageCanvasRef.current) return;
    coverageChartRef.current?.destroy();
    coverageChartRef.current = new Chart(coverageCanvasRef.current, {
      type: 'bar',
      data: {
        labels: ['Techniques', 'Sub-techniques'],
        datasets: [
          {
            label: 'Completed',
            data: [0, 0],
            backgroundColor: 'rgba(34, 197, 94, 0.8)',
            borderColor: 'rgba(34, 197, 94, 1)',
            borderWidth: 2,
          },
          {
            label: 'Pending',
            data: [0, 0],
            backgroundColor: 'rgba(107, 114, 128, 0.8)',
            borderColor: 'rgba(107, 114, 128, 1)',
            borderWidth: 2,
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
            grid: { color: 'rgba(75, 85, 99, 0.3)' },
          },
          x: {
            ticks: { color: '#9CA3AF' },
            grid: { color: 'rgba(75, 85, 99, 0.3)' },
          },
        },
      },
    });
    return () => {
      coverageChartRef.current?.destroy();
    };
  }, []);

  useEffect(() => {
    if (!topTacticsCanvasRef.current) return;
    topTacticsChartRef.current?.destroy();
    topTacticsChartRef.current = new Chart(topTacticsCanvasRef.current, {
      type: 'bar',
      data: {
        labels: [],
        datasets: [
          {
            label: 'Progress %',
            data: [],
            backgroundColor: 'rgba(59, 130, 246, 0.8)',
            borderColor: 'rgba(59, 130, 246, 1)',
            borderWidth: 2,
          },
        ],
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            backgroundColor: 'rgba(17, 24, 39, 0.95)',
            titleColor: '#60A5FA',
            bodyColor: '#E5E7EB',
            borderColor: '#374151',
            borderWidth: 1,
            callbacks: {
              label: (context) => `Progress: ${context.parsed.x}%`,
            },
          },
        },
        scales: {
          x: {
            beginAtZero: true,
            max: 100,
            ticks: { color: '#9CA3AF' },
            grid: { color: 'rgba(75, 85, 99, 0.3)' },
          },
          y: {
            ticks: {
              color: '#9CA3AF',
              font: { size: 10 },
            },
            grid: { display: false },
          },
        },
      },
    });
    return () => {
      topTacticsChartRef.current?.destroy();
    };
  }, []);

  useEffect(() => {
    if (!chartStats) return;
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
    if (topTacticsChartRef.current) {
      topTacticsChartRef.current.data.labels = chartStats.top5.map((t) =>
        t.name.length > 15 ? `${t.name.substring(0, 15)}...` : t.name,
      );
      topTacticsChartRef.current.data.datasets[0].data = chartStats.top5.map(
        (t) => t.progress,
      );
      topTacticsChartRef.current.data.datasets[0].backgroundColor =
        chartStats.top5.map((t) => {
          if (t.progress === 100) return 'rgba(34, 197, 94, 0.8)';
          if (t.progress > 50) return 'rgba(59, 130, 246, 0.8)';
          return 'rgba(251, 191, 36, 0.8)';
        });
      topTacticsChartRef.current.update();
    }
  }, [chartStats]);
  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen p-4">
      <div className="mx-auto px-4 max-w-full overflow-x-hidden">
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
        />

        <MitreCharts
          tacticsCanvasRef={tacticsCanvasRef}
          coverageCanvasRef={coverageCanvasRef}
          topTacticsCanvasRef={topTacticsCanvasRef}
        />

        <MitreOverallProgress overallStats={overallStats} />

        <MitreTacticsGrid
          data={dataset}
          expandedTactics={expandedTactics}
          expandedTechniques={expandedTechniques}
          onToggleTactic={toggleTacticExpansion}
          onToggleTechniqueExpansion={toggleSubtechExpansion}
          onToggleTechnique={handleTechniqueToggle}
          onToggleSubTechnique={handleSubTechniqueToggle}
        />
      </div>
    </div>
  );
};

export default MitreHome;