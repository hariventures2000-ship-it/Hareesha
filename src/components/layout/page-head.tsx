import Link from "next/link";
import type { ReactNode } from "react";
import type { ClothId } from "@/components/mockups/weave";
import type { SceneId } from "@/components/flow/scenes";
import { PauseButton } from "@/components/motion/pause-button";
import { HeadArt } from "./head-art";

/** Every page opens on its own piece of live artwork. `short` is for pages people come to read. */
export function PageHead({ title, lead, back, children, scene, cloth, short }: { title: string; lead?: string; back?: { href: string; label: string }; children?: ReactNode; scene: SceneId; cloth?: ClothId; short?: boolean }) {
  return (
    <header data-head-root className="relative overflow-hidden border-b border-border">
      <HeadArt scene={scene} cloth={cloth} />
      <div className={`wrap relative flex flex-col justify-end pt-36 pb-14 lg:pb-20 ${short ? "min-h-[62svh]" : "min-h-[88svh]"}`}>
        <div data-head-copy>
          {back && <Link href={back.href} className="link mb-7 inline-block text-soft">{back.label}</Link>}
          <h1 key={title} className="t-page max-w-[14ch]">{title}</h1>
          {lead && <p className="t-lead mt-7 max-w-[44ch]">{lead}</p>}
          {children}
        </div>
        <PauseButton className="absolute right-[clamp(1.25rem,4.2vw,4.5rem)] bottom-6 lg:bottom-10" />
      </div>
    </header>
  );
}
