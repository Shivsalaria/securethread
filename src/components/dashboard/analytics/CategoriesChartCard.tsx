import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import BarChart from '@/components/dashboard/Charts/BarChart';
import { ToolCategoryDatum } from '@/redux/types/Analytics';

interface CategoriesChartCardProps {
  categories?: ToolCategoryDatum[];
  loading?: boolean;
}

const CategoriesChartCard = ({ categories = [], loading }: CategoriesChartCardProps) => {
  const labels = categories.map((category, index) => category.category || `Category ${index + 1}`);
  const values = categories.map((category) => category.count ?? 0);

  return (
    <Card className="h-full border border-white/5 bg-slate-900/60 text-slate-100 shadow-2xl shadow-slate-950/40">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg text-white">Tools by Category</CardTitle>
        <p className="text-sm text-slate-400">
          Category saturation powered by the same neon palette as Mitre donuts.
        </p>
      </CardHeader>
      <CardContent className="min-h-[320px]">
        {loading ? (
          <div className="h-64 animate-pulse rounded-2xl bg-slate-800/70" />
        ) : categories.length ? (
          <BarChart title="" categories={labels} values={values} height={280} />
        ) : (
          <div className="rounded-2xl border border-dashed border-white/10 py-10 text-center text-sm text-slate-400">
            Category distribution not available
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CategoriesChartCard;


