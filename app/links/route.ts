// Standalone "link in bio" page served at /links.
// It is a Route Handler (not a page.tsx) so it renders without the site's
// Nav and Footer from the root layout, and it is deliberately not in the menu.
export const dynamic = "force-static";

const html = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>The Builders Circle Ghana | Connect</title>
<meta name="description" content="Connect with The Builders Circle Ghana: website, community, social channels and BCC Ghana 2026.">
<style>
  :root { --navy:#0C1D49; --blue:#0140C1; --ink:#14151E; --muted:#5A6785; --bg:#EEF4FB; --card:#fff; --green:#2FB34A; }
  * { box-sizing:border-box; margin:0; padding:0; }
  body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif; background:linear-gradient(180deg,#0C1D49 0,#0140C1 260px,var(--bg) 260px); color:var(--ink); min-height:100vh; }
  .wrap { max-width:480px; margin:0 auto; padding:36px 20px 40px; }
  header { text-align:center; color:#fff; margin-bottom:26px; }
  .mark { width:64px; height:64px; border-radius:50%; background:#fff; display:grid; place-items:center; margin:0 auto 14px; box-shadow:0 6px 20px rgba(0,0,0,.2); }
  .mark svg { width:40px; height:40px; }
  a.mark { text-decoration:none; transition:transform .15s, box-shadow .15s; }
  a.mark:hover { transform:scale(1.06); box-shadow:0 8px 26px rgba(0,0,0,.3); }
  a.mark:focus-visible { outline:3px solid #FFF174; outline-offset:3px; }
  h1 { font-size:24px; font-weight:800; letter-spacing:-.01em; }
  header p { font-size:14px; opacity:.85; margin-top:6px; line-height:1.45; }
  h2 { font-size:12px; font-weight:700; letter-spacing:.12em; text-transform:uppercase; color:var(--muted); margin:24px 4px 10px; }
  a.link { display:flex; align-items:center; gap:14px; background:var(--card); border-radius:14px; padding:14px 16px; margin-bottom:10px; text-decoration:none; color:var(--ink); box-shadow:0 2px 10px rgba(12,29,73,.08); transition:transform .12s, box-shadow .12s; }
  a.link:active, a.link:hover { transform:translateY(-1px); box-shadow:0 6px 18px rgba(12,29,73,.14); }
  .ic { flex:0 0 40px; height:40px; border-radius:10px; display:grid; place-items:center; color:#fff; }
  .ic svg { width:20px; height:20px; fill:currentColor; }
  .t { flex:1; min-width:0; }
  .t b { display:block; font-size:15px; }
  .t span { display:block; font-size:12.5px; color:var(--muted); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
  .go { color:#B8C4D9; font-size:20px; }
  a.featured { background:var(--navy); color:#fff; }
  a.featured .t span { color:#CFE0F5; }
  a.featured .go { color:#FFF174; }
  footer { text-align:center; font-size:12px; color:var(--muted); margin-top:28px; line-height:1.6; }
</style>
</head>
<body>
<div class="wrap">
  <header>
    <a class="mark" href="/" aria-label="The Builders Circle Ghana home page" title="Go to the home page">
      <svg viewBox="0 0 40 40" aria-hidden="true"><g fill="#2FB34A"><circle cx="20" cy="20" r="6"/><circle cx="20" cy="6" r="4"/><circle cx="20" cy="34" r="4"/><circle cx="6" cy="20" r="4"/><circle cx="34" cy="20" r="4"/><circle cx="10" cy="10" r="3.5"/><circle cx="30" cy="10" r="3.5"/><circle cx="10" cy="30" r="3.5"/><circle cx="30" cy="30" r="3.5"/></g></svg>
    </a>
    <h1>The Builders Circle Ghana</h1>
    <p>Connecting communities, protocols, institutions and talent around responsible emerging technology adoption.</p>
  </header>

  <h2>Join the community</h2>
  <a class="link featured" href="https://chat.whatsapp.com/Jd9W4t16aYUH3UAONN0Ivm" target="_blank" rel="noopener">
    <span class="ic" style="background:#25D366"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm5.5 14.2c-.2.7-1.3 1.3-1.9 1.3-.5.1-1.1.1-1.8-.1a16 16 0 0 1-6.9-5.2c-.5-.7-1.3-1.9-1.3-3.2s.7-1.9 1-2.2c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.6-.4.4c-.1.2-.3.3-.1.6s.7 1.2 1.5 1.9c1 .9 1.9 1.2 2.1 1.3s.4.1.6-.1l.9-1c.2-.3.4-.2.6-.1l1.9.9c.3.1.4.2.5.3.1.2.1.7-.1 1.4z"/></svg></span>
    <span class="t"><b>Join the Circle on WhatsApp</b><span>Our community channel</span></span><span class="go">›</span>
  </a>

  <h2>The Builders Circle Ghana</h2>
  <a class="link" href="https://www.tbcghana.org/" target="_blank" rel="noopener">
    <span class="ic" style="background:#2FB34A"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-3a15.7 15.7 0 0 0-1.4-3.6A8 8 0 0 1 18.9 8zM12 4a14 14 0 0 1 1.9 4h-3.8A14 14 0 0 1 12 4zM4.3 14a8.2 8.2 0 0 1 0-4h3.4a16.5 16.5 0 0 0 0 4zm.8 2h3a15.7 15.7 0 0 0 1.4 3.6A8 8 0 0 1 5.1 16zm3-8h-3a8 8 0 0 1 4.4-3.6A15.7 15.7 0 0 0 8.1 8zM12 20a14 14 0 0 1-1.9-4h3.8A14 14 0 0 1 12 20zm2.3-6H9.7a14.7 14.7 0 0 1 0-4h4.6a14.7 14.7 0 0 1 0 4zm.2 5.6a15.7 15.7 0 0 0 1.4-3.6h3a8 8 0 0 1-4.4 3.6zm1.8-5.6a16.5 16.5 0 0 0 0-4h3.4a8.2 8.2 0 0 1 0 4z"/></svg></span>
    <span class="t"><b>Website</b><span>tbcghana.org</span></span><span class="go">›</span>
  </a>
  <a class="link" href="https://x.com/Builders_Circle" target="_blank" rel="noopener">
    <span class="ic" style="background:#000"><svg viewBox="0 0 24 24"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg></span>
    <span class="t"><b>X (Twitter)</b><span>@Builders_Circle</span></span><span class="go">›</span>
  </a>
  <a class="link" href="https://www.linkedin.com/company/the-builders-circle-ghana/" target="_blank" rel="noopener">
    <span class="ic" style="background:#0A66C2"><svg viewBox="0 0 24 24"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6.1V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z"/></svg></span>
    <span class="t"><b>LinkedIn</b><span>The Builders Circle Ghana</span></span><span class="go">›</span>
  </a>
  <a class="link" href="https://www.tbcghana.org/getinvolved" target="_blank" rel="noopener">
    <span class="ic" style="background:#0140C1"><svg viewBox="0 0 24 24"><path d="M12 2a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 12c5.3 0 8 2.7 8 5v3H4v-3c0-2.3 2.7-5 8-5z"/></svg></span>
    <span class="t"><b>Get involved</b><span>Volunteer, partner or build with us</span></span><span class="go">›</span>
  </a>
  <a class="link" href="mailto:contact@tbcghana.org">
    <span class="ic" style="background:#5A6785"><svg viewBox="0 0 24 24"><path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.2L4.4 7H19.6zM4 9.2V17h16V9.2l-8 5.5z"/></svg></span>
    <span class="t"><b>Email us</b><span>contact@tbcghana.org</span></span><span class="go">›</span>
  </a>

  <h2>BCC Ghana 2026 · 11 December · Accra</h2>
  <a class="link featured" href="https://bcc.tbcghana.org/register" target="_blank" rel="noopener">
    <span class="ic" style="background:#FF7A23"><svg viewBox="0 0 24 24"><path d="M7 2v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-2V2h-2v2H9V2zM5 9h14v11H5zm2 2v2h2v-2zm4 0v2h2v-2zm4 0v2h2v-2z"/></svg></span>
    <span class="t"><b>Register for BCC Ghana 2026</b><span>Blockchain &amp; Crypto Conference Ghana</span></span><span class="go">›</span>
  </a>
  <a class="link" href="https://bcc.tbcghana.org/" target="_blank" rel="noopener">
    <span class="ic" style="background:#0140C1"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-1 15H9V7h2zm4 0h-2V7h2z"/></svg></span>
    <span class="t"><b>Conference website</b><span>bcc.tbcghana.org</span></span><span class="go">›</span>
  </a>
  <a class="link" href="https://x.com/BCC_Ghana" target="_blank" rel="noopener">
    <span class="ic" style="background:#000"><svg viewBox="0 0 24 24"><path d="M17.8 3h3.1l-6.8 7.7L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z"/></svg></span>
    <span class="t"><b>BCC on X</b><span>@BCC_Ghana</span></span><span class="go">›</span>
  </a>
  <a class="link" href="https://www.instagram.com/bcc_ghana" target="_blank" rel="noopener">
    <span class="ic" style="background:linear-gradient(45deg,#F58529,#DD2A7B,#8134AF)"><svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 3.8c2.7 0 3 0 4 .1 2.7.1 4 1.4 4.1 4.1v8c-.1 2.7-1.4 4-4.1 4.1h-8c-2.7-.1-4-1.4-4.1-4.1V8c.1-2.7 1.4-4 4.1-4.1h4m0-1.8C9.3 2 9 2 7.9 2.1 4.3 2.2 2.2 4.3 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.1 3.6 2.2 5.7 5.8 5.8H16c3.6-.1 5.7-2.2 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1C21.8 4.3 19.7 2.2 16.1 2.1 15 2 14.7 2 12 2z"/></svg></span>
    <span class="t"><b>BCC on Instagram</b><span>@bcc_ghana</span></span><span class="go">›</span>
  </a>

  <footer>The Builders Circle Ghana · Accra<br>Institution first. Event second.</footer>
</div>
</body>
</html>
`;

export function GET() {
  return new Response(html.trimStart(), {
    headers: { "Content-Type": "text/html; charset=utf-8" },
  });
}
