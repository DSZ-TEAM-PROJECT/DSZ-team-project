"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import TLink from "../components/TLink";
import TemporalLoom from "../components/ui/temporal-loom";

const STARTUP_LOADER_KEY = "uniprep-startup-loader-done";

export default function Landing() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const pad = "px-[clamp(16px,3.2vw,40px)]";

  useEffect(() => {
    if (sessionStorage.getItem(STARTUP_LOADER_KEY) === "1") {
      setReady(true);
      return;
    }
    router.replace("/loading?destination=landing");
  }, [router]);

  if (!ready) return null;

  return (
    <main className="relative h-screen min-h-[560px] w-full overflow-hidden bg-[#030308]">
      <div className="absolute inset-0">
        <TemporalLoom className="h-full w-full" />
      </div>
      <div className="pointer-events-none absolute inset-0 z-10 flex flex-col">
        <header className={`py-6 ${pad}`}>
          <span className="logo">UniPrep<i>.</i>ai</span>
        </header>
        <section className={`flex flex-1 flex-col justify-end bg-gradient-to-t from-[#030308]/80 via-transparent to-transparent pb-[clamp(32px,8vh,96px)] ${pad}`}>
          <h1 className="max-w-[16ch] text-[clamp(40px,7vw,96px)] [text-shadow:0_2px_24px_#030308]">
            Study for your college. Get placed.
          </h1>
          <div className="pointer-events-auto mt-8">
            <TLink href="/explore" className="btn">Enter UniPrep →</TLink>
          </div>
        </section>
        <p className={`pb-5 text-right text-xs text-[var(--dim)] ${pad}`}>
          Move your cursor through the threads. Click to send a surge.
        </p>
      </div>
    </main>
  );
}
