"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
} from "react";
import { gsap, ScrollTrigger } from "../../animations/gsap";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import Robot from "./Robot";
import {
    createSmoothScroll,
    getLeftExitOffset,
    ROBOT_MOVE_SCROLL_PX,
    ROBOT_WALK_CYCLE_DISTANCE,
    ROBOT_WALK_MOVE_THRESHOLD,
    ROBOT_WALK_SETTLE_FACTOR,
    ROBOT_WALK_SWING_SMOOTH,
} from "./robot-motion";

const BASE_WIDTH = 200;
const BASE_HEIGHT = 230;
const easeMove = gsap.parseEase("sine.inOut");
const RobotAnchorContext = createContext(null);

function normalizeRobotColor(color) {
    return color === "blue" ? "blue" : "default";
}

function readAnchorColor(anchorsMap, anchor) {
    const liveColor = anchorsMap.get(anchor.id)?.color;
    return normalizeRobotColor(liveColor ?? anchor.color);
}

export function useRobotAnchor() {
    const ctx = useContext(RobotAnchorContext);
    if (!ctx) {
        throw new Error("useRobotAnchor должен использоваться внутри RobotAnchorProvider");
    }
    return ctx;
}

function getOffscreenCenterX(side, width) {
    const margin = width * 0.65 + 48;
    if (side === "left") {
        return -margin;
    }
    return (typeof window !== "undefined" ? window.innerWidth : 1440) + margin;
}

export function RobotAnchorProvider({ children, mode = "default", robotVariant = "default" }) {
    const isFixedMode = mode === "fixed";
    const containerRef = useRef(null);
    const robotRef = useRef(null);
    const anchorsMapRef = useRef(new Map());
    const walkRef = useRef({ phase: 0, lastX: null, swing: 0, isWalking: false });
    const [isReady, setIsReady] = useState(false);
    const [anchorsVersion, setAnchorsVersion] = useState(0);
    const [robotColor, setRobotColor] = useState("default");
    const robotColorRef = useRef("default");
    const isDesktop = useMediaQuery("(min-width: 1024px)");
    const prefersReducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");

    const registerAnchor = useCallback((id, el, anchorPose, options = {}) => {
        anchorsMapRef.current.set(id, {
            id,
            el,
            pose: anchorPose,
            exitSide: options.exitSide,
            color: options.color,
        });
        if (isFixedMode) {
            setAnchorsVersion((v) => v + 1);
        }
    }, [isFixedMode]);

    const unregisterAnchor = useCallback((id) => {
        anchorsMapRef.current.delete(id);
        if (isFixedMode) {
            setAnchorsVersion((v) => v + 1);
        }
    }, [isFixedMode]);

    useEffect(() => {
        if (isFixedMode) {
            return;
        }
        const container = containerRef.current;
        const robotEl = robotRef.current;
        if (!container || !robotEl || !isDesktop) {
            setIsReady(false);
            return;
        }
        let scrollTrigger;
        let resizeTimeout;
        let settleFrame = 0;
        let docAnchors = [];
        let smoothScroll;
        const setWalk = (swing) => {
            walkRef.current.swing = swing;
            robotEl.style.setProperty("--walk-swing", swing.toFixed(4));
            robotEl.style.setProperty("--walk-bob", "0");
        };
        const settleWalk = () => {
            cancelAnimationFrame(settleFrame);
            const step = () => {
                const swing = walkRef.current.swing;
                if (Math.abs(swing) < 0.015) {
                    setWalk(0);
                    return;
                }
                setWalk(swing * ROBOT_WALK_SETTLE_FACTOR);
                settleFrame = requestAnimationFrame(step);
            };
            settleFrame = requestAnimationFrame(step);
        };
        const updateWalk = (centerX) => {
            const walk = walkRef.current;
            if (walk.lastX === null) {
                walk.lastX = centerX;
                return;
            }
            const distance = Math.abs(centerX - walk.lastX);
            walk.lastX = centerX;
            if (distance <= ROBOT_WALK_MOVE_THRESHOLD) {
                if (walk.isWalking) {
                    walk.isWalking = false;
                    settleWalk();
                }
                return;
            }
            cancelAnimationFrame(settleFrame);
            walk.isWalking = true;
            walk.phase = (walk.phase + distance / ROBOT_WALK_CYCLE_DISTANCE) % 1;
            const targetSwing = Math.sin(walk.phase * Math.PI * 2);
            setWalk(walk.swing + (targetSwing - walk.swing) * ROBOT_WALK_SWING_SMOOTH);
        };
        const buildAnchors = () => {
            const entries = Array.from(anchorsMapRef.current.values());
            if (entries.length === 0) {
                return [];
            }
            return entries
                .map(({ id, el, pose: anchorPose, color }) => {
                    const rect = el.getBoundingClientRect();
                    return {
                        id,
                        color,
                        pose: anchorPose,
                        centerX: rect.left + window.scrollX + rect.width / 2,
                        centerY: rect.top + window.scrollY + rect.height / 2,
                        width: rect.width,
                        scrollY: 0,
                    };
                })
                .sort((a, b) => a.centerY - b.centerY);
        };
        const applyPosition = (centerX, centerY, width, opacity) => {
            const containerRect = container.getBoundingClientRect();
            const containerLeftDoc = containerRect.left + window.scrollX;
            const containerTopDoc = containerRect.top + window.scrollY;
            const scale = Math.max(width / BASE_WIDTH, 0.001);
            const x = centerX - (BASE_WIDTH * scale) / 2 - containerLeftDoc;
            const y = centerY - (BASE_HEIGHT * scale) / 2 - containerTopDoc;
            gsap.set(robotEl, {
                x,
                y,
                scale,
                opacity,
                transformOrigin: "0 0",
            });
            if (opacity > 0.05) {
                updateWalk(centerX);
                return;
            }
            walkRef.current.lastX = centerX;
            walkRef.current.isWalking = false;
            setWalk(0);
        };
        const recalcAnchorScroll = () => {
            docAnchors.forEach((anchor) => {
                anchor.scrollY = anchor.centerY - window.innerHeight * 0.5;
            });
        };
        const getLeftOffscreenX = (anchor) => {
            return anchor.centerX - getLeftExitOffset();
        };
        const buildLeftMove = ({ fromX, toX, centerY, width, u, fadeIn }) => {
            const eased = easeMove(u);
            return {
                centerX: gsap.utils.interpolate(fromX, toX, eased),
                centerY,
                width,
                opacity: fadeIn ? eased : 1 - eased,
            };
        };
        const buildLeftTransition = (prev, next, scrollY) => {
            const exitX = getLeftOffscreenX(prev);
            const enterX = getLeftOffscreenX(next);
            const gap = Math.max(next.scrollY - prev.scrollY, 1);
            const movePx = Math.min(ROBOT_MOVE_SCROLL_PX, gap * 0.4);
            const exitEnd = prev.scrollY + movePx;
            const enterStart = next.scrollY - movePx;
            if (scrollY <= prev.scrollY) {
                return {
                    centerX: prev.centerX,
                    centerY: prev.centerY,
                    width: prev.width,
                    opacity: 1,
                };
            }
            if (scrollY < exitEnd) {
                const u = gsap.utils.clamp(0, 1, (scrollY - prev.scrollY) / movePx);
                return buildLeftMove({
                    fromX: prev.centerX,
                    toX: exitX,
                    centerY: prev.centerY,
                    width: prev.width,
                    u,
                    fadeIn: false,
                });
            }
            if (scrollY <= enterStart) {
                return {
                    centerX: enterX,
                    centerY: next.centerY,
                    width: next.width,
                    opacity: 0,
                };
            }
            if (scrollY < next.scrollY) {
                const u = gsap.utils.clamp(0, 1, (scrollY - enterStart) / movePx);
                return buildLeftMove({
                    fromX: enterX,
                    toX: next.centerX,
                    centerY: next.centerY,
                    width: next.width,
                    u,
                    fadeIn: true,
                });
            }
            return {
                centerX: next.centerX,
                centerY: next.centerY,
                width: next.width,
                opacity: 1,
            };
        };
        const syncRobotColor = (color) => {
            const nextColor = normalizeRobotColor(color);
            if (robotColorRef.current === nextColor) {
                return;
            }
            robotColorRef.current = nextColor;
            setRobotColor(nextColor);
        };
        const colorOf = (anchor) => readAnchorColor(anchorsMapRef.current, anchor);
        const resolveAnchorColor = (scrollY) => {
            const first = docAnchors[0];
            const last = docAnchors[docAnchors.length - 1];
            if (scrollY <= first.scrollY) {
                return colorOf(first);
            }
            if (scrollY >= last.scrollY) {
                return colorOf(last);
            }
            for (let i = 0; i < docAnchors.length - 1; i += 1) {
                const prev = docAnchors[i];
                const next = docAnchors[i + 1];
                if (scrollY < prev.scrollY || scrollY > next.scrollY) {
                    continue;
                }
                const mid = (prev.scrollY + next.scrollY) / 2;
                return scrollY < mid ? colorOf(prev) : colorOf(next);
            }
            return colorOf(last);
        };
        const applyScroll = (scrollY) => {
            if (docAnchors.length === 0) {
                return;
            }
            syncRobotColor(resolveAnchorColor(scrollY));
            const first = docAnchors[0];
            const last = docAnchors[docAnchors.length - 1];
            if (scrollY <= first.scrollY) {
                applyPosition(first.centerX, first.centerY, first.width, 1);
                return;
            }
            if (scrollY >= last.scrollY) {
                applyPosition(last.centerX, last.centerY, last.width, 1);
                return;
            }
            for (let i = 0; i < docAnchors.length - 1; i += 1) {
                const prev = docAnchors[i];
                const next = docAnchors[i + 1];
                if (scrollY < prev.scrollY || scrollY > next.scrollY) {
                    continue;
                }
                const pose = buildLeftTransition(prev, next, scrollY);
                applyPosition(pose.centerX, pose.centerY, pose.width, pose.opacity);
                return;
            }
        };
        const setup = () => {
            docAnchors = buildAnchors();
            if (docAnchors.length === 0) {
                return;
            }
            walkRef.current.lastX = null;
            walkRef.current.swing = 0;
            walkRef.current.isWalking = false;
            setWalk(0);
            scrollTrigger?.kill();
            smoothScroll?.destroy();
            smoothScroll = createSmoothScroll(applyScroll);
            scrollTrigger = ScrollTrigger.create({
                trigger: container,
                start: "top top",
                end: "bottom bottom",
                onUpdate: () => smoothScroll.setTarget(window.scrollY || window.pageYOffset || 0),
                onRefresh: () => {
                    recalcAnchorScroll();
                    smoothScroll.jumpTo(window.scrollY || window.pageYOffset || 0);
                },
            });
            recalcAnchorScroll();
            smoothScroll.jumpTo(window.scrollY || window.pageYOffset || 0);
            setIsReady(true);
        };
        const raf = requestAnimationFrame(setup);
        let lastHeight = container.offsetHeight;
        let refreshRaf = 0;
        const scheduleRefresh = () => {
            const nextHeight = container.offsetHeight;
            if (nextHeight === lastHeight) {
                return;
            }
            lastHeight = nextHeight;
            cancelAnimationFrame(refreshRaf);
            refreshRaf = requestAnimationFrame(() => {
                setup();
                ScrollTrigger.refresh();
            });
        };
        const observer = typeof ResizeObserver !== "undefined"
            ? new ResizeObserver(scheduleRefresh)
            : null;
        observer?.observe(container);
        const handleResize = () => {
            window.clearTimeout(resizeTimeout);
            resizeTimeout = window.setTimeout(() => {
                lastHeight = container.offsetHeight;
                setup();
                ScrollTrigger.refresh();
            }, 200);
        };
        window.addEventListener("resize", handleResize);
        window.addEventListener("load", setup);
        return () => {
            cancelAnimationFrame(raf);
            cancelAnimationFrame(refreshRaf);
            cancelAnimationFrame(settleFrame);
            observer?.disconnect();
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("load", setup);
            window.clearTimeout(resizeTimeout);
            scrollTrigger?.kill();
            smoothScroll?.destroy();
        };
    }, [isDesktop, isFixedMode]);

    useEffect(() => {
        if (!isFixedMode) {
            return;
        }
        const container = containerRef.current;
        const robotEl = robotRef.current;
        if (!container || !robotEl) {
            return;
        }

        let scrollTrigger;
        let smoothScroll;
        let settleFrame = 0;
        let resizeRaf = 0;
        let docAnchors = [];
        let lastActiveIndex = -1;
        let reducedOpacity = 1;
        let fadeTween = null;

        const setWalk = (swing) => {
            walkRef.current.swing = swing;
            robotEl.style.setProperty("--walk-swing", swing.toFixed(4));
            robotEl.style.setProperty("--walk-bob", "0");
        };

        const settleWalk = () => {
            cancelAnimationFrame(settleFrame);
            const step = () => {
                const swing = walkRef.current.swing;
                if (Math.abs(swing) < 0.015) {
                    setWalk(0);
                    return;
                }
                setWalk(swing * ROBOT_WALK_SETTLE_FACTOR);
                settleFrame = requestAnimationFrame(step);
            };
            settleFrame = requestAnimationFrame(step);
        };

        const updateWalk = (centerX) => {
            if (prefersReducedMotion) {
                setWalk(0);
                return;
            }
            const walk = walkRef.current;
            if (walk.lastX === null) {
                walk.lastX = centerX;
                return;
            }
            const distance = Math.abs(centerX - walk.lastX);
            walk.lastX = centerX;
            if (distance <= ROBOT_WALK_MOVE_THRESHOLD) {
                if (walk.isWalking) {
                    walk.isWalking = false;
                    settleWalk();
                }
                return;
            }
            cancelAnimationFrame(settleFrame);
            walk.isWalking = true;
            walk.phase = (walk.phase + distance / ROBOT_WALK_CYCLE_DISTANCE) % 1;
            const targetSwing = Math.sin(walk.phase * Math.PI * 2);
            setWalk(walk.swing + (targetSwing - walk.swing) * ROBOT_WALK_SWING_SMOOTH);
        };

        const buildFixedAnchors = () => {
            const entries = Array.from(anchorsMapRef.current.values());
            if (entries.length === 0) {
                return [];
            }
            const raw = entries
                .map(({ id, el, pose: anchorPose, exitSide, color }) => {
                    const rect = el.getBoundingClientRect();
                    return {
                        id,
                        color,
                        pose: anchorPose,
                        exitSide,
                        centerX: rect.left + window.scrollX + rect.width / 2,
                        centerY: rect.top + window.scrollY + rect.height / 2,
                        width: rect.width,
                        scrollY: 0,
                    };
                })
                .filter((item) => item.width > 0)
                .sort((a, b) => a.centerY - b.centerY);

            const maxScroll = Math.max(
                document.documentElement.scrollHeight - window.innerHeight,
                0
            );
            raw.forEach((anchor, index) => {
                const ideal = anchor.centerY - window.innerHeight * 0.52;
                const clamped = gsap.utils.clamp(0, maxScroll, ideal);
                if (index > 0 && clamped <= raw[index - 1].scrollY) {
                    anchor.scrollY = Math.min(maxScroll, raw[index - 1].scrollY + 1);
                } else {
                    anchor.scrollY = clamped;
                }
            });
            return raw;
        };

        const applyFixedPosition = (centerX, viewportCenterY, width, opacity) => {
            const scale = Math.max(width / BASE_WIDTH, 0.001);
            const x = centerX - (BASE_WIDTH * scale) / 2;
            const y = viewportCenterY - (BASE_HEIGHT * scale) / 2;
            gsap.set(robotEl, {
                x,
                y,
                scale,
                opacity,
                transformOrigin: "0 0",
            });
            if (!prefersReducedMotion && opacity > 0.05) {
                updateWalk(centerX);
                return;
            }
            walkRef.current.lastX = centerX;
            walkRef.current.isWalking = false;
            setWalk(0);
        };

        const syncRobotColor = (color) => {
            const nextColor = normalizeRobotColor(color);
            if (robotColorRef.current === nextColor) {
                return;
            }
            robotColorRef.current = nextColor;
            setRobotColor(nextColor);
        };
        const colorOf = (anchor) => readAnchorColor(anchorsMapRef.current, anchor);
        const resolveFixedColor = (scrollY) => {
            const first = docAnchors[0];
            const last = docAnchors[docAnchors.length - 1];
            if (prefersReducedMotion) {
                let nearest = first;
                let nearestDist = Infinity;
                const viewportCenterDoc = scrollY + window.innerHeight * 0.5;
                docAnchors.forEach((anchor) => {
                    const dist = Math.abs(anchor.centerY - viewportCenterDoc);
                    if (dist < nearestDist) {
                        nearestDist = dist;
                        nearest = anchor;
                    }
                });
                return colorOf(nearest);
            }
            if (docAnchors.length === 1 || scrollY <= first.scrollY) {
                return colorOf(first);
            }
            if (scrollY >= last.scrollY) {
                return colorOf(last);
            }
            for (let i = 0; i < docAnchors.length - 1; i += 1) {
                const prev = docAnchors[i];
                const next = docAnchors[i + 1];
                if (scrollY < prev.scrollY || scrollY > next.scrollY) {
                    continue;
                }
                const span = Math.max(next.scrollY - prev.scrollY, 1);
                const progress = (scrollY - prev.scrollY) / span;
                return progress < 0.5 ? colorOf(prev) : colorOf(next);
            }
            return colorOf(last);
        };
        const applyFixedScroll = (scrollY) => {
            if (docAnchors.length === 0) {
                return;
            }
            syncRobotColor(resolveFixedColor(scrollY));
            if (prefersReducedMotion) {
                let nearestIndex = 0;
                let nearestDist = Infinity;
                const viewportCenterDoc = scrollY + window.innerHeight * 0.5;
                docAnchors.forEach((anchor, idx) => {
                    const dist = Math.abs(anchor.centerY - viewportCenterDoc);
                    if (dist < nearestDist) {
                        nearestDist = dist;
                        nearestIndex = idx;
                    }
                });
                const active = docAnchors[nearestIndex];
                if (lastActiveIndex !== nearestIndex) {
                    lastActiveIndex = nearestIndex;
                    const fadeState = { opacity: 0 };
                    fadeTween?.kill();
                    reducedOpacity = 0;
                    fadeTween = gsap.to(fadeState, {
                        opacity: 1,
                        duration: 0.3,
                        ease: "power1.out",
                        onUpdate: () => {
                            reducedOpacity = fadeState.opacity;
                            const currentY = window.scrollY || window.pageYOffset || 0;
                            applyFixedPosition(
                                active.centerX,
                                active.centerY - currentY,
                                active.width,
                                reducedOpacity
                            );
                        },
                    });
                }
                applyFixedPosition(
                    active.centerX,
                    active.centerY - scrollY,
                    active.width,
                    reducedOpacity
                );
                return;
            }

            const first = docAnchors[0];
            const last = docAnchors[docAnchors.length - 1];

            if (docAnchors.length === 1 || scrollY <= first.scrollY) {
                applyFixedPosition(
                    first.centerX,
                    first.centerY - scrollY,
                    first.width,
                    1
                );
                return;
            }
            if (scrollY >= last.scrollY) {
                applyFixedPosition(
                    last.centerX,
                    last.centerY - scrollY,
                    last.width,
                    1
                );
                return;
            }

            for (let i = 0; i < docAnchors.length - 1; i += 1) {
                const prev = docAnchors[i];
                const next = docAnchors[i + 1];
                if (scrollY < prev.scrollY || scrollY > next.scrollY) {
                    continue;
                }
                const span = Math.max(next.scrollY - prev.scrollY, 1);
                const t = gsap.utils.clamp(0, 1, (scrollY - prev.scrollY) / span);
                const exitSide = prev.exitSide || (i % 2 === 0 ? "right" : "left");
                const enterSide = exitSide === "right" ? "left" : "right";

                if (t < 0.45) {
                    const u = easeMove(t / 0.45);
                    const exitX = getOffscreenCenterX(exitSide, prev.width);
                    const centerX = gsap.utils.interpolate(prev.centerX, exitX, u);
                    const opacity = t < 0.34 ? 1 : gsap.utils.interpolate(1, 0, (t - 0.34) / 0.11);
                    applyFixedPosition(centerX, prev.centerY - scrollY, prev.width, opacity);
                    return;
                }
                if (t <= 0.55) {
                    const enterX = getOffscreenCenterX(enterSide, next.width);
                    applyFixedPosition(enterX, next.centerY - scrollY, next.width, 0);
                    return;
                }
                const u = easeMove((t - 0.55) / 0.45);
                const enterX = getOffscreenCenterX(enterSide, next.width);
                const centerX = gsap.utils.interpolate(enterX, next.centerX, u);
                const opacity = t < 0.66 ? gsap.utils.interpolate(0, 1, (t - 0.55) / 0.11) : 1;
                applyFixedPosition(centerX, next.centerY - scrollY, next.width, opacity);
                return;
            }
        };

        const setupFixed = () => {
            docAnchors = buildFixedAnchors();
            if (docAnchors.length === 0) {
                setIsReady(false);
                return;
            }
            walkRef.current.lastX = null;
            walkRef.current.swing = 0;
            walkRef.current.isWalking = false;
            setWalk(0);
            scrollTrigger?.kill();
            smoothScroll?.destroy();

            const initialScrollY = window.scrollY || window.pageYOffset || 0;
            if (prefersReducedMotion) {
                scrollTrigger = ScrollTrigger.create({
                    trigger: container,
                    start: "top top",
                    end: "bottom bottom",
                    onUpdate: () => applyFixedScroll(window.scrollY || window.pageYOffset || 0),
                    onRefresh: () => {
                        docAnchors = buildFixedAnchors();
                        applyFixedScroll(window.scrollY || window.pageYOffset || 0);
                    },
                });
                applyFixedScroll(initialScrollY);
            } else {
                smoothScroll = createSmoothScroll(applyFixedScroll);
                scrollTrigger = ScrollTrigger.create({
                    trigger: container,
                    start: "top top",
                    end: "bottom bottom",
                    onUpdate: () => smoothScroll.setTarget(window.scrollY || window.pageYOffset || 0),
                    onRefresh: () => {
                        docAnchors = buildFixedAnchors();
                        smoothScroll.jumpTo(window.scrollY || window.pageYOffset || 0);
                    },
                });
                smoothScroll.jumpTo(initialScrollY);
            }
            setIsReady(true);
        };

        let lastHeight = container.offsetHeight;
        const runSetupAndRefresh = () => {
            setupFixed();
            ScrollTrigger.refresh();
        };
        const scheduleSetup = () => {
            cancelAnimationFrame(resizeRaf);
            resizeRaf = requestAnimationFrame(runSetupAndRefresh);
        };
        const handleContentResize = () => {
            const nextHeight = container.offsetHeight;
            if (nextHeight === lastHeight) {
                return;
            }
            lastHeight = nextHeight;
            scheduleSetup();
        };

        const raf = requestAnimationFrame(setupFixed);
        const observer = typeof ResizeObserver !== "undefined"
            ? new ResizeObserver(handleContentResize)
            : null;
        observer?.observe(container);

        const handleResize = () => {
            lastHeight = container.offsetHeight;
            scheduleSetup();
        };

        window.addEventListener("resize", handleResize);
        window.addEventListener("load", scheduleSetup);

        return () => {
            cancelAnimationFrame(raf);
            cancelAnimationFrame(resizeRaf);
            cancelAnimationFrame(settleFrame);
            fadeTween?.kill();
            observer?.disconnect();
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("load", scheduleSetup);
            scrollTrigger?.kill();
            smoothScroll?.destroy();
        };
    }, [isFixedMode, prefersReducedMotion, anchorsVersion]);

    return (
      <RobotAnchorContext.Provider
        value={{
            registerAnchor,
            unregisterAnchor,
            isDesktop,
            mode: isFixedMode ? "fixed" : "default",
            robotVariant,
        }}
      >
        <div ref={containerRef} className="relative overflow-x-clip">
          {children}
          <div
            ref={robotRef}
            className={
              isFixedMode
                ? `pointer-events-none fixed left-0 top-0 z-30 ${isReady ? "" : "opacity-0"}`
                : `pointer-events-none absolute left-0 top-0 z-30 hidden lg:block ${isReady ? "" : "opacity-0"}`
            }
            style={{ width: BASE_WIDTH, height: BASE_HEIGHT }}
            aria-hidden="true"
          >
            <Robot className="h-full w-full drop-shadow-md" variant={robotVariant} color={robotColor} />
          </div>
        </div>
      </RobotAnchorContext.Provider>
    );
}
