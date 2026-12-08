import styles from "./GridItem.module.css";

type GridItemProps = {
  children: React.ReactNode;
};

export function GridItem({ children }: GridItemProps) {
  return <li className={styles.item}>{children}</li>;
}
