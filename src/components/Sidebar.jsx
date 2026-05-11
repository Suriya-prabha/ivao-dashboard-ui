export default function Sidebar({ flight, onClose }) {
  if (!flight) return null;
  return (
    <div className="fixed right-0 top-0 h-full w-80 bg-gray-900 border-l border-gray-700 p-6 z-50 overflow-y-auto">
      <button onClick={onClose} className="text-gray-400 hover:text-white mb-4">✕ Close</button>
      <h2 className="text-white text-xl font-bold mb-2">{flight.callsign}</h2>
      <div className="space-y-3 text-sm text-gray-300">
        <Row label="Route"      value={`${flight.departure ?? '?'} → ${flight.arrival ?? '?'}`} />
        <Row label="Aircraft"   value={flight.aircraft} />
        <Row label="Altitude"   value={`${flight.altitude?.toLocaleString()} ft`} />
        <Row label="Speed"      value={`${flight.ground_speed} kts`} />
        <Row label="Heading"    value={`${flight.heading}°`} />
        <Row label="State"      value={flight.state} />
        <Row label="Simulator"  value={flight.simulator} />
        <Row label="Rating"     value={flight.rating} />
        <Row label="Dist to Arr" value={`${flight.arrival_dist?.toFixed(0)} nm`} />
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between border-b border-gray-800 pb-2">
      <span className="text-gray-500">{label}</span>
      <span className="text-white font-medium">{value ?? '—'}</span>
    </div>
  );
}
