"use client";
import React, { useEffect, useRef } from "react";
import createGlobe from "cobe";
import { cn } from "../lib/utils";

const hexToRgbNormalized = (hex: string): [number, number, number] => {
  let r = 0, g = 0, b = 0;
  const cleanHex = hex.startsWith("#") ? hex.slice(1) : hex;
  if (cleanHex.length === 3) {
    r = parseInt(cleanHex[0] + cleanHex[0], 16);
    g = parseInt(cleanHex[1] + cleanHex[1], 16);
    b = parseInt(cleanHex[2] + cleanHex[2], 16);
  } else if (cleanHex.length === 6) {
    r = parseInt(cleanHex.substring(0, 2), 16);
    g = parseInt(cleanHex.substring(2, 4), 16);
    b = parseInt(cleanHex.substring(4, 6), 16);
  } else {
    return [0, 0, 0];
  }
  return [r / 255, g / 255, b / 255];
};

interface GlobeProps {
  className?: string;
  theta?: number;
  dark?: number;
  scale?: number;
  diffuse?: number;
  mapSamples?: number;
  mapBrightness?: number;
  baseColor?: string;
  markerColor?: string;
  glowColor?: string;
}

const Globe: React.FC<GlobeProps> = ({
  className,
  theta = 0.25,
  dark = 1,
  scale = 1.1,
  diffuse = 1.2,
  mapSamples = 20000,
  mapBrightness = 6,
  baseColor = "#1f2937",
  markerColor = "#a78bfa",
  glowColor = "#4f46e5",
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const globeRef = useRef<any>(null);
  const phiRef = useRef(0);
  const thetaRef = useRef(theta);
  const isDragging = useRef(false);
  const lastMouseX = useRef(0);
  const lastMouseY = useRef(0);
  const autoRotateSpeed = 0.003;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resolvedBaseColor = hexToRgbNormalized(baseColor);
    const resolvedMarkerColor = hexToRgbNormalized(markerColor);
    const resolvedGlowColor = hexToRgbNormalized(glowColor);

    const locations: { location: [number, number]; size: number }[] = [
      // Origin: India
      { location: [20.5937, 78.9629], size: 0.1 },
      // Destinations
      { location: [37.7749, -122.4194], size: 0.04 }, // San Francisco
      { location: [51.5072, -0.1276], size: 0.04 }, // London
      { location: [35.6762, 139.6503], size: 0.04 }, // Tokyo
      { location: [-33.8688, 151.2093], size: 0.04 }, // Sydney
      { location: [-23.5505, -46.6333], size: 0.04 }, // São Paulo
      { location: [6.5244, 3.3792], size: 0.04 }, // Lagos
      { location: [55.7558, 37.6173], size: 0.04 }, // Moscow
      { location: [39.9042, 116.4074], size: 0.04 }, // Beijing
    ];

    const initGlobe = () => {
      if (globeRef.current) globeRef.current.destroy();

      const rect = canvas.getBoundingClientRect();
      const devicePixelRatio = window.devicePixelRatio || 1;
      const size = rect.width * devicePixelRatio;

      canvas.width = size;
      canvas.height = size;

      globeRef.current = createGlobe(canvas, {
        devicePixelRatio,
        width: size,
        height: size,
        phi: phiRef.current,
        theta: thetaRef.current,
        dark,
        scale,
        diffuse,
        mapSamples,
        mapBrightness,
        baseColor: resolvedBaseColor,
        markerColor: resolvedMarkerColor,
        glowColor: resolvedGlowColor,
        opacity: 1,
        offset: [0, 0],
        markers: locations,
        onRender: (state) => {
          if (!isDragging.current) {
            phiRef.current += autoRotateSpeed;
          }
          state.phi = phiRef.current;
          state.theta = thetaRef.current;
          state.mapBrightness = mapBrightness + Math.sin(performance.now() / 2000) * 1.5;
        },
      });
    };

    const onMouseDown = (e: MouseEvent) => {
      isDragging.current = true;
      lastMouseX.current = e.clientX;
      lastMouseY.current = e.clientY;
    };

    const onMouseMove = (e: MouseEvent) => {
      if (isDragging.current) {
        const deltaX = e.clientX - lastMouseX.current;
        const deltaY = e.clientY - lastMouseY.current;
        const rotationSpeed = 0.002;
        phiRef.current += deltaX * rotationSpeed;
        thetaRef.current = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, thetaRef.current - deltaY * rotationSpeed));
        lastMouseX.current = e.clientX;
        lastMouseY.current = e.clientY;
      }
    };

    const onMouseUp = () => {
      isDragging.current = false;
    };

    const onMouseLeave = () => {
      if (isDragging.current) {
        isDragging.current = false;
      }
    };

    initGlobe();

    canvas.addEventListener("mousedown", onMouseDown);
    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("mouseup", onMouseUp);
    canvas.addEventListener("mouseleave", onMouseLeave);

    window.addEventListener("resize", initGlobe);

    return () => {
      window.removeEventListener("resize", initGlobe);
      if (canvas) {
        canvas.removeEventListener("mousedown", onMouseDown);
        canvas.removeEventListener("mousemove", onMouseMove);
        canvas.removeEventListener("mouseup", onMouseUp);
        canvas.removeEventListener("mouseleave", onMouseLeave);
      }
      if (globeRef.current) globeRef.current.destroy();
    };
  }, [baseColor, markerColor, glowColor, theta, dark, scale, diffuse, mapSamples, mapBrightness]);

  return (
    <div className={cn("flex items-center justify-center w-full h-full", className)}>
      <canvas
        ref={canvasRef}
        style={{
          width: "100%",
          height: "100%",
          aspectRatio: "1",
          cursor: "none",
        }}
      />
    </div>
  );
};

export default Globe;