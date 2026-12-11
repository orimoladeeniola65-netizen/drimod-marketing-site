import Image from "next/image";
import s from "./Wordmark.module.css";

/** Cropped display of the supplied Drimod logo artwork. */
export default function Wordmark({
  tone = "dark",
  size = "regular",
}: {
  tone?: "dark" | "light";
  size?: "regular" | "compact";
}) {
  const src = tone === "light" ? "/drimod.png" : "/drimod-transparent.png";
  return (
    <span className={`${s.mark} ${tone === "light" ? s.light : ""} ${size === "compact" ? s.compact : ""}`}>
      <Image
        src={src}
        alt="Drimod"
        width={5720}
        height={1907}
        sizes="245px"
        className={s.artwork}
      />
    </span>
  );
}
