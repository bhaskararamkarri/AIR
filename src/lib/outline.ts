import { fromMarkdown } from 'mdast-util-from-markdown';
import { toString } from 'mdast-util-to-string';
import type { RootContent } from 'mdast';

export interface SectionLink {
  id: string;
  label: string;
}
export interface LessonSummary extends SectionLink {
  topics: SectionLink[];
}
export interface Lesson extends LessonSummary {
  body: string;
  headingLine?: number;
  topics: (SectionLink & { line: number })[];
}

const marker = /<!--\s*(lesson|topic):([a-z0-9-]+)(?:\s*\|\s*([^>]*?))?\s*-->/i;
const clean = (value: string) =>
  value
    .replace(marker, '')
    .replace(/^\s*\d+[.)]\s+/, '')
    .trim();
function unique(label: string, used: Set<string>) {
  const base =
    label
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'section';
  let id = base;
  for (let n = 2; used.has(id); n++) id = base + '-' + n;
  used.add(id);
  return id;
}

export function readLessons(markdown: string, slug = ''): Lesson[] {
  if (!markdown.trim()) return [];
  const nodes = fromMarkdown(markdown).children;
  const headings = nodes.filter((node) => node.type === 'heading');
  const depth = headings.some((node) => node.depth === 2) ? 2 : headings[0]?.depth;
  const sections = headings.filter((node) => node.depth === depth);
  if (!sections.length)
    return [{ id: 'chapter-notes', label: 'Chapter notes', body: markdown, topics: [] }];
  const ids = new Set<string>();
  return sections.map((heading, index) => {
    const start = index === 0 ? 0 : heading.position!.start.offset!;
    const end = sections[index + 1]?.position!.start.offset ?? markdown.length;
    const headingText = toString(heading);
    const tag = headingText.match(marker);
    const label = tag?.[3]?.trim() || clean(headingText);
    const significant = slug === 'units-and-measurements' && /significant figures/i.test(label);
    const id = unique(tag?.[2] || (significant ? 'significant-figures' : label), ids);
    const topics: Lesson['topics'] = [];
    const topicIds = new Set<string>();
    const firstLine = markdown.slice(0, start).split('\n').length;
    function addTopic(node: RootContent, name: string, anchor: string) {
      topics.push({
        label: name,
        id: unique(anchor, topicIds),
        line: node.position!.start.line - firstLine + 1,
      });
    }
    for (const node of nodes) {
      const offset = node.position!.start.offset!;
      if (offset <= heading.position!.start.offset! || offset >= end) continue;
      if (node.type === 'heading' && node.depth > heading.depth) {
        const title = toString(node);
        const annotation = title.match(marker);
        addTopic(node, annotation?.[3]?.trim() || clean(title), annotation?.[2] || clean(title));
      }
      if (node.type === 'list') {
        for (const item of node.children) {
          const title = toString(item);
          const annotation = title.match(marker);
          if (annotation?.[1] === 'topic')
            addTopic(item, annotation[3]?.trim() || clean(title), annotation[2]);
          else if (significant && title.startsWith('All non-zero'))
            addTopic(item, 'Counting significant digits', 'counting-digits');
          else if (significant && title.startsWith('Addition/Subtraction'))
            addTopic(item, 'Rounding in addition and subtraction', 'rounding-add-sub');
          else if (significant && title.startsWith('Multiplication/Division'))
            addTopic(item, 'Rounding in multiplication and division', 'rounding-multiply-divide');
          else {
            const first = item.children[0];
            const term = first.type === 'paragraph' ? first.children[0] : undefined;
            if (term?.type === 'strong') {
              const label = toString(term)
                .replace(/[:.]+$/, '')
                .trim();
              if (label && label.length <= 90 && title.trim().length > label.length + 2)
                addTopic(item, label, label);
            }
          }
        }
      }
    }
    return {
      id,
      label,
      topics,
      headingLine: heading.position!.start.line,
      body: markdown.slice(start, end),
    };
  });
}
export function summarize(lessons: Lesson[]): LessonSummary[] {
  return lessons.map(({ id, label, topics }) => ({
    id,
    label,
    topics: topics.map(({ id, label }) => ({ id, label })),
  }));
}

// Persist public anchors in the Markdown source so title edits and reordering keep links valid.
export function pinOutline(markdown: string, slug: string): string {
  const lines = markdown.split('\n');
  let firstLine = 1;
  for (const lesson of readLessons(markdown, slug)) {
    const pin = (line: number, kind: string, id: string, label: string) => {
      if (!marker.test(lines[line - 1]))
        lines[line - 1] += ' <!-- ' + kind + ':' + id + ' | ' + label.replace(/[<>]/g, '') + ' -->';
    };
    if (lesson.headingLine) pin(lesson.headingLine, 'lesson', lesson.id, lesson.label);
    for (const topic of lesson.topics)
      pin(firstLine + topic.line - 1, 'topic', topic.id, topic.label);
    firstLine += (lesson.body.match(/\n/g) ?? []).length;
  }
  return lines.join('\n');
}
