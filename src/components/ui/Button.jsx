function Button({ children, variant = "primary" }) {
  const base =
    "rounded-xl px-6 py-3 font-semibold transition-all duration-300";

  const variants = {
    primary:
      "bg-yellow-400 text-black hover:bg-yellow-300 hover:scale-105",

    secondary:
      "border border-white/30 bg-white/10 text-white hover:bg-white/20",
  };

  return (
    <button className={`${base} ${variants[variant]}`}>
      {children}
    </button>
  );
}

export default Button;