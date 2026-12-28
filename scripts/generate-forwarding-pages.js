// Writes forwarding/: small pages for the old address, pkd2512.github.io, that
// send visitors to the same page on prasantakrdutta.com. The website itself is
// not hosted there. Published by .github/workflows/forward-old-address.yml.
//
// No CNAME file is written on purpose. vercel.json serves some older projects
// from pkd2512.github.io, and a custom domain there would send those requests
// back to prasantakrdutta.com in a loop.
//
// Runs with bare `node`, no install step, so keep it free of npm dependencies.
import {
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'fs';
import { dirname, join } from 'path';
import { fileURLToPath } from 'url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'forwarding');
const PROJECTS = join(ROOT, 'src', 'contents', 'projects');
const OLD_HOST = 'pkd2512.github.io';
const SITE = 'https://prasantakrdutta.com';

// Old path -> new path.
const pages = {
  '': '/',
  about: '/about/',
  community: '/community/',
  colophon: '/colophon/',
  colophone: '/colophon/',
  projects: '/projects/',
};
for (const file of readdirSync(PROJECTS)) {
  if (!/^published: true/m.test(readFileSync(join(PROJECTS, file), 'utf-8')))
    continue;
  const slug = file.replace(/\.md$/, '');
  pages[`projects/${slug}`] = `/projects/${slug}/`;
}

/** @param {string} to @param {string} head */
const html = (to, head) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Prasanta Kumar Dutta has moved to prasantakrdutta.com</title>
${head}
  </head>
  <body>
    <p>This page has moved to <a href="${SITE}${to}">prasantakrdutta.com</a>.</p>
  </body>
</html>
`;

rmSync(OUT, { recursive: true, force: true });
for (const [from, to] of Object.entries(pages)) {
  mkdirSync(join(OUT, from), { recursive: true });
  // The script keeps any ?query and #anchor; the refresh works without it.
  const head = `    <link rel="canonical" href="${SITE}${to}" />
    <script>
      location.replace('${SITE}${to}' + location.search + location.hash);
    </script>
    <meta http-equiv="refresh" content="0; url=${SITE}${to}" />`;
  writeFileSync(join(OUT, from, 'index.html'), html(to, head));
}

// Any other old path. GitHub also shows this page for a missing file in the
// older projects, which can be seen on the new domain, so it only forwards from
// the old address.
writeFileSync(
  join(OUT, '404.html'),
  html(
    '/',
    `    <meta name="robots" content="noindex" />
    <script>
      if (location.hostname === '${OLD_HOST}')
        location.replace(
          '${SITE}' + location.pathname + location.search + location.hash
        );
    </script>`
  )
);
console.log(`Forwarding pages written: ${Object.keys(pages).length + 1}`);
