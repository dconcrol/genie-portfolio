"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import type { ComponentProps, MouseEvent } from "react";
import { scene } from "@/lib/signal";

let pending: ReturnType<typeof setTimeout> | undefined;

/** Navigate with the fly-through transition: the page fades, the ring rushes past the camera, then the route changes. */
export function useStoryNav() {
  const router = useRouter();
  return (href: string) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push(href);
      return;
    }
    clearTimeout(pending);
    scene.warp = 1;
    document.documentElement.dataset.leaving = "";
    pending = setTimeout(() => router.push(href), 560);
  };
}

/** A Next.js link that plays the chapter transition on plain left-clicks. */
export function StoryLink({ href, onClick, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const go = useStoryNav();
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    go(href);
  };
  return <Link href={href} onClick={handle} {...rest} />;
}
