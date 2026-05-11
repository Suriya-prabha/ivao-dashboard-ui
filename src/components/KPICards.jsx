import { Plane, Radio, Eye, Users } from 'lucide-react';

const cards = [
  { key: 'pilots',         label: 'Active Pilots',    icon: Plane,  color: 'text-blue-400' },
  { key: 'atc',            label: 'ATC Online',        icon: Radio,  color: 'text-green-400' },
  { key: 'observers',      label: 'Observers',         icon: Eye,    color: 'text-yellow-400' },
  { key: 'unique_users_24h', label: 'Users (24h)',     icon: Users,  color: 'text-purple-400' },
];

export default function KPICards({ summary }) {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
      {cards.map(({ key, label, icon: Icon, color }) => (
        <div key={key} className="bg-gray-800 rounded-xl p-4 flex items-center gap-4">
          <Icon className={`w-8 h-8 ${color}`} />
          <div>
            <p className="text-gray-400 text-sm">{label}</p>
            <p className="text-white text-2xl font-bold">{summary?.[key] ?? '—'}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
