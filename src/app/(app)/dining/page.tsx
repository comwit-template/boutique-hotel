import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Dining from "@/services/app/page/dining";

export const metadata = buildMetadata({ title: "식당과 바", description: "아침을 여는 식당과 저녁에 여는 작은 바. 여는 시간과 내는 것을 모았어요.", path: "/dining" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Dining />
    </Suspense>
  );
}
