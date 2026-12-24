import Link from "next/link";

import { Button } from "@/lib/components/ui/button";

export default function NotFound() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-poster-red px-8 text-center text-poster-white">
      <h1 className="text-[28px] font-bold">없는 페이지예요</h1>
      <p className="text-[16px]">주소를 다시 확인해 주세요.</p>
      <Button asChild size="lg">
        <Link href="/">포스터로 가기</Link>
      </Button>
    </main>
  );
}
