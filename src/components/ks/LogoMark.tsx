import Image from "next/image";
import { SITE_CONFIG } from "@/lib/constants";

/** The KS roundel. `onDark` inverts the black artwork for ink bands; elsewhere it inverts with the dark theme. */
export default function LogoMark({ size = 40, onDark = false }: { size?: number; onDark?: boolean }) {
  return (
    <Image
      src={SITE_CONFIG.logoUrl}
      alt=""
      width={size}
      height={size}
      className={onDark ? "brightness-0 invert" : "dark:brightness-0 dark:invert"}
      style={{ width: size, height: size }}
    />
  );
}
