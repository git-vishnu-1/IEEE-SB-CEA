const TARGET_LOGOS = /(\/|^)(?:IEEE\s+Black|CS|IAS|IES|PES)(?:\.png)$/i;

function darkLogoSource(source) {
  if (!TARGET_LOGOS.test(source)) return null;
  if (/IEEE\s+Black\.png$/i.test(source)) return source.replace(/IEEE\s+Black\.png$/i, 'IEEE-dark.png');
  return source.replace(/(\.[^.\/]+)$/i, '-dark$1');
}

export default function ThemedLogo({ source, alt = '', className = '' }) {
  const darkSource = darkLogoSource(source);
  if (!darkSource) {
    return <img src={source} alt={alt} className={className} />;
  }

  return (
    <span className={`themed-logo ${className}`}>
      <img src={source} alt={alt} className="themed-logo-light" />
      <img src={darkSource} alt={alt} className="themed-logo-dark" />
    </span>
  );
}
