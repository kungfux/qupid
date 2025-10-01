import ReactMarkdown from 'react-markdown';

export function Markdown({ content, className }: { content: string, className?: string }) {
  return (
    <ReactMarkdown
      components={{
        p: ({ node, ...props }) => <p className={className} {...props} />,
        a: ({ node, ...props }) => (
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
