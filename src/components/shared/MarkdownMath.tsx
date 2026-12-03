import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

interface MarkdownMathProps {
  content: string;
  topics?: { id: string; line: number }[];
  className?: string;
}

export function MarkdownMath({ content, topics = [], className = '' }: MarkdownMathProps) {
  const anchor = (line?: number) => {
    const match = topics.find((t) => t.line === line);
    return match ? { id: match.id, tabIndex: -1 } : {};
  };
  return (
    <div className={`prose-neet ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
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
