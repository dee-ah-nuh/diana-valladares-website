import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DiagramNode from './DiagramNode';
import { Github, ExternalLink, Database, Cloud, Code, Layers, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const projects = [
  {
    id: 1,
    title: 'Crosswalk AI',
    description: 'A data integration platform that leverages Snowflake Cortex LLMs and Pandas to automate source-to-model mapping for medical records, streamlining EMR ingestion into AArete\'s proprietary schema.',
    tech: ['Airflow', 'Snowflake', 'Python', 'Streamlit'],
    icon: Database,
    github: '#',
    live: '#',
    highlights: ['Pandas', 'Snowflake Cortex', 'Streamlit'],
  },
  {
    id: 2,
    title: 'Learning and Development Streamlit Dashboard',
    description: 'An end-to-end analytics engineering project focused on learning and development data (Udemy, Docebo, Microsoft Teams, Zoom), utilizing modern data stack tools for data ingestion, transformation, and visualization.',
    tech: ['Streamlit', 'Snowflake', 'Airflow'],
    icon: Layers,
    github: '#',
    live: '#',
    highlights: ['Real-time analytics', 'Employee Observability', 'Interactive dashboards'],
  }
];


export default function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-emerald-700 dark:text-emerald-400 mb-2 block">
            {'// Featured Work'}
          </span>
          <h2 className="text-3xl lg:text-4xl font-mono font-bold text-slate-800 dark:text-stone-100">
            Projects
          </h2>
          <div className="mt-4 w-24 h-0.5 bg-gradient-to-r from-transparent via-emerald-500 to-transparent mx-auto" />
        </motion.div>

        {/* Projects grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <DiagramNode
              key={project.id}
              delay={index * 0.15}
              onClick={() => setSelectedProject(project)}
              className="group"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-emerald-600/10 dark:bg-emerald-400/10 border border-emerald-600/20 dark:border-emerald-400/20">
                  <project.icon className="w-6 h-6 text-emerald-700 dark:text-emerald-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-mono font-semibold text-lg text-slate-800 dark:text-stone-100 mb-2 group-hover:text-emerald-700 dark:group-hover:text-emerald-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-stone-400 font-mono leading-relaxed mb-4 line-clamp-2">
                    {project.description}
                  </p>
                  
                  {/* Highlights */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.highlights.map((highlight) => (
                      <span 
                        key={highlight}
                        className="px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded text-xs font-mono text-amber-700 dark:text-amber-400"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 4).map((tech) => (
                      <Badge 
                        key={tech} 
                        variant="secondary"
                        className="bg-slate-200/50 dark:bg-slate-800/50 text-slate-600 dark:text-stone-400 font-mono text-[10px] border border-slate-300 dark:border-slate-700"
                      >
                        {tech}
                      </Badge>
                    ))}
                    {project.tech.length > 4 && (
                      <Badge 
                        variant="secondary"
                        className="bg-slate-200/50 dark:bg-slate-800/50 text-slate-500 dark:text-stone-500 font-mono text-[10px]"
                      >
                        +{project.tech.length - 4}
                      </Badge>
                    )}
                  </div>
                </div>
              </div>

              {/* Links */}
              <div className="flex gap-2 mt-4 pt-4 border-t border-slate-200 dark:border-slate-700/50">
                {project.github && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="font-mono text-xs"
                    onClick={(e) => { e.stopPropagation(); window.open(project.github, '_blank'); }}
                  >
                    <Github className="w-3.5 h-3.5 mr-1.5" />
                    Source
                  </Button>
                )}
                {project.live && (
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="font-mono text-xs"
                    onClick={(e) => { e.stopPropagation(); window.open(project.live, '_blank'); }}
                  >
                    <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                    Demo
                  </Button>
                )}
              </div>

              {/* Node label */}
              <div className="absolute -bottom-2 right-4 px-2 py-0.5 bg-stone-100 dark:bg-slate-900 border border-emerald-600/20 dark:border-emerald-400/20 rounded text-[9px] font-mono text-slate-400 dark:text-stone-500">
                project::{project.id.toString().padStart(2, '0')}
              </div>
            </DiagramNode>
          ))}
        </div>

        {/* Project detail modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-stone-50 dark:bg-slate-900 border-2 border-emerald-600/30 dark:border-emerald-400/30 rounded-xl p-6 max-w-lg w-full shadow-2xl"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-emerald-600/10 dark:bg-emerald-400/10">
                      <selectedProject.icon className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
                    </div>
                    <h3 className="font-mono font-bold text-xl text-slate-800 dark:text-stone-100">
                      {selectedProject.title}
                    </h3>
                  </div>
                  <Button variant="ghost" size="icon" onClick={() => setSelectedProject(null)}>
                    <X className="w-4 h-4" />
                  </Button>
                </div>
                
                <p className="text-slate-600 dark:text-stone-400 font-mono text-sm leading-relaxed mb-4">
                  {selectedProject.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {selectedProject.highlights.map((h) => (
                    <span key={h} className="px-2 py-1 bg-amber-500/10 border border-amber-500/30 rounded text-xs font-mono text-amber-700 dark:text-amber-400">
                      {h}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {selectedProject.tech.map((tech) => (
                    <Badge key={tech} variant="secondary" className="font-mono text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="flex gap-3">
                  {selectedProject.github && (
                    <Button className="flex-1 bg-slate-800 hover:bg-slate-700 font-mono text-sm">
                      <Github className="w-4 h-4 mr-2" />
                      View Source
                    </Button>
                  )}
                  {selectedProject.live && (
                    <Button className="flex-1 bg-emerald-600 hover:bg-emerald-700 font-mono text-sm">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}