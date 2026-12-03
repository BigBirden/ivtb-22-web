import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";

type HistoryItemPageProps = {
  params: Promise<{ id: string }>;
};

const mockSummaries: Record<string, { url: string; summary: string }> = {
  "1": {
    url: "https://youtu.be/umamusume-talk",
    summary: "Небольшое резюме видео про веселых аниме девочек-лошадок.",
  },
};

export default async function HistoryItem({ params }: HistoryItemPageProps) {
  const { id } = await params;
  const detail = mockSummaries[id] ?? {
    url: "https://youtu.be/example",
    summary: "Пример сводки для этой записи.",
  };

  return (
    <div className="flex min-h-[calc(100dvh-8rem)] w-full items-center justify-center px-4 py-12">
      <div className="w-full max-w-3xl space-y-6">
        <Button variant="ghost" size="sm" asChild className="gap-2 w-fit">
          <Link href="/history">
            <ArrowLeft className="size-4" aria-hidden />
            Вернуться
          </Link>
        </Button>

        <p className="rounded-lg border border-dashed border-border/60 bg-muted/30 p-4 text-sm text-muted-foreground sm:text-base">
          <span className="font-semibold text-foreground">Обработанный URL:</span>
          <br />
          {detail.url}
        </p>
        <p className="rounded-lg border border-border/60 bg-background p-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
          {detail.summary}
        </p>
      </div>
    </div>
  );
}