'use client';

import { TechStackSectionProps } from '@/types/caseStudy';
import { cn } from '@/lib/utils';

// Icon mapping for common technologies
const techIcons: Record<string, string> = {
  // Frontend
  'React': '⚛️',
  'Next.js': '▲',
  'Vue': 'V',
  'Angular': '🅰️',
  'TypeScript': '📘',
  'JavaScript': '📜',
  
  // Backend
  'Node.js': '📦',
  'Python': '🐍',
  'Go': '🔹',
  'Java': '☕',
  
  // Databases
  'PostgreSQL': '🐘',
  'MongoDB': '🍃',
  'MySQL': '🐬',
  'Redis': '🔴',
  
  // Cloud
  'AWS': '☁️',
  'Vercel': '▲',
  'Google Cloud': '🔷',
  'Azure': '💠',
  
  // DevOps
  'Docker': '🐳',
  'Kubernetes': '☸️',
  'Git': '📚',
  
  // Default
  'default': '⚙️',
};

export default function TechStackSection({ techStack }: TechStackSectionProps) {
  if (!techStack || techStack.length === 0) {
    return null;
  }

  // Group by category
  const grouped = techStack.reduce((acc, item) => {
    const category = item.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(item);
    return acc;
  }, {} as Record<string, typeof techStack>);

  const categories = Object.entries(grouped);

  return (
    <section className="p-6 md:p-8 rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-pink/10 to-neon-purple/10 flex items-center justify-center">
          <span className="text-2xl">⚙️</span>
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Tech Stack</h2>
          <p className="text-sm text-gray-500">Technologies used</p>
        </div>
      </div>

      <div className="space-y-6">
        {categories.map(([category, items]) => (
          <div key={category}>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">
              {category}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
              {items.map((item, index) => {
                const icon = techIcons[item.technology] || techIcons['default'];
                return (
                  <div
                    key={index}
                    className={cn(
                      'flex items-center gap-3 p-3 rounded-xl',
                      'bg-gray-50 border border-gray-200',
                      'hover:border-neon-pink hover:shadow-md',
                      'transition-all duration-300'
                    )}
                  >
                    <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-xl shadow-sm">
                      {icon}
                    </div>
                    <span className="text-sm font-medium text-gray-900">
                      {item.technology}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
