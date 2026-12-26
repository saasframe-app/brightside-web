import { createServer as createHttpServer } from 'node:http';

// Provides the requested homepage without adding a framework to the portal.
function renderHomePage() {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#f6f8f4">
    <title>Brightside Solar</title>
    <style>
      :root { color-scheme: light; font-family: system-ui, sans-serif; color: #18352d; background: #f6f8f4; }
      * { box-sizing: border-box; }
      body { min-height: 100vh; margin: 0; display: flex; flex-direction: column; }
      main { width: min(100% - 3rem, 68rem); margin: auto; padding: 6rem 0; }
      h1 { max-width: 12ch; margin: 0; font-size: clamp(3rem, 8vw, 6.5rem); line-height: .98; letter-spacing: -.065em; }
      main p { max-width: 34rem; margin: 1.5rem 0 0; color: #526960; font-size: clamp(1.1rem, 2vw, 1.35rem); line-height: 1.6; }
      footer { display: flex; justify-content: space-between; gap: 1rem; flex-wrap: wrap; padding: 1.5rem max(1.5rem, calc((100% - 68rem) / 2)); border-top: 1px solid #d8e0da; color: #526960; font-size: .95rem; }
      footer a { color: inherit; text-underline-offset: .2em; }
    </style>
  </head>
  <body>
    <main>
      <h1>Make room for a brighter future.</h1>
      <p>Brightside Solar helps homeowners make the switch to clean energy with a clear path from quote to installation.</p>
    </main>
    <footer>
      <span>Brightside Solar</span>
      <a href="/privacy">Privacy</a>
      <span>© ${new Date().getFullYear()} Brightside Solar</span>
    </footer>
  </body>
</html>`;
}

// Gives the footer's privacy link a destination without making unsupported policy claims.
function renderPrivacyPage() {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Privacy | Brightside Solar</title>
    <style>
      :root { color-scheme: light; font-family: system-ui, sans-serif; color: #18352d; background: #f6f8f4; }
      body { width: min(100% - 3rem, 48rem); margin: 0 auto; padding: 5rem 0; }
      a { color: inherit; text-underline-offset: .2em; }
      p { color: #526960; line-height: 1.6; }
    </style>
  </head>
  <body>
    <main>
      <h1>Privacy</h1>
      <p>For information about Brightside Solar’s privacy practices, please contact us using the details in your customer account.</p>
      <a href="/">Return to homepage</a>
    </main>
  </body>
</html>`;
}

// Makes the homepage and its privacy destination available through the existing start command.
export function createServer() {
  return createHttpServer((request, response) => {
    if (request.method !== 'GET') {
      response.writeHead(405, { Allow: 'GET' });
      response.end();
      return;
    }

    if (request.url === '/') {
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end(renderHomePage());
      return;
    }

    if (request.url === '/privacy') {
      response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      response.end(renderPrivacyPage());
      return;
    }

    response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    response.end('Not found');
  });
}

if (process.argv[1] && new URL(import.meta.url).pathname === process.argv[1]) {
  const server = createServer();
  server.listen(Number(process.env.PORT ?? 3000));
}
