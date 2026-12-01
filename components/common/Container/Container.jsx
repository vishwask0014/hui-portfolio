import classNames from "classnames";
import css from "./Container.module.css";

export default function Container({ children, className, padded = true }) {
  return (
    <div className={classNames(css.container, padded && css.padded, className)}>{children}</div>
  );
}
