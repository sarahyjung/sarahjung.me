/**
 * Tiny page that forwards old URLs to their new home, so links to the
 * former /design/… and /arts/… pages keep working.
 */
export function redirectPage(from, to) {
  return {
    path: from,
    html: `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>Moved</title>
  <meta name="robots" content="noindex">
  <link rel="canonical" href="${to}">
  <meta http-equiv="refresh" content="0; url=${to}">
  <script>location.replace(${JSON.stringify(to)} + location.hash)</script>
</head>
<body style="background:#000;color:#fff;font-family:monospace">This page moved to <a style="color:#fff" href="${to}">${to}</a>.</body>
</html>
`,
  };
}
