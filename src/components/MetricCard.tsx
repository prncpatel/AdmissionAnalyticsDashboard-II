import { LucideIcon } from 'lucide-react';

interface MetricCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  color: string;
  highlight?: boolean;
}

const MetricCard = ({ title, value, icon: Icon, color, highlight }: MetricCardProps) => {
  const getHighlightColor = () => {
    if (!highlight) return '';
    if (value > 1000) return 'border-red-500 shadow-red-100';
    if (value > 500) return 'border-orange-500 shadow-orange-100';
    return '';
  };

  return (
    <div className={`bg-white rounded-xl shadow-lg p-6 border-l-4 transition-all hover:shadow-xl ${color} ${getHighlightColor()}`}>
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 uppercase tracking-wider">{title}</p>
          <p className={`text-3xl font-bold mt-2 ${value > 1000 ? 'text-red-600' : value > 500 ? 'text-orange-600' : 'text-gray-900'}`}>
            {value.toLocaleString()}
          </p>
        </div>
        <div className={`p-4 rounded-full ${color.replace('border-', 'bg-').replace('-600', '-100')}`}>
          <Icon className={`w-8 h-8 ${color.replace('border-', 'text-')}`} />
        </div>
      </div>
    </div>
  );
};

export default MetricCard;
