"use client";

import { RobotAnchorProvider } from "@/components/Robot/RobotAnchorProvider";

export default function CoursesLayout({ children }) {
  return <RobotAnchorProvider mode="fixed">{children}</RobotAnchorProvider>;
}
