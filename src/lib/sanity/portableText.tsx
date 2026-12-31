/**
 * Portable Text Serializer for Sanity CMS
 * 
 * Renders rich text content from Sanity's Portable Text format
 */

import { PortableText, type PortableTextComponents } from '@portabletext/react';
import { PortableTextBlock, Image } from '@/types/portfolio';

interface PortableTextRendererProps {
  value: PortableTextBlock[];
  className?: string;
}

/**
 * Custom components for Portable Text rendering
 */
const components: PortableTextComponents = {
  // Custom block styles
  block: {
    h1: ({ children }) => (
      <h1 className="text-4xl font-bold text-gray-900 mb-6">{children}</h1>
    ),
    h2: ({ children }) => (
      <h2 className="text-3xl font-bold text-gray-900 mb-5">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-2xl font-semibold text-gray-900 mb-4">{children}</h3>
    ),
    h4: ({ children }) => (
      <h4 className="text-xl font-semibold text-gray-900 mb-3">{children}</h4>
    ),
    h5: ({ children }) => (
      <h5 className="text-lg font-medium text-gray-900 mb-2">{children}</h5>
    ),
    h6: ({ children }) => (
      <h6 className="text-base font-medium text-gray-900 mb-2">{children}</h6>
    ),
    normal: ({ children }) => (
      <p className="text-gray-700 leading-relaxed mb-4">{children}</p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-neon-pink pl-4 py-2 my-4 bg-gray-50 italic text-gray-700">
        {children}
      </blockquote>
    ),
  },

  // Custom list styles
  list: {
    bullet: ({ children }) => (
      <ul className="list-disc list-outside ml-6 mb-4 space-y-2">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="list-decimal list-outside ml-6 mb-4 space-y-2">
        {children}
      </ol>
    ),
  },

  // Custom list item
  listItem: {
    bullet: ({ children }) => <li className="text-gray-700">{children}</li>,
    number: ({ children }) => <li className="text-gray-700">{children}</li>,
  },

  // Custom marks (inline styles)
  marks: {
    strong: ({ children }) => (
      <strong className="font-bold text-gray-900">{children}</strong>
    ),
    em: ({ children }) => (
      <em className="italic text-gray-700">{children}</em>
    ),
    code: ({ children }) => (
      <code className="px-2 py-1 bg-gray-100 rounded text-sm font-mono text-neon-pink">
        {children}
      </code>
    ),
    underline: ({ children }) => (
      <u className="underline decoration-neon-pink">{children}</u>
    ),
    strikethrough: ({ children }) => (
      <span className="line-through text-gray-500">{children}</span>
    ),
    // Custom link renderer
    link: ({ children, value }) => {
      return (
        <a
          href={value?.href}
          className="text-neon-pink hover:text-neon-purple underline transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    },
  },

  // Custom types
  types: {
    image: ({ value }: { value: Image & { alt?: string } }) => {
      return (
        <figure className="my-8">
          <img
            src={(value.asset as unknown as { url?: string })?.url || ''}
            alt={value.alt || 'Image'}
            className="w-full rounded-xl shadow-lg"
            loading="lazy"
          />
          {value.alt && (
            <figcaption className="text-center text-sm text-gray-500 mt-2">
              {value.alt}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

/**
 * Render Portable Text content from Sanity
 */
export function PortableTextRenderer({ value, className = '' }: PortableTextRendererProps) {
  if (!value || value.length === 0) {
    return null;
  }

  return (
    <div className={className}>
      <PortableText value={value} components={components} />
    </div>
  );
}

export default PortableTextRenderer;
