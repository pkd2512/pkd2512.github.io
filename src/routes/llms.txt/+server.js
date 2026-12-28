import getContents from '$utils/getContents';
// @ts-ignore
import awards from '$contents/data/awards.csv';

export const prerender = true;

const SITE = 'https://prasantakrdutta.com';

/** @param {string[]} items */
const list = (items) => items.map((item) => `- ${item}`).join('\n');

// A plain-text summary of the site for AI tools (https://llmstxt.org), written
// at build time to /llms.txt. Awards and projects come from the same files as
// the pages, so they stay in step.
export async function GET() {
  const modules =
    /** @type {Record<string, () => Promise<{metadata: Record<string, any>}>>} */ (
      import.meta.glob('/src/contents/projects/*.md')
    );
  const paths = Object.fromEntries(
    await Promise.all(
      Object.entries(modules).map(async ([path, load]) => [path, await load()])
    )
  );
  const projects = await getContents(paths);

  const text = `# Prasanta Kumar Dutta

> Information Experience Designer at Reuters, based in London and from India. He works mainly with the Europe desk on breaking news and graphics-driven stories, making data visualisations, maps and interactive graphics.

## Work

${list([
  'Data visualisation, information design, visual journalism and narrative cartography',
  'Tools: D3, QGIS, Observable, Excel, Adobe Illustrator and Figma',
  'Talks, teaching, workshops and masterclasses, in person and online',
  '1:1 mentorship',
])}

## Awards

${list(awards.map((/** @type {{ alt: string }} */ award) => award.alt))}

## Education

${list([
  "Master's in Information Design, National Institute of Design, Bangalore",
  'Bachelor of Technology in Electronics & Communication Engineering, National Institute of Technology Durgapur, 2015',
])}

## Projects

${list(
  projects.map(
    (p) =>
      `[${p.intro?.hed || p.title}](${SITE}/projects/${p.slug}/): ${p.description}`
  )
)}

## Key pages

${list([
  `[About](${SITE}/about/)`,
  `[All projects](${SITE}/projects/)`,
  `[Talks, teaching and resources](${SITE}/community/)`,
  '[Reuters author page](https://www.reuters.com/authors/prasanta-kumar-dutta/)',
])}
`;

  return new Response(text, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
