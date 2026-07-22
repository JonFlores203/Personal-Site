// Reusable VGUI-style panel.
// Usage:
//   <Window title="USER PROFILE">...</Window>
//   <Window headless>...</Window>
export default function Window({ title, children, headless = false, className = "", id }) {
  const cls = `window${headless ? " headless" : ""}${className ? " " + className : ""}`;
  return (
    <section id={id} className={cls} data-title={title || ""}>
      {children}
    </section>
  );
}
