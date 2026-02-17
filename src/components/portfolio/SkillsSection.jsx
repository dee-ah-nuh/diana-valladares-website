import React from 'react';
import { motion } from 'framer-motion';
import DiagramNode from './DiagramNode';
import { Code, Cloud, Database, Wrench, Cpu, GitBranch } from 'lucide-react';

const skillCategories = [
  {
    id: 'languages',
    title: 'Languages',
    icon: Code,
    skills: [
      { name: 'Python', level: 95 },
      { name: 'SQL', level: 90 },
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud Platforms',
    icon: Cloud,
    skills: [
      { name: 'AWS', level: 90 },
      { name: 'GCP', level: 75 },
      { name: 'Snowflake', level: 95 },
      { name: 'Databricks', level: 85 },
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: Database,
    skills: [
      { name: 'PostgreSQL', level: 90 },
      { name: 'MongoDB', level: 75 },
      { name: 'Redshift', level: 80 },
      { name: 'DynamoDB', level: 65 },
    ],
  },
  {
    id: 'tools',
    title: 'Tools & Frameworks',
    icon: Wrench,
    skills: [
      { name: 'Apache Spark', level: 70 },
      { name: 'Airflow', level: 90 },
      { name: 'dbt', level: 75 },
      { name: 'Docker', level: 80 },
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & CI/CD',
    icon: GitBranch,
    skills: [
      { name: 'Terraform', level: 80 },
      { name: 'GitHub Actions', level: 85 },
      { name: 'Git', level: 95 },
    ],
  },
  {
    id: 'data',
    title: 'Data Processing',
    icon: Cpu,
    skills: [
      { name: 'ETL/ELT', level: 95 },
      { name: 'Data Modeling', level: 90 },
      { name: 'Data Quality', level: 85 },
      { name: 'Data Governance', level: 75 },
    ],
  },
];

const SkillBar = ({ skill, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    className="mb-3 last:mb-0"
  >
    <div className="flex justify-between items-center mb-1">
      <span className="font-mono text-xs text-slate-700 dark:text-stone-300">{skill.name}</span>
      <span className="font-mono text-[10px] text-slate-500 dark:text-stone-500">{skill.level}%</span>
    </div>
    <div className="h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${skill.level}%` }}
        viewport={{ once: true }}
        transition={{ delay: delay + 0.2, duration: 0.8, ease: "easeOut" }}
        className="h-full bg-gradient-to-r from-emerald-600 to-emerald-500 dark:from-emerald-500 dark:to-emerald-400 rounded-full"
      />
    </div>
  </motion.div>
);

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 px-4 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-emerald-700 dark:text-emerald-400 mb-2 block">
            {'// Technical Expertise'}
          </span>
          <h2 className="text-3xl lg:text-4xl font-mono font-bold text-slate-800 dark:text-stone-100">
            Skills & Technologies
          </h2>
          <div className="mt-4 w-24 h-0.5 bg-gradient-to-r from-transparent via-emerald-500 to-transparent mx-auto" />
        </motion.div>

        {/* Skills grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, catIndex) => (
            <DiagramNode
              key={category.id}
              delay={catIndex * 0.1}
              className="relative"
            >
              <div className="flex items-center gap-3 mb-5">
                <div className="p-2 rounded-lg bg-emerald-600/10 dark:bg-emerald-400/10 border border-emerald-600/20 dark:border-emerald-400/20">
                  <category.icon className="w-5 h-5 text-emerald-700 dark:text-emerald-400" />
                </div>
                <h3 className="font-mono font-semibold text-slate-800 dark:text-stone-100">
                  {category.title}
                </h3>
              </div>

              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar 
                    key={skill.name} 
                    skill={skill} 
                    delay={catIndex * 0.1 + skillIndex * 0.05}
                  />
                ))}
              </div>

              {/* Node label */}
              <div className="absolute -bottom-2 right-4 px-2 py-0.5 bg-stone-100 dark:bg-slate-900 border border-emerald-600/20 dark:border-emerald-400/20 rounded text-[9px] font-mono text-slate-400 dark:text-stone-500">
                skills::{category.id}
              </div>
            </DiagramNode>
          ))}
        </div>
      </div>
    </section>
  );
}