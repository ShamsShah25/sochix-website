import Image from "next/image";
import { photos } from "@/content/photos";

/** A photo that fills its frame. One grade for all of them keeps the set consistent. */
export function Photo({ name, alt, sizes, priority = false, className = "" }: { name: keyof typeof photos; alt: string; sizes: string; priority?: boolean; className?: string }) {
  const { src, focus } = photos[name];
  return <Image src={src} alt={alt} fill sizes={sizes} preload={priority} className={`photo object-cover ${className}`} style={{ objectPosition: focus }} />;
}
