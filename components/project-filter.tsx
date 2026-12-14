'use client';

import { useMemo, useState } from 'react';
import type { Project } from './project-modal';

interface ProjectFilterProps {
  projects: Project[];
  children: (filtered: Project[]) => React.ReactNode;
}

export default function ProjectFilter({ projects, children }: ProjectFilterProps) {
  const [activeFilter, setActiveFilter] = useState('All');

  // Define high-level categories instead of showing every single tag
  const tags = [
    'All',
    'React',
    'Node.js',
    'FastAPI',
    'Java',
    'Python',
    'Spring Boot',
    'Supabase',
    'PostgreSQL',
    'MongoDB',
    'AWS',
    'IoT',
    'Raspberry Pi',
    'Machine Learning',
    'Terraform'
  ];

  const filtered = useMemo(() => {
    if (activeFilter === 'All') return projects;
    const needle = activeFilter.toLowerCase();
    return projects.filter((p) =>
      p.tags.some((tag) => tag.toLowerCase().includes(needle))
    );
  }, [activeFilter, projects]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2 justify-center">
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveFilter(tag)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${activeFilter === tag
              ? 'bg-accent text-accent-foreground'
              : 'border border-accent/40 text-foreground hover:border-accent/60'
              }`}
          >
            {tag}
          </button>
        ))}
      </div>
      {children(filtered)}
    </div>
  );
}
