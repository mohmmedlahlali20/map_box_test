import React, {useRef, useEffect, useState} from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import {Badge} from "@/components/ui/badge";
import {Map} from "lucide-react";

mapboxgl.accessToken = "pk.eyJ1IjoiYXJpYXNjIiwiYSI6ImNsenZjczFvZjA0a2kybnNiN2V4ZGdld2cifQ.v-_RQEddThoBFBkebGsp9A";

const MapboxViewer: React.FC = () => {
    const mapContainer = useRef<HTMLDivElement | null>(null);
    const map = useRef<mapboxgl.Map | null>(null);
    const [mapState, setMapState] = useState<{ center: [number, number]; zoom: number } | null>(null);

    useEffect(() => {
        if (map.current) return;

        const savedCenter = localStorage.getItem("mapCenter");
        const savedZoom = localStorage.getItem("mapZoom");

        const center: [number, number] = savedCenter ? JSON.parse(savedCenter) : [50, 0];
        const zoom: number = savedZoom ? JSON.parse(savedZoom) : 3;

        map.current = new mapboxgl.Map({
            container: mapContainer.current!,
            style: "mapbox://styles/mapbox/streets-v12",
            center,
            zoom,
            minZoom: 3,
            maxZoom: 13,
        });

        map.current.on("load", () => {
            map.current!.addSource("raster-tiles", {
                type: "raster",
                tiles: [
                    "http://localhost:8000/output/tiles/{z}/{x}/{y}.png"
                ],
                tileSize: 256,
                minzoom: 3,
                maxzoom: 13,
            });

            map.current!.addLayer({
                id: "raster-tiles-layer",
                type: "raster",
                source: "raster-tiles",
                minzoom: 3,
                maxzoom: 13,
            });
        });

        const updateMapState = () => {
            if (!map.current) return;
            const center = map.current.getCenter();
            const zoom = map.current.getZoom();

            setMapState({center: [center.lng, center.lat], zoom});
            localStorage.setItem("mapCenter", JSON.stringify([center.lng, center.lat]));
            localStorage.setItem("mapZoom", JSON.stringify(zoom));
        };

        map.current.on("moveend", updateMapState);
        map.current.on("zoomend", updateMapState);

        map.current.addControl(new mapboxgl.NavigationControl(), "top-right");
        map.current.addControl(new mapboxgl.FullscreenControl(), "top-right");

        return () => {
            if (map.current) {
                map.current.off("moveend", updateMapState);
                map.current.off("zoomend", updateMapState);
                map.current.remove();
                map.current = null;
            }
        };
    }, []);

    return (
        <div className="flex flex-col lg:flex-row h-screen bg-background">
            <div className="flex-1 relative">
                <div ref={mapContainer} className="w-full h-full"/>
                <div className="absolute top-4 left-4 z-10">
                    <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                        <Map className="w-3 h-3 mr-1"/> Interactive Map
                    </Badge>
                </div>
            </div>
            {mapState && (
                <div className="absolute bottom-4 left-4 p-2 bg-white bg-opacity-80 rounded shadow">
                    <div>Longitude: {mapState.center[0].toFixed(4)}</div>
                    <div>Latitude: {mapState.center[1].toFixed(4)}</div>
                    <div>Zoom: {mapState.zoom.toFixed(2)}</div>
                </div>
            )}
        </div>
    );
};

export default MapboxViewer;
