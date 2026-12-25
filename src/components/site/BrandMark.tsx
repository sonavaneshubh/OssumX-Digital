export function BrandMark({ priority = false }: { priority?: boolean }) {
  return (
    <picture>
      <source srcSet="/logo-mobile.webp" type="image/webp" />
      <img
        className="brand-mark"
        src="/logo-mobile.png"
        alt=""
        width="1650"
        height="460"
        decoding="async"
        fetchPriority={priority ? "high" : "auto"}
      />
    </picture>
  );
}
