import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { PageBones } from "@/services/app/_components";
import Rooms from "@/services/app/page/rooms";

export const metadata = buildMetadata({ title: "객실", description: "숙박일과 인원에 맞는 객실의 층수, 창 방향, 숙박 총액을 비교할 수 있습니다.", path: "/rooms" });

export default function Page() {
  return (
    <Suspense fallback={<PageBones />}>
      <Rooms />
    </Suspense>
  );
}
