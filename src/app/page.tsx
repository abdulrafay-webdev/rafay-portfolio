import Link from 'next/link';
import Carousel from '@/components/carousel/Carousel';
import { fetchFromSanity } from '@/lib/sanity/client';
import { queries } from '@/lib/sanity/queries';
import { getAIContext } from '@/lib/sanity/aiContext';
import { Project, Skill, Testimonial } from '@/types/portfolio';

export const revalidate = 3600;

export default async function Home() {
  let projects: Project[] = [];
  let skills: Skill[] = [];
  let testimonials: Testimonial[] = [];
  let yearsExperience = 5;

  try {
    const [featuredProjects, fetchedSkills, fetchedTestimonials, aiContext] =
      await Promise.all([
        fetchFromSanity<Project[]>(queries.featuredProjects).catch(() => []),
        fetchFromSanity<Skill[]>(queries.skills).catch(() => []),
        fetchFromSanity<Testimonial[]>(queries.testimonials).catch(() => []),
        getAIContext().catch(() => null),
      ]);

    projects = featuredProjects || [];
    if (projects.length === 0) {
      projects = await fetchFromSanity<Project[]>(queries.allProjects).catch(() => []);
    }

    skills = fetchedSkills || [];
    testimonials = fetchedTestimonials || [];
    if (aiContext?.yearsExperience) {
      yearsExperience = aiContext.yearsExperience;
    }
  } catch (err) {
    console.error('Failed to load homepage data:', err);
  }

  // Group top skills by category (limit to 4 categories for clean layout)
  const groupedSkills = skills.reduce((acc, skill) => {
    const cat = skill.category || 'Other';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);
  const skillCategories = Object.entries(groupedSkills).slice(0, 4);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-gray-100">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[320px] rounded-full bg-gradient-to-r from-neon-pink/10 via-fuchsia-400/10 to-neon-purple/10 blur-3xl"
        />

        <div className="container-centered relative pt-10 pb-8 md:pt-14 md:pb-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-neon-pink/10 border border-neon-pink/20 text-neon-pink-dark text-xs font-semibold mb-4">
              <span className="w-2 h-2 rounded-full bg-neon-pink animate-pulse" />
              Senior AI &amp; Full-Stack Engineer
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-4 leading-[1.1]">
              Building Intelligent{' '}
              <span className="text-gradient-neon">Web &amp; AI Products</span>
            </h1>

            <p className="text-base md:text-lg text-gray-600 mb-6 leading-relaxed max-w-2xl mx-auto">
              I architect high-performance applications with Next.js, TypeScript, and
              Gemini AI — turning complex engineering challenges into measurable
              business impact.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 mb-7">
              <Link
                href="/ai-personality"
                className="px-6 py-3 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-neon-pink to-neon-purple hover:opacity-95 shadow-glow-pink transition-all"
              >
                Chat With My AI Assistant →
              </Link>
              <Link
                href="/projects"
                className="px-6 py-3 rounded-xl font-semibold text-sm text-gray-800 bg-white border border-gray-200 hover:border-neon-pink/50 hover:text-neon-pink-dark transition-all"
              >
                Explore All Projects
              </Link>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto pt-4 border-t border-gray-100">
              <div>
                <div className="text-xl md:text-2xl font-bold text-gray-900">
                  {yearsExperience}+
                </div>
                <div className="text-xs text-gray-500">Years Experience</div>
              </div>
              <div>
                <div className="text-xl md:text-2xl font-bold text-gray-900">
                  {projects.length || '5+'}
                </div>
                <div className="text-xs text-gray-500">Featured Projects</div>
              </div>
              <div>
                <div className="text-xl md:text-2xl font-bold text-gradient-neon">
                  95+
                </div>
                <div className="text-xs text-gray-500">Lighthouse Score</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Carousel (Compact Vertical Padding) */}
      <section className="py-3 md:py-4 bg-gradient-to-b from-gray-50/70 to-white border-b border-gray-100">
        <div className="container-centered">
          <div className="flex items-end justify-between mb-1">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                Featured Work
              </h2>
              <p className="text-sm text-gray-500">
                Select a project to explore its architecture and measurable impact
              </p>
            </div>
            <Link
              href="/projects"
              className="hidden sm:inline-flex items-center gap-1 text-sm font-semibold text-neon-pink-dark hover:underline"
            >
              View all →
            </Link>
          </div>
        </div>

        <Carousel projects={projects} />
      </section>

      {/* Skills & Expertise */}
      {skillCategories.length > 0 && (
        <section className="py-12 md:py-14">
          <div className="container-centered">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Technical Expertise
              </h2>
              <p className="text-sm md:text-base text-gray-600">
                Production-tested stack across frontend, backend, AI, and cloud infrastructure
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {skillCategories.map(([category, items]) => (
                <div
                  key={category}
                  className="p-5 rounded-2xl border border-gray-200 bg-white hover:border-neon-pink/40 hover:shadow-md transition-all"
                >
                  <h3 className="text-xs font-bold uppercase tracking-wider text-neon-purple-dark mb-3">
                    {category}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {items.slice(0, 6).map((skill) => (
                      <span
                        key={skill._id}
                        className="px-2.5 py-1 text-xs font-medium rounded-lg bg-gray-50 text-gray-800 border border-gray-200/80"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Testimonials */}
      {testimonials.length > 0 && (
        <section className="py-12 bg-gray-50/70 border-y border-gray-100">
          <div className="container-centered">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                Client &amp; Team Feedback
              </h2>
              <p className="text-sm text-gray-600">
                What collaborators say about working together
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.slice(0, 3).map((item) => (
                <div
                  key={item._id}
                  className="p-6 rounded-2xl bg-white border border-gray-200 shadow-sm flex flex-col justify-between"
                >
                  <p className="text-sm text-gray-700 leading-relaxed mb-5">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-pink/15 to-neon-purple/15 flex items-center justify-center font-bold text-sm text-neon-purple-dark">
                      {item.authorName.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900">
                        {item.authorName}
                      </div>
                      <div className="text-xs text-gray-500">
                        {item.authorRole}
                        {item.authorCompany ? ` · ${item.authorCompany}` : ''}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* AI Assistant CTA */}
      <section className="py-12 md:py-14">
        <div className="container-centered">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-gray-900 via-gray-900 to-purple-950 p-8 md:p-10 text-white shadow-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 w-64 h-64 rounded-full bg-neon-pink/20 blur-3xl"
            />
            <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-xs font-semibold text-pink-300 mb-3">
                  Dual-Mode Gemini AI
                </span>
                <h2 className="text-2xl md:text-3xl font-bold mb-2">
                  Want to evaluate my fit for your team or project?
                </h2>
                <p className="text-sm md:text-base text-gray-300">
                  Switch between <strong>Business Mode</strong> for ROI &amp; outcomes
                  and <strong>Technical Mode</strong> for architecture &amp; system design.
                </p>
              </div>
              <Link
                href="/ai-personality"
                className="shrink-0 px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-neon-pink to-neon-purple hover:opacity-95 shadow-glow-pink transition-all"
              >
                Start AI Conversation →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
