// src/app/summarize/page.tsx
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function Summarize() {
  const [url, setUrl] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Получаем последнюю суммаризацию с бекенда
    fetchLatestSummary();
  }, []);

  const fetchLatestSummary = async () => {
    try {
      setLoading(true);
      
      // Вариант 1: Через существующий API (если есть ID в URL)
      const params = new URLSearchParams(window.location.search);
      const id = params.get("id");
      
      let apiUrl = "http://localhost:8000/api/summaries/latest";
      if (id) {
        apiUrl = `http://localhost:8000/api/summaries/${id}`;
      }
      
      const response = await fetch(apiUrl);
      
      if (!response.ok) {
        throw new Error("Не удалось загрузить суммаризацию");
      }
      
      const data = await response.json();
      setUrl(data.url);
      setSummary(data.summary);
      
    } catch (error) {
      console.error("Ошибка:", error);
      // Показываем заглушку
      setUrl("https://youtu.be/example");
      setSummary("Не удалось загрузить последнюю суммаризацию. Попробуйте запустить новую обработку.");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[calc(100dvh-8rem)] w-full items-center justify-center">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary border-r-transparent"></div>
          <p className="mt-2 text-muted-foreground">Загрузка...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-[calc(100dvh-8rem)] w-full items-center justify-center px-4 py-12">
      <div className="w-full max-w-3xl space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">Результат суммаризации</h1>
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push("/")}
          >
            ← На главную
          </Button>
        </div>

        <div className="rounded-lg border border-dashed border-border/60 bg-muted/30 p-4">
          <span className="font-semibold text-foreground">Обработанный URL:</span>
          <p className="mt-1 text-sm text-muted-foreground break-all">
            {url}
          </p>
        </div>

        <div className="rounded-lg border border-border/60 bg-background p-6">
          <p className="text-base leading-relaxed text-muted-foreground">
            {summary}
          </p>
        </div>
      </div>
    </div>
  );
}