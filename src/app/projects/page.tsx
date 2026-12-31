import Link from 'next/link';
import { fetchFromSanity } from '@/lib/sanity/client';
import { queries } from '@/lib/sanity/queries';
import { Project } from '@/types/portfolio';

export default async function ProjectsPage() {
  let projects: Project[] = [];
  let error: string | null = null;

  try {
    projects = await fetchFromSanity<Project[]>(queries.allProjects);
  } catch (err) {
    console.error('Failed to load projects:', err);
    error = 'Failed to load projects';
  }

  return (
    <div className="bg-white">
      <div className="container-centered py-8 md:py-10">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/"
            className="text-neon-pink-dark hover:underline text-sm font-medium mb-3 inline-block"
          >
            ← Back to Home
          </Link>
          <h1 className="text-3xl md:text-4xl font-bold mb-2 text-gray-900">Projects</h1>
          <p className="text-gray-600 text-base md:text-lg">
            Explore my portfolio of production work and technical case studies
          </p>
        </div>

        {/* Error State */}
        {error && (
          <div className="p-6 rounded-xl bg-red-50 border border-red-200 mb-8">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Projects Grid */}
        {projects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Link
                key={project._id}
                href={`/projects/${project.slug.current}`}
                className="group p-6 rounded-2xl border border-gray-200 
                           hover:border-neon-pink transition-all duration-300 
                           hover:shadow-glow-pink bg-white"
              >
                {/* Thumbnail */}
                <div className="aspect-video bg-gradient-to-br from-neon-pink/10
                                to-neon-purple/10 rounded-xl mb-4 flex items-center
                                justify-center group-hover:from-neon-pink/20
                                group-hover:to-neon-purple/20 transition-colors overflow-hidden">
                  {project.thumbnail?.asset?.url ? (
                    <img
                      src={project.thumbnail.asset.url}
                      alt={project.thumbnail.alt || project.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-4xl">📁</span>
                  )}
                </div>
                
                {/* Content */}
                <h3 className="text-xl font-semibold mb-2 group-hover:text-neon-pink 
                               transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                  {project.shortDescription}
                </p>
                
                {/* Tags */}
                {project.tags && project.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag: string, index: number) => (
                      <span
                        key={index}
                        className="px-2 py-1 text-xs font-medium rounded-full 
                                   bg-gray-100 text-gray-700"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 3 && (
                      <span className="px-2 py-1 text-xs font-medium rounded-full 
                                       bg-gray-100 text-gray-500">
                        +{project.tags.length - 3}
                      </span>
                    )}
                  </div>
                )}
              </Link>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-16">
            <div className="text-6xl mb-4">📁</div>
            <p className="text-gray-500 text-lg mb-2">
              {error ? 'Unable to load projects' : 'No projects available yet'}
            </p>
            <p className="text-gray-400 text-sm">
              {error ? 'Please try again later' : 'Check back soon!'}
            </p>
          </div>
        )}

        {/* Back to AI Chat */}
        <div className="mt-12 text-center">
          <Link
            href="/ai-personality"
            className="inline-flex items-center gap-2 text-neon-pink hover:underline"
          >
            <span>🤖</span>
            <span>Ask AI about my projects</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
