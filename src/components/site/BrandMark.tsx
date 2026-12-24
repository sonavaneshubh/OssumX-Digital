export function BrandMark({ priority = false }: { priority?: boolean }) {
  return (
    <picture>
      <source media="(max-width: 560px)" srcSet="/logo-mobile.webp" type="image/webp" />
      <source media="(max-width: 560px)" srcSet="/logo-mobile.png" type="image/png" />
      <source srcSet="/logo.webp" type="image/webp" />
      <img
        className="brand-mark"
        src="/logo.png"
        alt=""
        width="160"
        height="52"
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
      />
    </picture>
  );
}
