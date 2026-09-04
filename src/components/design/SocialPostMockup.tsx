import Image from "next/image";

type Variant = "photo" | "gradient";
type Layout = "bottom" | "center" | "top";

export function SocialPostMockup({
  format,
  platform,
  title,
  formatLabel,
  image,
  imageAlt,
  eyebrow,
  text,
  cta,
  pill,
  quote,
  quoteAuthor,
  list,
  variant = "photo",
  layout = "bottom",
  className = "",
}: {
  format: "ig-square" | "ig-portrait" | "fb-landscape" | "story";
  platform: "Instagram" | "Facebook";
  title: string;
  formatLabel: string;
  image?: string;
  imageAlt?: string;
  eyebrow?: string;
  text?: string;
  cta?: string;
  pill?: string;
  quote?: string;
  quoteAuthor?: string;
  list?: { label: string; value: string }[];
  variant?: Variant;
  layout?: Layout;
  className?: string;
}) {
  const frameClass =
    format === "ig-square"
      ? "social-frame--ig-square"
      : format === "ig-portrait"
        ? "social-frame--ig-portrait"
        : format === "fb-landscape"
          ? "social-frame--fb-landscape"
          : "social-frame--story";

  const overlayClass =
    layout === "center"
      ? ""
      : layout === "top"
        ? "social-post__overlay--side"
        : "";

  return (
    <article className={`social-card ${className}`}>
      <header>
        <h3>
          {platform} · {title}
        </h3>
        <span className="format">{formatLabel}</span>
      </header>
      <div className={`social-frame ${frameClass}`}>
        <div className="social-post">
          {variant === "photo" && image ? (
            <Image
              src={image}
              alt={imageAlt ?? ""}
              fill
              sizes="(max-width: 640px) 100vw, 420px"
              className="object-cover"
            />
          ) : null}
          <div
            className={`social-post__overlay ${
              variant === "gradient" ? "social-post__overlay--solid" : overlayClass
            }`}
          />
          <div className="social-post__brand">
            <Image
              src="/images/logo.png"
              alt=""
              width={54}
              height={20}
              aria-hidden
            />
            <span>Lavia</span>
          </div>
          <div
            className={`social-post__content ${
              layout === "center"
                ? "social-post__content--center"
                : layout === "top"
                  ? "social-post__content--top"
                  : ""
            }`}
          >
            {eyebrow ? <p className="social-post__eyebrow">{eyebrow}</p> : null}
            {quote ? (
              <>
                <p className="social-post__quote">{quote}</p>
                {quoteAuthor ? (
                  <p className="social-post__footer">{quoteAuthor}</p>
                ) : null}
              </>
            ) : (
              <h4
                className={`social-post__title ${
                  layout === "center" ? "social-post__title--italic" : ""
                } ${layout === "top" ? "social-post__title--wide" : ""}`}
              >
                {title}
              </h4>
            )}
            {text ? <p className="social-post__text">{text}</p> : null}
            {list ? (
              <ul className="social-post__list">
                {list.map((item) => (
                  <li key={item.label}>
                    <strong>{item.label}</strong> {item.value}
                  </li>
                ))}
              </ul>
            ) : null}
            {pill ? <span className="social-post__pill">{pill}</span> : null}
            {cta ? <span className="social-post__cta">{cta}</span> : null}
          </div>
        </div>
      </div>
      <p className="caption-note">
        Ukázka vizuálu pro {platform.toLowerCase()}. Text a fotku lze měnit podle
        aktuální kampaně.
      </p>
    </article>
  );
}
