import { Link } from '@/ui/components/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface MarkdownProps {
  content: string;
  className?: string;
}

export function Markdown({ content, className }: MarkdownProps) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        ul: ({ ...props }) => <ul className="list-disc pl-6 my-4" {...props} />,
        ol: ({ ...props }) => (
          <ol className="list-decimal pl-6 my-4" {...props} />
        ),
        li: ({ ...props }) => <li className="mb-2" {...props} />,
        p: ({ ...props }) => <p className={className} {...props} />,
        h1: ({ ...props }) => <h1 className={className} {...props} />,
        h2: ({ ...props }) => <h2 className={className} {...props} />,
        h3: ({ ...props }) => <h3 className={className} {...props} />,
        h4: ({ ...props }) => <h4 className={className} {...props} />,
        h5: ({ ...props }) => <h5 className={className} {...props} />,
        h6: ({ ...props }) => <h6 className={className} {...props} />,
        strong: ({ ...props }) => <strong className="font-bold" {...props} />,
        em: ({ ...props }) => <em className="italic" {...props} />,
        del: ({ ...props }) => <del className="line-through" {...props} />,
        a: ({ ...props }) => (
          <Link
            href={props.href || '#'}
            className="text-primary hover:text-primary/90 transition-all"
            {...props}
          />
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
