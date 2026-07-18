/**
 * The Sitecore Hackathon lockup. Renders the packaged wordmark image by default.
 * Pass `src` to point at your copied asset path, or `mark` to show only the
 * red "team at the clock" glyph.
 */
export function Logo({
  variant = "wordmark",
  src,
  height = 40,
  alt = "Sitecore Hackathon",
  ...rest
}) {
  const defaults = {
    wordmark: "assets/logo-wordmark.png",
    mark: "assets/mark-team-red.png",
    "mark-white": "assets/mark-team-white.png",
  };
  const resolved = src || defaults[variant] || defaults.wordmark;
  return (
    <img
      src={resolved}
      alt={alt}
      style={{
        height: typeof height === "number" ? `${height}px` : height,
        width: "auto",
        display: "block",
        ...rest.style,
      }}
      {...rest}
    />
  );
}
