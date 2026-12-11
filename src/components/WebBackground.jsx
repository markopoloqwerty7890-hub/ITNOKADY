"use client";

import { useEffect, useRef } from "react";

const WEB_CONFIG = {
  density: 9000,
  linkDistance: 150,
  lineColor: "23,23,23",
  lineAlpha: 0.18,
  dotColor: "23,23,23",
  dotAlpha: 0.45,
  dotSize: 1.8,
  resizeDelayMs: 150,
  maxDevicePixelRatio: 2,
};

function createRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function createPoints(width, height) {
  const random = createRandom(1);
  const pointCount = Math.round((width * height) / WEB_CONFIG.density);
  return Array.from({ length: pointCount }, () => ({
    x: random() * width,
    y: random() * height,
  }));
}

function getPageSize() {
  const width = window.innerWidth;
  const height = Math.max(document.documentElement.scrollHeight, window.innerHeight);
  return { width, height };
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

function drawVisibleWeb(canvas, context, points, scrollY) {
  const devicePixelRatio = Math.min(
    window.devicePixelRatio || 1,
    WEB_CONFIG.maxDevicePixelRatio,
  );
  const width = window.innerWidth;
  const height = window.innerHeight;
  canvas.width = width * devicePixelRatio;
  canvas.height = height * devicePixelRatio;
  context.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  context.clearRect(0, 0, width, height);
  const top = scrollY - WEB_CONFIG.linkDistance;
  const bottom = scrollY + height + WEB_CONFIG.linkDistance;
  const visiblePoints = points.filter((point) => point.y >= top && point.y <= bottom);
  context.save();
  context.translate(0, -scrollY);
  drawLinks(context, visiblePoints);
  drawDots(context, visiblePoints);
  context.restore();
}

export default function WebBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) {
      return undefined;
    }
    let points = [];
    let pageWidth = 0;
    let pageHeight = 0;
    let resizeTimer = 0;
    let frame = 0;
    const syncPoints = () => {
      const { width, height } = getPageSize();
      if (width === pageWidth && height === pageHeight) {
        return;
      }
      pageWidth = width;
      pageHeight = height;
      points = createPoints(width, height);
    };
    const paint = () => drawVisibleWeb(canvas, context, points, window.scrollY);
    const render = () => {
      syncPoints();
      paint();
    };
    const handleScroll = () => {
      if (frame) {
        return;
      }
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        paint();
      });
    };
    const handleResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(render, WEB_CONFIG.resizeDelayMs);
    };
    const observer = new ResizeObserver(handleResize);
    render();
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    observer.observe(document.body);
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      window.clearTimeout(resizeTimer);
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 block h-full w-full"
    />
  );
}
