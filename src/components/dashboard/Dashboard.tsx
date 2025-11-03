import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import StatCard from '@/components/dashboard/Cards/StatCard';
import ToolCategoryBar from '@/components/dashboard/ToolCategoryBar';
import StatusDonut from '@/components/dashboard/StatusDonut';
import RecentCommands from '@/components/dashboard/RecentCommands';
import TopTools from '@/components/dashboard/TopTools';
import { toolCategories, tools } from '@/components/dashboard/toolsData';
import { commandHistoryData } from '@/components/dashboard/staticData';

const Dashboard = () => {
  const location = useLocation();
  if (!location.pathname.startsWith('/dashboard')) {
    return null;
  }
  const [stats, setStats] = useState({
    totalTools: 0,
    totalCategories: 0,
    totalCommands: 0,
    completed: 0
  });

  useEffect(() => {
    const totalTools = tools.length;
    const totalCategories = toolCategories.length;
    const totalCommands = commandHistoryData.length;
    const completed = commandHistoryData.filter(c => c.status === 'Completed').length;
    setStats({ totalTools, totalCategories, totalCommands, completed });
  }, []);

  return (
    <div className="space-y-2">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Tools" value={stats.totalTools} hint="Across all categories" />
        <StatCard title="Categories" value={stats.totalCategories} hint="Tool groups" />
        <StatCard title="Commands Run" value={stats.totalCommands} hint="History records" />
        <StatCard title="Completed" value={stats.completed} hint="Successful executions" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2"><ToolCategoryBar /></div>
        <div className="lg:col-span-1"><StatusDonut /></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2"><RecentCommands /></div>
        <div className="lg:col-span-1"><TopTools /></div>
      </div>
    </div>
  );
};

export default Dashboard;


// function Dashboard() {
//   return (
//     <div>
//       Hello Dashboard
//     </div>
//   )
// }

// export default Dashboard
