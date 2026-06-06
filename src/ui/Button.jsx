import { Link } from "react-router-dom";

function Button({ children, disabled, to, type }) {
  const base =
    "bg-yellow-400 text-sm uppercase font-semibold text-stone-800 tracking-wide rounded-full inline-block hover:bg-yellow-300 transition-colors duration-300  focus:outline-none focus:ring-2 focus:ring-yellow-300 focus:ring-offset-2 active:bg-yellow-500 disabled:cursor-not-allowed";

  const styles = {
    primary: base + " px-4 py-3 md:px-6 md:py-4",
    small: base + " px-3 py-1 text-sm md:px-4 md:py-2",
    secondary:
      "border-stone-300 text-xs border-2 uppercase font-semibold text-stone-400 tracking-wide rounded-full inline-block  transition-colors duration-300 focus:bg-stone-300 focus:outline-none focus:ring focus:ring-offset-2 focus:ring-stone-200 px-4 py-2.5 md:px-6  md:py-3.5 hover:bg-stone-300 hover:text-stone-700 focus:text-stone-700",
  };

  if (to)
    return (
      <Link className={styles[type]} to={to}>
        {children}
      </Link>
    );
  return (
    <button className={styles[type]} disabled={disabled}>
      {children}
    </button>
  );
}

export default Button;
