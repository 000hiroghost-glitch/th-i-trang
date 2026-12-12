import Script from "next/script";

export default function StorefrontAssets({ scripts }: { scripts: string[] }) {
  return (
    <>
      <link rel="preconnect" href="https://images.unsplash.com" />
      <link rel="stylesheet" href="/style.css" precedence="kcj-storefront" />
      {scripts.map(src => (
        <Script key={src} src={src} strategy="afterInteractive" />
      ))}
    </>
  );
}
