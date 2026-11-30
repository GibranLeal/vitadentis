"use client";

import { Suspense, useEffect, useRef } from "react";
import { useSearchParams } from "next/navigation";
import { embedSrc } from "@/lib/biomex";

type Props = {
  clinic?: string;
  service?: string;
  office?: string;
  bare?: boolean;
};

function AgendaFrame({ clinic = "vitadentis", service, office }: Props) {
  const search = useSearchParams();
  const frameRef = useRef<HTMLIFrameElement>(null);
  const src = embedSrc(clinic, {
    service: service || search.get("servicio") || undefined,
    office: office || search.get("consultorio") || undefined,
  });

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      const frame = frameRef.current;
      if (!frame || event.source !== frame.contentWindow) return;
      const data = event.data as { type?: string; height?: number } | null;
      if (!data || data.type !== "biomex:resize") return;
      const height = Number(data.height);
      if (!Number.isFinite(height) || height < 320 || height > 5000) return;
      frame.style.height = `${Math.ceil(height)}px`;
      frame.style.minHeight = "0px";
    };
    const ping = () => {
      frameRef.current?.contentWindow?.postMessage({ type: "biomex:measure" }, "*");
    };
    window.addEventListener("message", onMessage);
    const frame = frameRef.current;
    frame?.addEventListener("load", ping);
    const observer = new ResizeObserver(ping);
    if (frame) observer.observe(frame);
    return () => {
      window.removeEventListener("message", onMessage);
      frame?.removeEventListener("load", ping);
      observer.disconnect();
    };
  }, []);

  return (
    <iframe
      ref={frameRef}
      src={src}
      title="Agenda tu cita con Vita Dentis"
      className="block min-h-[640px] w-full border-0 bg-white"
    />
  );
}

export function BiomexShortcode({ bare = false, ...props }: Props) {
  return (
    <div className={bare ? "bg-white" : "overflow-hidden rounded-[28px] bg-white shadow-[0_24px_70px_rgba(18,32,61,0.12)]"}>
      <Suspense
        fallback={<p className="min-h-[640px] p-8 text-ink">Cargando la agenda…</p>}
      >
        <AgendaFrame {...props} />
      </Suspense>
    </div>
  );
}
