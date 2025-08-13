import React, { useRef, useEffect } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import { Badge } from "./components/ui/badge";

mapboxgl.accessToken = "pk.eyJ1IjoiYXJpYXNjIiwiYSI6ImNsenZjczFvZjA0a2kybnNiN2V4ZGdld2cifQ.v-_RQEddThoBFBkebGsp9A";

const RasterMap: React.FC = () => {
  const mapContainer = useRef<HTMLDivElement | null>(null);
  const map = useRef<mapboxgl.Map | null>(null);

  useEffect(() => {
    if (map.current) return;

    map.current = new mapboxgl.Map({
      container: mapContainer.current!,
      style: "mapbox://styles/mapbox/streets-v12",
      center: [50, 0],
      zoom: 3,
      minZoom: 3,
      maxZoom: 10
    });

    map.current.on("load", () => {
      map.current!.addSource("raster-tiles", {
        type: "raster",
        tiles: ["http://localhost:8000/output/tiles/{z}/{x}/{y}.png"],
        tileSize: 256,
        minzoom: 3,
        maxzoom: 10,
      });

      map.current!.addLayer({
        id: "raster-tiles-layer",
        type: "raster",
        source: "raster-tiles",
        minzoom: 3,
        maxzoom: 10,
      });
    });
  }, []);

  return (
    <div className="flex-1 relative">
      <div ref={mapContainer} className="w-full h-full" />
      <div className="absolute top-4 left-4 z-10">
        <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
          {/* Replace <Map /> with a valid icon or remove it */}
          Interactive Map
        </Badge>
      </div>
    </div>
  )
};

export default RasterMap;
