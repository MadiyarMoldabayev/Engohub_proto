"use client";

import Skeleton, { SkeletonProps } from "react-loading-skeleton";
import { useAppSelector } from "@/lib/redux/hooks";
import { RootState } from "@/lib/redux/store";
import "react-loading-skeleton/dist/skeleton.css";

export default function AppSkeleton(props: SkeletonProps) {
  const { theme } = useAppSelector((state: RootState) => state.accessibility);

  const isDark = theme === "dark";

  const baseColor = isDark ? "#1f2937" : "#f3f4f6";
  const highlightColor = isDark ? "#374151" : "#e5e7eb";

  return (
    <Skeleton baseColor={baseColor} highlightColor={highlightColor} borderRadius={8} {...props} />
  );
}
