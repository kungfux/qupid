import ReactMarkdown from 'react-markdown';

interface MarkdownProps {
  content: string;
  className?: string;
}

export function Markdown({ content, className }: MarkdownProps) {
  return (
    <ReactMarkdown
      components={{
        ul: ({ ...props }) => <ul className="list-disc pl-6 my-4" {...props} />,
        ol: ({ ...props }) => (
          <ol className="list-decimal pl-6 my-4" {...props} />
        ),
        li: ({ ...props }) => <li className="mb-2" {...props} />,
        p: ({ ...props }) => <p className={className} {...props} />,
        a: ({ ...props }) => (
          <a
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
