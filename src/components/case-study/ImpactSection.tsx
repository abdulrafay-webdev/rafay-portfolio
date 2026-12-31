'use client';

import { ImpactSectionProps } from '@/types/caseStudy';
import { cn } from '@/lib/utils';

// Icon mapping for common metrics
const metricIcons: Record<string, string> = {
  // Performance
  'performance': '⚡',
  'speed': '⚡',
  'load time': '⏱️',
  'latency': '⏱️',
  
  // Business
  'conversion': '📈',
  'revenue': '💰',
  'growth': '📈',
  'users': '👥',
  
  // Quality
  'quality': '✨',
  'reliability': '🛡️',
  'uptime': '✅',
  'errors': '🐛',
  
  // Development
  'development time': '⌨️',
  'deployment': '🚀',
  'efficiency': '⚙️',
  
  // Default
  'default': '📊',
};

function getMetricIcon(metric: string): string {
  const lowerMetric = metric.toLowerCase();
  for (const [key, icon] of Object.entries(metricIcons)) {
    if (lowerMetric.includes(key)) {
      return icon;
    }
  }
  return metricIcons['default'];
}

export default function ImpactSection({ impact }: ImpactSectionProps) {
  if (!impact || impact.length === 0) {
    return null;
  }

  return (
    <section className="p-6 md:p-8 rounded-2xl border border-gray-200 bg-white shadow-sm">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-purple/10 to-neon-pink/10 flex items-center justify-center">
          <span className="text-2xl">📈</span>
        </div>
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Impact</h2>
          <p className="text-sm text-gray-500">Measurable results</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {impact.map((item, index) => {
          const icon = item.icon ? metricIcons[item.icon] : getMetricIcon(item.metric);
          
          return (
            <div
              key={index}
              className={cn(
                'relative p-6 rounded-xl overflow-hidden',
                'bg-gradient-to-br from-neon-pink/5 to-neon-purple/5',
                'border border-neon-pink/20',
                'hover:border-neon-pink/40 hover:shadow-lg',
                'transition-all duration-300'
              )}
            >
              {/* Background decoration */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-neon-pink/10 to-transparent rounded-br-xl" />
              
              {/* Content */}
              <div className="relative">
                <div className="flex items-start justify-between mb-3">
                  <span className="text-3xl">{icon}</span>
                </div>
                
                <div className="mb-2">
                  <span className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-neon-pink to-neon-purple bg-clip-text text-transparent">
                    {item.value}
                  </span>
                </div>
                
                <p className="text-gray-700 font-medium">{item.metric}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
