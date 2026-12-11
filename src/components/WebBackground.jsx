"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

const WEB_CONFIG = {
  density: 9000,
  linkDistance: 150,
  cellSize: 150,
  lineColor: "23,23,23",
  lineAlpha: 0.18,
  dotColor: "23,23,23",
  dotAlpha: 0.45,
  dotSize: 1.8,
  maxDevicePixelRatio: 2,
};

const cellPointsCache = new Map();

function createRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function hashCell(cellX, cellY) {
  let hash = (Math.imul(cellX + 0x9e3779b9, 0x85ebca6b) ^ Math.imul(cellY + 0x9e3779b9, 0xc2b2ae35)) >>> 0;
  hash = Math.imul(hash ^ (hash >>> 16), 0x7feb352d) >>> 0;
  hash = Math.imul(hash ^ (hash >>> 15), 0x846ca68b) >>> 0;
  hash = (hash ^ (hash >>> 16)) >>> 0;
  return hash || 1;
}

function getCellPoints(cellX, cellY) {
  const cacheKey = `${cellX}:${cellY}`;
  const cachedPoints = cellPointsCache.get(cacheKey);
  if (cachedPoints) {
    return cachedPoints;
  }
  const random = createRandom(hashCell(cellX, cellY));
  const expectedCount = (WEB_CONFIG.cellSize * WEB_CONFIG.cellSize) / WEB_CONFIG.density;
  const pointCount = Math.floor(expectedCount) + (random() < expectedCount % 1 ? 1 : 0);
  const originX = cellX * WEB_CONFIG.cellSize;
  const originY = cellY * WEB_CONFIG.cellSize;
  const points = Array.from({ length: pointCount }, () => ({
    x: originX + random() * WEB_CONFIG.cellSize,
    y: originY + random() * WEB_CONFIG.cellSize,
  }));
  cellPointsCache.set(cacheKey, points);
  return points;
}

function collectVisiblePoints(scrollY) {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const top = scrollY - WEB_CONFIG.linkDistance;
  const bottom = scrollY + height + WEB_CONFIG.linkDistance;
  const lastCellX = Math.floor((width + WEB_CONFIG.linkDistance) / WEB_CONFIG.cellSize);
  const firstCellY = Math.max(0, Math.floor(top / WEB_CONFIG.cellSize));
  const lastCellY = Math.floor(Math.max(0, bottom) / WEB_CONFIG.cellSize);
  const points = [];
  for (let cellY = firstCellY; cellY <= lastCellY; cellY += 1) {
    for (let cellX = 0; cellX <= lastCellX; cellX += 1) {
      getCellPoints(cellX, cellY).forEach((point) => {
        points.push(point);
      });
    }
  }
  return points;
}

function drawLinks(context, points) {
  context.lineWidth = 1;
  points.forEach((point, index) => {
    for (let otherIndex = index + 1; otherIndex < points.length; otherIndex += 1) {
      const otherPoint = points[otherIndex];
      const distance = Math.hypot(point.x - otherPoint.x, point.y - otherPoint.y);
      if (distance >= WEB_CONFIG.linkDistance) {
        continue;
      }
      const alpha = WEB_CONFIG.lineAlpha * (1 - distance / WEB_CONFIG.linkDistance);
      context.strokeStyle = `rgba(${WEB_CONFIG.lineColor}, ${alpha})`;
      context.beginPath();
      context.moveTo(point.x, point.y);
      context.lineTo(otherPoint.x, otherPoint.y);
      context.stroke();
    }
  });
}

function drawDots(context, points) {
  context.fillStyle = `rgba(${WEB_CONFIG.dotColor}, ${WEB_CONFIG.dotAlpha})`;
  points.forEach((point) => {
    context.beginPath();
    context.arc(point.x, point.y, WEB_CONFIG.dotSize, 0, Math.PI * 2);
    context.fill();
  });
}

function drawVisibleWeb(canvas, context, scrollY) {
  const devicePixelRatio = Math.min(window.devicePixelRatio || 1, WEB_CONFIG.maxDevicePixelRatio);
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = width * devicePixelRatio;
  canvas.height = height * devicePixelRatio;
  context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  context.clearRect(0, 0, width, height);
  const points = collectVisiblePoints(scrollY);
  context.save();
  context.translate(0, -scrollY);
  drawLinks(context, points);
  drawDots(context, points);
  context.restore();
}

export default function WebBackground() {
  const canvasRef = useRef(null);
  const paintRef = useRef(() => {});
  const pathname = usePathname();

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) {
      return undefined;
    }
    let frame = 0;
    const paint = () => drawVisibleWeb(canvas, context, window.scrollY);
    const schedulePaint = () => {
      if (frame) {
        return;
      }
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        paint();
      });
    };
    paintRef.current = paint;
    paint();
    window.addEventListener("resize", schedulePaint);
    window.addEventListener("scroll", schedulePaint, { passive: true });
    const observer = new ResizeObserver(schedulePaint);
    observer.observe(document.body);
    return () => {
      paintRef.current = () => {};
      window.removeEventListener("resize", schedulePaint);
      window.removeEventListener("scroll", schedulePaint);
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      paintRef.current();
    });
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 block h-full w-full"
    />
  );
}
