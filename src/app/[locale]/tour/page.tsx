import { Suspense } from "react";
import { TourView } from "@/views/Tour";
import { pageMeta } from "@/lib/meta";

export const generateMetadata = pageMeta("Executive tour", "الجولة التنفيذية");

export default function Page() {
  return (
    <Suspense>
      <TourView />
    </Suspense>
  );
}
