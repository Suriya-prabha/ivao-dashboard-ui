import { MapContainer, TileLayer, Marker, Popup, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Rotate airplane emoji as SVG icon based on heading
const makeIcon = (heading) => L.divIcon({
  html: `<div style="transform: rotate(${heading}deg); font-size: 20px; line-height:1;">✈️</div>`,
  className: '',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

export default function Map({ pilots, onSelect }) {
  return (
    <MapContainer
      center={[20, 0]}
      zoom={2}
      className="w-full h-full rounded-xl"
      style={{ minHeight: '500px' }}
    >
      <TileLayer
        url="[{s}.tile.openstreetmap.org](https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png)"
        attribution='© OpenStreetMap contributors'
      />
      {pilots.map((p) => (
        <Marker
          key={p.id}
          position={[p.latitude, p.longitude]}
          icon={makeIcon(p.heading)}
          eventHandlers={{ click: () => onSelect(p) }}
        >
          <Tooltip>{p.callsign}</Tooltip>
          <Popup>
            <div className="text-sm">
              <strong>{p.callsign}</strong><br />
              {p.departure} → {p.arrival}<br />
              Alt: {p.altitude} ft | GS: {p.ground_speed} kts<br />
              State: {p.state}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}

// import {
//   MapContainer,
//   TileLayer,
//   Marker,
//   Popup,
// } from "react-leaflet";

// import L from "leaflet";

// import "leaflet/dist/leaflet.css";

// const planeIcon = new L.Icon({
//   iconUrl:
//     "https://cdn-icons-png.flaticon.com/512/684/684908.png",

//   iconSize: [30, 30],
// });

// export default function Map({
//   pilots,
//   onSelect,
// }) {

//   return (

//     <MapContainer
//       center={[20, 0]}
//       zoom={2}
//       style={{
//         height: "100%",
//         width: "100%",
//       }}
//     >

//       <TileLayer
//         attribution='&copy; OpenStreetMap contributors'
//         url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//       />

//       {pilots.map((pilot) => (

//         <Marker
//           key={pilot.id}
//           position={[
//             pilot.latitude,
//             pilot.longitude,
//           ]}
//           icon={planeIcon}
//           eventHandlers={{
//             click: () => onSelect(pilot),
//           }}
//         >

//           <Popup>

//             <div>

//               <h3>
//                 {pilot.callsign}
//               </h3>

//               <p>
//                 {pilot.departure}
//                 →
//                 {pilot.arrival}
//               </p>

//               <p>
//                 Alt:
//                 {pilot.altitude} ft
//               </p>

//               <p>
//                 Speed:
//                 {pilot.ground_speed} kts
//               </p>

//             </div>

//           </Popup>

//         </Marker>

//       ))}

//     </MapContainer>
//   );
// }