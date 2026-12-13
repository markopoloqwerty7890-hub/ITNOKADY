"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "../../animations/gsap";
import { useRobotAnchor } from "./RobotAnchorProvider";
import Robot from "./Robot";
import {
    createSmoothScroll,
    getLeftExitOffset,
    ROBOT_MOVE_SCROLL_PX,
} from "./robot-motion";

const easeMove = gsap.parseEase("sine.inOut");

export default function RobotAnchor({
    id,
    pose,
    className = "",
    mode = "fly",
    exitSide,
    enterSide = "left",
    color = "default",
}) {
    const markerRef = useRef(null);
    const localRef = useRef(null);
    const {
        registerAnchor,
        unregisterAnchor,
        isDesktop,
        mode: providerMode,
        robotVariant,
    } = useRobotAnchor();
    const isFixedProvider = providerMode === "fixed";

    useEffect(() => {
        if ((!isDesktop && !isFixedProvider) || mode !== "fly") {
            return;
        }
        const el = markerRef.current;
        if (!el) {
            return;
        }
        registerAnchor(id, el, pose, { exitSide, color });
        return () => unregisterAnchor(id);
    }, [id, pose, mode, exitSide, color, isDesktop, isFixedProvider, registerAnchor, unregisterAnchor]);
    useEffect(() => {
        if (!isDesktop || mode !== "local") {
            return;
        }
        const robotEl = localRef.current;
        if (!robotEl) {
            return;
        }
        const section = robotEl.closest("section") || robotEl;
        const exitDirection = enterSide === "right" ? 1 : -1;
        const exitX = exitDirection * getLeftExitOffset();
        const applyLocalProgress = (scrollY) => {
            const rect = section.getBoundingClientRect();
            const sectionTop = rect.top + window.scrollY;
            const sectionHeight = section.offsetHeight;
            const sectionBottom = sectionTop + sectionHeight;
            const vh = window.innerHeight;
            const docHeight = document.documentElement.scrollHeight;
            const maxScroll = Math.max(docHeight - vh, 0);
            const isBottomSection = sectionBottom >= docHeight - vh * 0.7;

            let enterStart = sectionTop - vh * 0.85;
            if (isBottomSection && maxScroll > 0) {
                enterStart = Math.min(enterStart, maxScroll - 160);
            }
            const idealEnterDuration = Math.min(
                ROBOT_MOVE_SCROLL_PX,
                Math.max(180, Math.min(sectionHeight * 0.65, vh * 0.45))
            );
            let enterEnd = enterStart + idealEnterDuration;
            if (isBottomSection && maxScroll > enterStart) {
                enterEnd = Math.min(
                    enterEnd,
                    enterStart + Math.max(80, (maxScroll - enterStart) * 0.85)
                );
            }

            const exitStart = isBottomSection
                ? Infinity
                : Math.max(enterEnd + 60, sectionBottom - vh * 0.45);
            const exitEnd = isBottomSection
                ? Infinity
                : Math.max(exitStart + 120, sectionBottom);

            if (scrollY <= enterStart) {
                gsap.set(robotEl, { x: exitX, opacity: 0 });
                return;
            }
            if (scrollY < enterEnd) {
                const enterDuration = Math.max(enterEnd - enterStart, 1);
                const u = gsap.utils.clamp(0, 1, (scrollY - enterStart) / enterDuration);
                const eased = easeMove(u);
                gsap.set(robotEl, {
                    x: gsap.utils.interpolate(exitX, 0, eased),
                    opacity: eased,
                });
                return;
            }
            if (scrollY < exitStart) {
                gsap.set(robotEl, { x: 0, opacity: 1 });
                return;
            }
            if (scrollY < exitEnd) {
                const exitDuration = Math.max(exitEnd - exitStart, 1);
                const u = gsap.utils.clamp(0, 1, (scrollY - exitStart) / exitDuration);
                const eased = easeMove(u);
                gsap.set(robotEl, {
                    x: gsap.utils.interpolate(0, exitX, eased),
                    opacity: 1 - eased,
                });
                return;
            }
            gsap.set(robotEl, { x: exitX, opacity: 0 });
        };
        const smoothScroll = createSmoothScroll(applyLocalProgress);
        gsap.set(robotEl, { x: exitX, opacity: 0 });
        const trigger = ScrollTrigger.create({
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            onUpdate: () => smoothScroll.setTarget(window.scrollY || window.pageYOffset || 0),
            onLeave: () => smoothScroll.setTarget(window.scrollY || window.pageYOffset || 0),
            onLeaveBack: () => smoothScroll.setTarget(window.scrollY || window.pageYOffset || 0),
            onRefresh: () => smoothScroll.jumpTo(window.scrollY || window.pageYOffset || 0),
        });
        smoothScroll.jumpTo(window.scrollY || window.pageYOffset || 0);
        return () => {
            trigger.kill();
            smoothScroll.destroy();
        };
    }, [isDesktop, mode, enterSide]);
    if (mode === "local") {
        return (
          <div ref={localRef} className={className}>
            <Robot className="h-full w-full" variant={robotVariant} color={color} />
          </div>
        );
    }
    if (!isDesktop && !isFixedProvider) {
        return <Robot className={className} variant={robotVariant} color={color} />;
    }
    return <div ref={markerRef} className={`invisible ${className}`} aria-hidden="true" />;
}
