#!/bin/sh
# portfolyo.html (artifact kaynağı) -> index.html (GitHub Pages için tam sayfa)
# portfolyo.html'nin başındaki <title> ve description satırları burada <head>'e taşınır.
cd "$(dirname "$0")" || exit 1
URL="https://cankaragoz11.github.io/"
DESC="Cafu's projects as game cartridges in a cartoon treehouse. Pick one and Piko, a little handheld console, plugs it in."
{
  cat <<HEAD
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Cafu's Room</title>
<meta name="description" content="$DESC">
<meta name="theme-color" content="#3a2416">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="canonical" href="$URL">
<meta property="og:type" content="website">
<meta property="og:url" content="$URL">
<meta property="og:title" content="Cafu's Room">
<meta property="og:description" content="$DESC">
<meta property="og:image" content="${URL}og.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "url": "$URL",
  "name": "Cafu's Room",
  "description": "$DESC",
  "inLanguage": ["en", "tr"],
  "mainEntity": {
    "@type": "Person",
    "name": "Can Karagöz",
    "alternateName": ["Cafu", "cankaragoz11"],
    "url": "https://cankaragoz.xyz/",
    "image": "${URL}og.jpg",
    "sameAs": ["https://github.com/cankaragoz11", "https://dorahacks.io/builder/cafu1107"],
    "knowsAbout": ["TypeScript", "React", "JavaScript", "Rust", "C#", "C++", "Arduino"]
  }
}
</script>
</head>
<body>
HEAD
  sed -e '/^<title>/d' -e '/^<meta name="description"/d' portfolyo.html
  printf '\n</body>\n</html>\n'
} > index.html

# Arama motorları için: oda ve buradaki projelerin siteleri (PROJECTS listesindeki "site" adresleri)
{
  echo '<?xml version="1.0" encoding="UTF-8"?>'
  echo '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
  echo "  <url><loc>$URL</loc></url>"
  sed -n "s#^ *site: '\($URL[^']*\)'.*#  <url><loc>\1</loc></url>#p" portfolyo.html
  echo '</urlset>'
} > sitemap.xml
printf 'User-agent: *\nAllow: /\n\nSitemap: %ssitemap.xml\n' "$URL" > robots.txt
echo "index.html, sitemap.xml ve robots.txt yazildi"
