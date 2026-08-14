import { useEffect, useState } from "react";
import { TestimonialItem } from "../types";

export function useReviews() {
  const [reviews, setReviews] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const webhookUrl = (import.meta as any).env.VITE_GOOGLE_SHEET_WEBHOOK_URL;
    if (!webhookUrl || !webhookUrl.trim()) {
      setLoading(false);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(webhookUrl, { method: "GET" });
        if (!res.ok) return;
        const data: unknown = await res.json();
        const items = Array.isArray(data) ? data : (Array.isArray((data as any)?.reviews) ? (data as any).reviews : []);
        const parsed: TestimonialItem[] = items
          .filter((r: any) => r && r.name && r.text)
          .map((r: any, i: number): TestimonialItem => ({
            id: i + 1,
            name: r.name,
            role: r.role || "",
            businessName: r.businessName || "",
            rating: Math.min(5, Math.max(1, Number(r.rating) || 5)),
            text: r.text,
          }));
        if (parsed.length > 0 && !cancelled) setReviews(parsed);
      } catch (err) { console.warn("Failed to fetch reviews:", err); }
      finally { if (!cancelled) setLoading(false); }
    })();
    return () => { cancelled = true; };
  }, []);

  return { reviews, loading };
}