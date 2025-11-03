import React, { useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import BarChart from '@/components/dashboard/Charts/BarChart';
import { toolCategories, tools } from '@/components/dashboard/toolsData';

const ToolCategoryBar: React.FC = () => {
  const { categories, values } = useMemo(() => {
    const counts = toolCategories.map(cat => tools.filter(t => t.category === cat).length);
    return { categories: toolCategories, values: counts };
  }, []);

  return (
    <Card className="border-slate-200 h-full">
      <CardHeader>
        <CardTitle className="text-base">Tools by Category</CardTitle>
      </CardHeader>
      <CardContent>
        <BarChart title="" categories={categories} values={values} height={260} />
      </CardContent>
    </Card>
  );
};

export default ToolCategoryBar;


