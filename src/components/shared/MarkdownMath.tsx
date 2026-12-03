import { useState } from 'react';
import type { Element, Root } from 'hast';
import 'katex/contrib/mhchem';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

// Only plain emphasized terms in running text are recall prompts. Links, headings,
// and notation keep their normal reading and keyboard behavior.
function markRecallTerms() {
  return (tree: Root) => {
    function visit(parent: Root | Element) {
      for (const node of parent.children) {
        if (node.type !== 'element' || /^(a|button|code|pre|h[1-6]|math|svg)$/.test(node.tagName)) continue;
        if (node.tagName === 'strong' && node.children.length === 1 && node.children[0].type === 'text') {
          node.properties.dataRecallTerm = true;
        } else {
          visit(node);
        }
      }
    }
    visit(tree);
  };
}

function RecallTerm({ term }: { term: string }) {
  const [revealed, setRevealed] = useState(false);
  return (
    <button className="recall-term" type="button" data-recall-term
      aria-pressed={revealed} aria-label={revealed ? term + '. Hide term' : 'Reveal hidden term'}
      onClick={() => setRevealed(!revealed)}>
      <span aria-hidden>{term}</span>
    </button>
  );
}

interface MarkdownMathProps {
  content: string;
  topics?: { id: string; line: number }[];
  className?: string;
  recall?: boolean;
  skipHeadingAt?: number;
}

export function MarkdownMath({ content, topics = [], className = '', recall, skipHeadingAt }: MarkdownMathProps) {
  const anchor = (line?: number) => {
    const match = topics.find((t) => t.line === line);
    return match ? { id: match.id, tabIndex: -1 } : {};
  };
  return (
    <div className={`prose-neet ${className}`}>
      <ReactMarkdown
        allowElement={skipHeadingAt ? (node) =>
          node.position?.start.line !== skipHeadingAt || !/^h[1-6]$/.test(node.tagName)
          : undefined}
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={recall === undefined ? [rehypeKatex] : [markRecallTerms, rehypeKatex]}
        components={{
          strong: ({ children, node }) => {
            const term = node?.properties.dataRecallTerm;
            return term && recall && typeof children === 'string'
              ? <RecallTerm term={children} />
              : <strong data-recall-term={term ? true : undefined}>{children}</strong>;
          },
          li: ({ children, node, ...props }) => (
            <li {...props} {...anchor(node?.position?.start.line)}>
              {children}
            </li>
          ),
          h2: ({ children, node }) => <h2 {...anchor(node?.position?.start.line)}>{children}</h2>,
          h3: ({ children, node }) => <h3 {...anchor(node?.position?.start.line)}>{children}</h3>,
          h4: ({ children, node }) => <h4 {...anchor(node?.position?.start.line)}>{children}</h4>,
          h5: ({ children, node }) => <h5 {...anchor(node?.position?.start.line)}>{children}</h5>,
          h6: ({ children, node }) => <h6 {...anchor(node?.position?.start.line)}>{children}</h6>,
          table: ({ children }) => (
            <div className="table-scroll-wrap">
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {content.replace(/<!--\s*(?:lesson|topic):[a-z0-9-]+(?:\s*\|\s*[^>]*?)?\s*-->/gi, '')}
      </ReactMarkdown>
    </div>
  );
}
