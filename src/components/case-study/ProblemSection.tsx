'use client';

import { PortableTextRenderer } from '@/lib/sanity/portableText';
import { ProblemSectionProps } from '@/types/caseStudy';

export default function ProblemSection({ problem }: ProblemSectionProps) {
  if (!problem || problem.length === 0) {
    return null;
  }

  return (
    <section className="p-6 md:p-8 rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-pink/10 to-neon-purple/10 flex items-center justify-center">
          <span className="text-2xl">🎯</span>
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Problem</h2>
          <p className="text-sm text-gray-500">The challenge we solved</p>
        </div>
      </div>

      <div className="prose prose-gray max-w-none">
        <PortableTextRenderer value={problem} />
      </div>
    </section>
  );
}
