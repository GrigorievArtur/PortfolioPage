import icons from "../../assets/icons.svg";

export default function Icon({ name, className }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <use href={icons + "#" + name} />
    </svg>
  );
}
