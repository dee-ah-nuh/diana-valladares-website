import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DiagramNode from './DiagramNode';
import { Briefcase, ChevronDown, ChevronRight, Calendar, MapPin, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

const experiences = [
  {
    id: 1,
    title: 'Senior Data Engineer',
    company: 'AArete',
    location: 'Chicago, IL',
    period: 'Dec 2023 - Present',
    description: 'Leading data platform initiatives (Crosswalk AI) and mentoring junior engineers.',
    responsibilities: [
      'Reduced storage costs by 46% and improved query efficiency by migrating SCD Type 2 tables to a snapshot-based architecture with Parquet files, leveraging columnar compression and partition pruning to minimize storage footprint and per-query scan volume in Snowflake.',
      'Led migration from on-prem Hadoop to cloud-native architecture (AWS/Snowflake)',
      'Reduced data pipeline costs by 45% through optimization and resource management',
      'Mentored team of 5 data engineers, establishing best practices and code review processes',
    ],
    tech: ['Python', 'SQL', 'Snowflake', 'AWS', 'Airflow', 'Docker'],
  },
  {
    id: 2,
    title: 'Data Analyst',
    company: 'Darwill',
    location: 'Chicago, IL',
    period: 'Dec 2022 - Dec 2023',
    description: 'Automated data pipelines and reporting processes & migrated Infrastructure to Databricks.',
    responsibilities: [
      'Reduced manual workload by 50% for predictive analytics on 15M+ annual records by automating ML pipelines on AWS SageMaker.',
      'Scaled infrastructure to support 10x data volume growth by leading a Redshift to Databricks migration and implementing dimensional modeling and Spark pipelines.',
      'Optimized third-party data procurement (V12, Acxiom) via NULL analysis on unused fields, cutting database costs 35% while maintaining analytics capabilities.',
    ],
    tech: ['Python', 'SQL', 'AWS', 'Redshift', 'Databricks'],
  },
  {
    id: 3,
    title: 'Data Engineer',
    company: 'myFootPath',
    location: 'Chicago, IL',
    period: 'May 2022 - Dec 2022',
    description: 'Started career building foundational data infrastructure.',
    responsibilities: [
      'Led migration of on-premise data sources to Google Cloud Platform, increasing student re-enrollment from 750 to 900 annually (20% improvement) by transforming retention efforts from reactive reporting to proactive, data-driven intervention.',
      'Achieved $12K in annualized savings ($1K per staff member) by building an in-house DocuSign alternative using FastAPI and React.',
      'Enabled successful delivery of two major products (cloud database, DocuSign alternative) by implementing a hybrid Agile model — Scrum for structured releases, Kanban for filtering low-priority requests and creating space for innovation.'
    ],
    tech: ['Python', 'SQL', 'GCP', 'Cron', 'Git'],
  },
];

export default function ExperienceSection() {
  const [expandedId, setExpandedId] = useState(1);

  return (
    <section id="experience" className="py-24 px-4 relative">
      <div className="max-w-4xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-emerald-700 dark:text-emerald-400 mb-2 block">
            {'// Career Path'}
          </span>
          <h2 className="text-3xl lg:text-4xl font-mono font-bold text-slate-800 dark:text-stone-100">
            Experience
          </h2>
          <div className="mt-4 w-24 h-0.5 bg-gradient-to-r from-transparent via-emerald-500 to-transparent mx-auto" />
        </motion.div>

        {/* Download Resume */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex justify-center mb-12"
        >
          <Button 
            variant="outline" 
            className="font-mono border-emerald-600/30 dark:border-emerald-400/30 hover:bg-emerald-500/10 text-white dark:text-white bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 dark:hover:bg-slate-700"
          >
            <Download className="w-4 h-4 mr-2" />
            Download Resume (PDF)
          </Button>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-emerald-500/50 via-emerald-500/30 to-transparent transform md:-translate-x-1/2" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.2 }}
              className={`relative mb-12 md:w-1/2 ${index % 2 === 0 ? 'md:pr-12 md:ml-0' : 'md:pl-12 md:ml-auto'}`}
            >
              {/* Timeline node */}
              <div className={`absolute top-6 ${index % 2 === 0 ? 'left-0 md:-right-3 md:left-auto' : '-left-3'} w-6 h-6 rounded-full bg-stone-100 dark:bg-slate-900 border-2 border-emerald-500 z-10 flex items-center justify-center`}>
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>

              {/* Connector line */}
              <div className={`absolute top-8 w-8 h-0.5 bg-emerald-500/30 ${index % 2 === 0 ? 'left-0 md:right-0 md:left-auto' : 'left-0'}`} />

              <DiagramNode className="ml-10 md:ml-0">
                <div 
                  className="cursor-pointer"
                  onClick={() => setExpandedId(expandedId === exp.id ? null : exp.id)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-mono font-semibold text-lg text-slate-800 dark:text-stone-100">
                        {exp.title}
                      </h3>
                      <p className="font-mono text-emerald-700 dark:text-emerald-400 text-sm">
                        {exp.company}
                      </p>
                    </div>
                    <motion.div
                      animate={{ rotate: expandedId === exp.id ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    </motion.div>
                  </div>

                  <div className="flex flex-wrap gap-3 text-xs font-mono text-slate-500 dark:text-stone-400 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {exp.period}
                    </span>
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {exp.location}
                    </span>
                  </div>

                  <p className="text-sm text-slate-600 dark:text-stone-400 font-mono">
                    {exp.description}
                  </p>
                </div>

                <AnimatePresence>
                  {expandedId === exp.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-700/50">
                        <h4 className="font-mono text-xs text-emerald-700 dark:text-emerald-400 mb-3 uppercase tracking-wider">
                          Key Achievements
                        </h4>
                        <ul className="space-y-2">
                          {exp.responsibilities.map((resp, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm font-mono text-slate-600 dark:text-stone-400">
                              <ChevronRight className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                              <span>{resp}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {exp.tech.map((tech) => (
                            <span 
                              key={tech}
                              className="px-2 py-0.5 bg-slate-200/50 dark:bg-slate-800/50 border border-slate-300 dark:border-slate-700 rounded text-[10px] font-mono text-slate-600 dark:text-stone-400"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Node label */}
                <div className="absolute -bottom-2 right-4 px-2 py-0.5 bg-stone-100 dark:bg-slate-900 border border-emerald-600/20 dark:border-emerald-400/20 rounded text-[9px] font-mono text-slate-400 dark:text-stone-500">
                  exp::{exp.id.toString().padStart(2, '0')}
                </div>
              </DiagramNode>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}