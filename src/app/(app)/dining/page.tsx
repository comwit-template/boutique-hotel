import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Dining from "@/services/app/page/dining";

export const metadata = buildMetadata({ title: "식당과 바", description: "1층 조식당과 바의 메뉴 및 운영 시간입니다.", path: "/dining" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Dining />
    </Suspense>
  );
}
