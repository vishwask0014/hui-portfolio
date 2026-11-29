import classNames from "classnames";

const PrimaryBtn = ({ label, size = "md", onclick }) => {
  let sizeClass = "mediumBtn";

  switch (size) {
    case "sm":
      sizeClass = "smallBtn";
      break;
    case "md":
      sizeClass = "mediumBtn";
      break;
    case "lg":
      sizeClass = "largeBtn";
      break;
    default:
      sizeClass = "mediumBtn";
  }

  return (
    <button className={classNames("primaryBtn", sizeClass)}>
      {/* <div className="btnBgBubble" /> */}
      <span className="text">{label}</span>
    </button>
  );
};

export default PrimaryBtn;
