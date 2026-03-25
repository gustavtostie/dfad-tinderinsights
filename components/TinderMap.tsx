"use client";

import { useEffect, useRef } from "react";

// GPS coordinates
const SIDELINJEN = { lat: 59.9225, lng: 10.7571 };
const ENSJØ = { lat: 59.9077, lng: 10.7891 };

// Scatter points around each cluster
const clusterA = [
  [59.9228, 10.7568], [59.9221, 10.7575], [59.9230, 10.7565],
  [59.9224, 10.7580], [59.9219, 10.7573], [59.9226, 10.7561],
  [59.9232, 10.7578], [59.9220, 10.7567], [59.9227, 10.7583],
];
const clusterB = [
  [59.9079, 10.7888], [59.9074, 10.7895], [59.9082, 10.7883],
  [59.9076, 10.7900], [59.9070, 10.7886], [59.9085, 10.7892],
];

export default function TinderMap() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<unknown>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    import("leaflet").then((L) => {
      // Dark map tiles
      const map = L.map(mapRef.current!, {
        center: [59.916, 10.773],
        zoom: 13,
        zoomControl: true,
        attributionControl: false,
      });

      mapInstanceRef.current = map;

      // Dark tile layer
      L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
        maxZoom: 19,
        attribution: "© OpenStreetMap © CARTO",
      }).addTo(map);

      // Attribution (small)
      L.control.attribution({ position: "bottomright", prefix: "" })
        .addAttribution("© OpenStreetMap | © CARTO")
        .addTo(map);

      // Cluster A marker (Sidelinjen)
      const iconA = L.divIcon({
        className: "",
        html: `<div style="
          background:#ff4458;
          width:14px;height:14px;
          border-radius:50%;
          border:2px solid #ff6677;
          box-shadow:0 0 12px #ff445880;
        "></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
      });

      const iconAsmall = L.divIcon({
        className: "",
        html: `<div style="
          background:#ff445899;
          width:8px;height:8px;
          border-radius:50%;
          border:1px solid #ff6677;
        "></div>`,
        iconSize: [8, 8],
        iconAnchor: [4, 4],
      });

      // Main markers
      L.marker([SIDELINJEN.lat, SIDELINJEN.lng], { icon: iconA })
        .addTo(map)
        .bindPopup(`
          <div style="background:#1a1a1a;color:#e0e0e0;padding:12px;border:1px solid #ff4458;border-radius:6px;min-width:200px;">
            <div style="color:#ff4458;font-weight:bold;font-size:12px;margin-bottom:6px;">📍 KLYNGE A — GRÜNERLØKKA</div>
            <div style="font-family:monospace;font-size:11px;color:#888;line-height:1.6;">
              Sidelinjen Bar &amp; Lounge<br>
              Thorvald Meyers gate 26<br>
              <span style="color:#f5c842;">47 tilkoblinger «Sidelinjen_Staff»</span>
            </div>
          </div>
        `, { className: "dark-popup" });

      L.marker([ENSJØ.lat, ENSJØ.lng], { icon: iconA })
        .addTo(map)
        .bindPopup(`
          <div style="background:#1a1a1a;color:#e0e0e0;padding:12px;border:1px solid #ff4458;border-radius:6px;min-width:200px;">
            <div style="color:#ff4458;font-weight:bold;font-size:12px;margin-bottom:6px;">📍 KLYNGE B — ENSJØ</div>
            <div style="font-family:monospace;font-size:11px;color:#888;line-height:1.6;">
              Gladengveien 14<br>
              <span style="color:#ff4458;font-weight:bold;">Åstedet — Thea Lyngstad</span><br>
              «Henrik» swipet herfra
            </div>
          </div>
        `, { className: "dark-popup" });

      // Scatter points Cluster A
      clusterA.forEach(([lat, lng]) => {
        L.marker([lat, lng], { icon: iconAsmall }).addTo(map);
      });

      // Scatter points Cluster B
      clusterB.forEach(([lat, lng]) => {
        L.marker([lat, lng], { icon: iconAsmall }).addTo(map);
      });

      // Route line between them (dotted)
      L.polyline([
        [SIDELINJEN.lat, SIDELINJEN.lng],
        [ENSJØ.lat, ENSJØ.lng],
      ], {
        color: "#ff445855",
        weight: 2,
        dashArray: "6, 8",
      }).addTo(map);
    });

    return () => {
      if (mapInstanceRef.current) {
        (mapInstanceRef.current as { remove: () => void }).remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <>
      <style>{`
        .leaflet-container { background: #0d1117; }
        .leaflet-popup-content-wrapper { background: transparent; border: none; box-shadow: none; padding: 0; }
        .leaflet-popup-tip { background: #1a1a1a; }
        .leaflet-popup-content { margin: 0; }
        .leaflet-control-zoom { border: 1px solid #333 !important; }
        .leaflet-control-zoom a { background: #1a1a1a !important; color: #888 !important; border-bottom: 1px solid #333 !important; }
        .leaflet-control-zoom a:hover { background: #2a2a2a !important; color: #fff !important; }
        .leaflet-attribution-flag { display: none !important; }
        .leaflet-control-attribution { background: rgba(10,10,10,0.7) !important; color: #444 !important; font-size: 10px !important; }
      `}</style>
      <div ref={mapRef} className="w-full h-full" />
    </>
  );
}
