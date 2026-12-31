'use client';

import { CaseStudyProps } from '@/types/caseStudy';
import ProblemSection from './ProblemSection';
import ArchitectureSection from './ArchitectureSection';
import TechStackSection from './TechStackSection';
import ImpactSection from './ImpactSection';

export default function CaseStudy({ project }: CaseStudyProps) {
  const caseStudy = project.caseStudy;

  if (!caseStudy) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">Case study not available</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Problem Section */}
      <ProblemSection problem={caseStudy.problem || []} />

      {/* Architecture Section */}
      <ArchitectureSection
        architecture={caseStudy.architecture || []}
        diagram={caseStudy.architectureDiagram}
      />

      {/* Tech Stack Section */}
      <TechStackSection techStack={caseStudy.techStack || []} />

      {/* Impact Section */}
      <ImpactSection impact={caseStudy.impact || []} />
    </div>
  );
}
