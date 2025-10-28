"use client";

import Skeleton, { SkeletonProps } from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function AppSkeleton(props: SkeletonProps) {
  return <Skeleton baseColor="#f3f4f6" highlightColor="#e5e7eb" borderRadius={8} {...props} />;
}
