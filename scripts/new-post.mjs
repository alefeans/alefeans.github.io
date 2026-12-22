// Usage: npm run new -- "Post title" tag1 tag2
import { mkdirSync, writeFileSync, existsSync } from 'node:fs';

const [title, ...tags] = process.argv.slice(2);
if (!title?.trim()) {
  console.error('Usage: npm run new -- "Post title" tag1 tag2');
  process.exit(1);
}
const slug = title
  .normalize('NFKD')
  .replace(/[̀-ͯ]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/(^-|-$)/g, '');
if (!slug) {
  console.error('The title needs at least one letter or digit to build a folder name.');
  process.exit(1);
}
const dir = `src/content/posts/${slug}`;
if (existsSync(dir)) {
  console.error(`${dir} already exists`);
  process.exit(1);
}
mkdirSync(dir, { recursive: true });
const now = new Date();
// Local date parts: toISOString() is UTC, which dates an evening post west of UTC as the next day.
const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
// JSON strings are valid YAML, so quoting each value survives colons and commas in titles and tags.
const yamlTags = (tags.length ? tags : ['notes']).map((t) => JSON.stringify(t)).join(', ');
writeFileSync(
  `${dir}/index.md`,
  `---\ntitle: ${JSON.stringify(title)}\ndescription: ""\ndate: ${today}\ntags: [${yamlTags}]\ndraft: true\n---\n\nWrite here. Put images next to this file and reference them as ./picture.png in standard Markdown image syntax.\n`,
);
console.log(`Created ${dir}/index.md (draft: true; set it to false and fill in description to publish)`);
