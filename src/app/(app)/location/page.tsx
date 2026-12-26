import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Location from "@/services/app/page/location";

export const metadata = buildMetadata({ title: "오시는 길", description: "지하철 출구, 공영 주차장 위치와 야간 입실 안내입니다.", path: "/location" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Location />
    </Suspense>
  );
}
