export default function handler(req, res) {
  res.statusCode = 200;
  res.setHeader('Content-Type', 'text/xml');
  // Instructing the Vercel edge to cache the file
  res.setHeader('Cache-control', 'stale-while-revalidate, s-maxage=3600');
  // generate sitemap here
  const xml = `<?xml version="1.0" encoding="UTF-8"?> 
      <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"> 
      <url>
        <loc>http://imkaransangoi.com/</loc>
      </url>
      <url>
        <loc>http://imkaransangoi.com/#features</loc>
      </url>
      <url>
        <loc>http://imkaransangoi.com/#freeguide</loc>
      </url>
      <url>
        <loc>http://imkaransangoi.com/contact</loc>
      </url>
      <url>
        <loc>http://imkaransangoi.com/#readalong</loc>
      </url>
      <url>
        <loc>http://imkaransangoi.com/blog</loc>
      </url>
      <url>
        <loc>http://imkaransangoi.com/features</loc>
      </url>
      <url>
        <loc>http://imkaransangoi.com/blog/5-Biggest-Challenges-Faced-by-Online-Coaches</loc>
      </url>
      <url>
        <loc>http://imkaransangoi.com/blog/Overcoming-Tech-Fears-for-Online-Coaches</loc>
      </url>
      <url>
        <loc>http://imkaransangoi.com/blog/The-5-Unexpected-Benefits-of-Being-an-Online-Coach</loc>
      </url>
      <url>
        <loc>http://imkaransangoi.com/blog/Unlocking-the-Power-of-Automation-in-Online-Coaching</loc>
      </url>
      <url>
        <loc>http://imkaransangoi.com/blog/busting-myths-automation-online-coaching</loc>
      </url>
      <url>
        <loc>http://imkaransangoi.com/blog/how-tech-elevates-coaching-business</loc>
      </url>
      </urlset>`;
  res.end(xml);
}
