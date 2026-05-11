import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

const COLORS = ['#60a5fa','#34d399','#f59e0b','#f87171','#a78bfa','#fb923c'];

export function AirportChart({ data }) {
  return (
    <div className="bg-gray-800 rounded-xl p-4">
      <h3 className="text-white font-semibold mb-3">Top Airports by Activity</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data.slice(0, 10)}>
          <XAxis dataKey="airport" tick={{ fill: '#9ca3af', fontSize: 11 }} />
          <YAxis tick={{ fill: '#9ca3af', fontSize: 11 }} />
          <Tooltip contentStyle={{ background: '#1f2937', border: 'none' }} />
          <Bar dataKey="departures" fill="#60a5fa" name="Departures" />
          <Bar dataKey="arrivals"   fill="#34d399" name="Arrivals" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function AircraftPieChart({ data }) {
  return (
    <div className="bg-gray-800 rounded-xl p-4">
      <h3 className="text-white font-semibold mb-3">Aircraft Types</h3>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie data={data} dataKey="count" nameKey="type" cx="50%" cy="50%" outerRadius={90} label>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip contentStyle={{ background: '#1f2937', border: 'none' }} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
