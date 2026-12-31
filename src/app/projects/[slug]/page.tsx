import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import Link from 'next/link';
import CaseStudy from '@/components/case-study/CaseStudy';
import { fetchFromSanity } from '@/lib/sanity/client';
import { queries } from '@/lib/sanity/queries';
import { Project } from '@/types/portfolio';

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

// Generate metadata for SEO
export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await fetchFromSanity<Project | null>(
    queries.projectBySlug,
    { slug }
  );

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} | Abdul Rafay Portfolio`,
    description: project.shortDescription,
    openGraph: {
      title: project.title,
      description: project.shortDescription,
      type: 'article',
      images: project.thumbnail?.asset?.url ? [project.thumbnail.asset.url] : [],
    },
  };
}

// Generate static params for all projects
export async function generateStaticParams() {
  try {
    const projects = await fetchFromSanity<Array<{ slug: { current: string } }>>(
      queries.allProjects
    );
    
    return projects.map((project) => ({
      slug: project.slug.current,
    }));
  } catch (error) {
    console.error('Failed to generate static params:', error);
    return [];
  }
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  
  try {
    const project = await fetchFromSanity<Project | null>(
      queries.projectBySlug,
      { slug }
    );

    if (!project) {
      notFound();
    }

    return (
      <div className="bg-white">
        <div className="container-centered py-8 md:py-10">
          {/* Back Link */}
          <Link
            href="/projects"
            className="text-neon-pink-dark hover:underline text-sm font-medium mb-6 inline-block"
          >
            ← Back to Projects
          </Link>

          {/* Project Header */}
          <div className="mb-12">
            {/* Thumbnail */}
            {project.thumbnail?.asset?.url && (
              <div className="aspect-video rounded-2xl overflow-hidden mb-8 shadow-xl">
                <img
                  src={project.thumbnail.asset.url}
                  alt={project.thumbnail.alt || project.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-neon-pink to-neon-purple bg-clip-text text-transparent">
              {project.title}
            </h1>
            <p className="text-xl text-gray-600">
              {project.shortDescription}
            </p>

            {/* Tags */}
            {project.tags && project.tags.length > 0 && (
              <div className="flex flex-wrap gap-2 mt-4">
                {project.tags.map((tag: string, index: number) => (
                  <span
                    key={index}
                    className="px-3 py-1 text-sm font-medium rounded-full bg-gray-100 text-gray-700"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Case Study Sections */}
          <CaseStudy project={project} />

          {/* Navigation */}
          <div className="mt-12 flex flex-col md:flex-row justify-between items-center gap-4">
            <Link
              href="/projects"
              className="px-6 py-3 text-neon-pink font-medium hover:underline"
            >
              ← All Projects
            </Link>
            
            <Link
              href="/ai-personality"
              className="px-6 py-3 bg-neon-pink text-white font-medium rounded-lg 
                         hover:bg-neon-pink-dark transition-colors shadow-glow-pink"
            >
              Chat About This Project →
            </Link>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('Error loading project:', error);
    notFound();
  }
}
