'use client';

import { PortableTextRenderer } from '@/lib/sanity/portableText';
import { ArchitectureSectionProps } from '@/types/caseStudy';

export default function ArchitectureSection({
  architecture,
  diagram,
}: ArchitectureSectionProps) {
  if (!architecture || architecture.length === 0) {
    return null;
  }

  return (
    <section className="p-6 md:p-8 rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-purple/10 to-neon-pink/10 flex items-center justify-center">
          <span className="text-2xl">🏗️</span>
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Architecture</h2>
          <p className="text-sm text-gray-500">System design and decisions</p>
        </div>
      </div>

      <div className="prose prose-gray max-w-none">
        <PortableTextRenderer value={architecture} />
      </div>

      {diagram?.asset?.url && (
        <div className="mt-8">
          <div className="relative rounded-xl overflow-hidden border border-gray-200 shadow-lg">
            <img
              src={diagram.asset.url}
              alt={diagram.alt || 'Architecture diagram'}
              className="w-full h-auto"
              loading="lazy"
            />
          </div>
          {diagram.alt && (
            <p className="text-center text-sm text-gray-500 mt-3">
              {diagram.alt}
            </p>
          )}
        </div>
      )}
    </section>
  );
}
