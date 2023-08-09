import { GetServerSideProps } from 'next';
import fs from 'fs';
import path from 'path';

const Sitemap = () => {};

export const getServerSideProps: GetServerSideProps = async ({ res }) => {
  // List all .mdx files from the posts folder
  const postsDirectory = path.join(process.cwd(), 'posts');
  const filenames = fs.readdirSync(postsDirectory);

  // Extract slugs from filenames
  const slugs = filenames.map((filename) => filename.replace('.mdx', ''));

  // Define the base URL for your site
  const baseUrl = 'https://imkaransangoi.com';

  // Static sitemap string for your base routes
  const staticPages = `
    <url><loc>${baseUrl}/</loc></url>
    <url><loc>${baseUrl}/#features</loc></url>
    <url><loc>${baseUrl}/#freeguide</loc></url>
    <url><loc>${baseUrl}/contact</loc></url>
    <url><loc>${baseUrl}/#readalong</loc></url>
    <url><loc>${baseUrl}/blog</loc></url>
    <url><loc>${baseUrl}/features</loc></url>
  `;

  // Start of the sitemap string
  let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    ${staticPages}`;

  // Loop through posts and append to the sitemap string
  slugs.forEach((slug) => {
    sitemap += `
      <url>
        <loc>${baseUrl}/blog/${slug}</loc>
      </url>`;
  });

  // Close the sitemap string
  sitemap += `</urlset>`;

  res.setHeader('Content-Type', 'text/xml');
  res.write(sitemap);
  res.end();

  return {
    props: {},
  };
};

export default Sitemap;
