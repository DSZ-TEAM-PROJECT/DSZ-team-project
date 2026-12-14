const P = {
  Learn: "M4 4h12a3 3 0 0 1 3 3v13H7a3 3 0 0 1-3-3z M4 17a3 3 0 0 1 3-3h12",
  Ask: "M4 5h16v11H10l-4 4v-4H4z",
  Test: "M5 4h14v16H5z M9 9l2 2 4-4 M9 15h6",
  Improve: "M4 20V4 M4 20h16 M8 15l4-4 3 3 5-6",
  Prepare: "M4 8h16v11H4z M9 8V5h6v3 M4 13h16",
  Discover: "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M15.5 8.5l-2 5-5 2 2-5z",
};
export default function Icon({ name }) {
  return (
    <svg className="icon" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#9dbb87" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {P[name].split(" M").map((d, i) => <path key={i} d={(i ? "M" : "") + d} />)}
    </svg>
  );
}
