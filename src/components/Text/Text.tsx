import { clsx } from "clsx";
import styles from "./Text.module.css";

type TextProps = {
  children: React.ReactNode;
  textAlign?: "start" | "center" | "end" | "justify";
  marginBottom?: "0" | "10" | "20";
};

export function Text({
  children,
  textAlign = "start",
  marginBottom = "0",
}: TextProps) {
  const textClass = clsx(
    styles.text,
    textAlign !== "start" && styles[textAlign],
    styles[`marginBottom${marginBottom}`],
  );

  return <p className={textClass}>{children}</p>;
}
