export async function onRequest(context) {
  const country = context.request.cf?.country;

  if (country === "MA") {
    return new Response(
      `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>403 — Access Restricted</title>
  <style>
    body {
      font-family: system-ui, -apple-system, sans-serif;
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 100vh;
      margin: 0;
      background: #1c1917;
      color: #f5f5f4;
      text-align: center;
      padding: 20px;
    }
    .box { max-width: 440px; }
    h1 { font-size: 1.5rem; margin-bottom: 0.75rem; color: #d97706; }
    p { font-size: 0.95rem; line-height: 1.6; color: #d6d3d1; }
  </style>
</head>
<body>
  <div class="box">
    <h1>403 — Access Unavailable</h1>
    <p>This website is currently unavailable in your region.</p>
  </div>
</body>
</html>`,
      {
        status: 403,
        headers: {
          "Content-Type": "text/html; charset=UTF-8",
          "Cache-Control": "no-store",
        },
      }
    );
  }

  return context.next();
}
