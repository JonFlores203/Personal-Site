// Square VGUI-style icon slot. Drop in a Lucide icon, or leave empty
// for a placeholder glyph (the first character of `placeholder`).
//
// Usage:
//   <IconChip icon={Camera} />
//   <IconChip placeholder="P" title="Project" />
//   <IconChip icon={Folder} size="lg" />
export default function IconChip({
  icon: Icon,
  image,
  placeholder = "?",
  size,
  title,
  className = "",
}) {
  const cls = `icon-chip${size ? " " + size : ""}${className ? " " + className : ""}`;

  const px = size === "lg" ? 28 : size === "sm" ? 12 : 20;

  return (
    <span className={cls} role="img" aria-label={title || "icon"}>
      {image ? (
        <img
          src={image}
          alt={title}
          className="icon-chip-image"
        />
      ) : Icon ? (
        <Icon size={px} strokeWidth={2} />
      ) : (
        <span className="placeholder">
          {String(placeholder).charAt(0).toUpperCase()}
        </span>
      )}
    </span>
  );
}