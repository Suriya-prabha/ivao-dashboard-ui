import { useEffect, useState } from 'react';
import { fetchSummary, fetchPilots, fetchAirports, fetchAircraft } from '../api';

import KPICards from '../components/KPICards';
import Map from '../components/Map';
import { AirportChart, AircraftPieChart } from '../components/Charts';
import Sidebar from '../components/Sidebar';

export default function Dashboard() {

  const [summary, setSummary] = useState(null);

  const [pilots, setPilots] = useState([]);

  const [airports, setAirports] = useState([]);

  const [aircraft, setAircraft] = useState([]);

  const [selected, setSelected] = useState(null);

  const [search, setSearch] = useState('');

  useEffect(() => {

    fetchSummary().then(setSummary);

    fetchPilots().then(data => {

      console.log("PILOTS API:", data);

      setPilots(
        Array.isArray(data)
          ? data
          : []
      );
    });

    fetchAirports().then(data => {

      setAirports(
        Array.isArray(data)
          ? data
          : []
      );
    });

    fetchAircraft().then(data => {

      setAircraft(
        Array.isArray(data)
          ? data
          : []
      );
    });

  }, []);

  const filtered = Array.isArray(pilots)
    ? pilots.filter(p =>

        (p.callsign ?? '')
          .toLowerCase()
          .includes(search.toLowerCase())

        ||

        (p.departure ?? '')
          .toLowerCase()
          .includes(search.toLowerCase())

        ||

        (p.arrival ?? '')
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    : [];

  console.log(filtered);

  return (

    <div className="min-h-screen bg-gray-950 text-white p-6">

      {/* Header */}

      <div className="flex items-center justify-between mb-6">

        <h1 className="text-2xl font-normal tracking-wide text-white">
          ✈ IVAO Operations Dashboard
        </h1>

        <input
          value={search}
          onChange={e => setSearch(e.target.value)}
          placeholder="Search callsign / airport..."
          className="bg-gray-800 text-white px-4 py-2 rounded-lg text-sm w-64 outline-none"
        />

      </div>

      {/* KPI Cards */}

      <KPICards summary={summary} />

      {/* Map */}

      <div className="h-[500px] mb-6 rounded-xl overflow-hidden">

        <Map
          pilots={filtered}
          onSelect={setSelected}
        />

      </div>

      {/* Charts */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">

        <AirportChart data={airports} />

        <AircraftPieChart data={aircraft} />

      </div>

      {/* Flight Table */}

      <div className="bg-gray-800 rounded-xl p-4">

        <h3 className="text-white font-semibold mb-3">
          Active Flights
        </h3>

        <div className="overflow-x-auto">

          <table className="w-full text-sm text-gray-300">

            <thead className="text-gray-500 border-b border-gray-700">

              <tr>

                {[
                  'Callsign',
                  'From',
                  'To',
                  'Aircraft',
                  'Altitude',
                  'Speed',
                  'State'
                ].map(h => (

                  <th
                    key={h}
                    className="text-left py-2 pr-4"
                  >
                    {h}
                  </th>

                ))}

              </tr>

            </thead>

            <tbody>

              {filtered.map((p, index) => (

                <tr
                  key={index}
                  onClick={() => setSelected(p)}
                  className="border-b border-gray-700 hover:bg-gray-700 cursor-pointer"
                >

                  <td className="py-2 pr-4 font-medium text-blue-400">
                    {p.callsign ?? '—'}
                  </td>

                  <td className="pr-4">
                    {p.departure ?? '—'}
                  </td>

                  <td className="pr-4">
                    {p.arrival ?? '—'}
                  </td>

                  <td className="pr-4">
                    {p.aircraft ?? '—'}
                  </td>

                  <td className="pr-4">
                    {p.altitude
                      ? `${p.altitude.toLocaleString()} ft`
                      : '—'}
                  </td>

                  <td className="pr-4">
                    {p.ground_speed ?? '—'} kts
                  </td>

                  <td>
                    {p.state ?? '—'}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

      {/* Sidebar */}

      <Sidebar
        flight={selected}
        onClose={() => setSelected(null)}
      />

    </div>
  );
}