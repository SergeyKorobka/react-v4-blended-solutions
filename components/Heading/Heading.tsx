import styles from "./Heading.module.css";

type HeadingProps = {
  title: string;
  top?: boolean;
  bottom?: boolean;
  error?: boolean;
  info?: boolean;
};

export function Heading({ title, top, bottom, error, info }: HeadingProps) {
  let className = styles.title;

  if (top) className += ` ${styles.top}`;
  if (bottom) className += ` ${styles.bottom}`;
  if (error) className += ` ${styles.error}`;
  if (info) className += ` ${styles.info}`;

  return (
    <h2 className={className} role={error ? "alert" : undefined}>
      {title}
    </h2>
  );
}
