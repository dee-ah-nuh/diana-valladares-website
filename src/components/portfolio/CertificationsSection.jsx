import React from 'react';
import { motion } from 'framer-motion';
import DiagramNode from './DiagramNode';
import { Award, ExternalLink, Calendar, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';

const certifications = [
  {
    id: 1,
    name: 'Snowflake SnowPro Core Certification',
    issuer: 'Snowflake',
    date: 'January 2026',
    credentialId: 'S61755-260103-COF',
    logo: '❄️',
    color: 'from-blue-500/20 to-blue-600/10',
    borderColor: 'border-blue-500/30',
  }
];

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-24 px-4 relative">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="font-mono text-sm text-emerald-700 dark:text-emerald-400 mb-2 block">
            {'// Verified Credentials'}
          </span>
          <h2 className="text-3xl lg:text-4xl font-mono font-bold text-slate-800 dark:text-stone-100">
            Certifications
          </h2>
          <div className="mt-4 w-24 h-0.5 bg-gradient-to-r from-transparent via-emerald-500 to-transparent mx-auto" />
        </motion.div>

        {/* Certifications grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className={`
                relative p-5 rounded-xl backdrop-blur-sm
                bg-gradient-to-br ${cert.color}
                border ${cert.borderColor}
                hover:shadow-lg transition-all duration-300
              `}
            >
              {/* Badge icon */}
              <div className="flex items-start justify-between mb-4">
                <span className="text-3xl">{cert.logo}</span>
                <div className="flex items-center gap-1 px-2 py-0.5 bg-emerald-500/10 border border-emerald-500/30 rounded-full">
                  <CheckCircle className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-[10px] font-mono text-emerald-700 dark:text-emerald-400">Verified</span>
                </div>
              </div>

              <h3 className="font-mono font-semibold text-sm text-slate-800 dark:text-stone-100 mb-2 leading-tight">
                {cert.name}
              </h3>

              <p className="font-mono text-xs text-slate-600 dark:text-stone-400 mb-3">
                {cert.issuer}
              </p>

              <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 dark:text-stone-500">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {cert.date}
                </span>
                <span className="opacity-70">ID: {cert.credentialId.slice(-5)}</span>
              </div>

              {/* Hover overlay */}
              <motion.div
                className="absolute inset-0 rounded-xl flex items-center justify-center bg-slate-900/80 backdrop-blur-sm opacity-0 hover:opacity-100 transition-opacity"
              >
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="font-mono text-xs border-white/30 text-white hover:bg-white/10"
                >
                  <ExternalLink className="w-3.5 h-3.5 mr-1.5" />
                  Verify Credential
                </Button>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Summary stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <DiagramNode className="max-w-2xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-8 text-center">
              <div>
                <div className="font-mono text-3xl font-bold text-emerald-700 dark:text-emerald-400">
                  {certifications.length}
                </div>
                <div className="font-mono text-xs text-slate-500 dark:text-stone-500">
                  Active Certifications
                </div>
              </div>
              <div className="w-px h-10 bg-slate-300 dark:bg-slate-700" />
              <div>
                <div className="font-mono text-3xl font-bold text-emerald-700 dark:text-emerald-400">
                  5+
                </div>
                <div className="font-mono text-xs text-slate-500 dark:text-stone-500">
                  Cloud Platforms
                </div>
              </div>
              <div className="w-px h-10 bg-slate-300 dark:bg-slate-700" />
              <div>
                <div className="font-mono text-3xl font-bold text-emerald-700 dark:text-emerald-400">
                  2026
                </div>
                <div className="font-mono text-xs text-slate-500 dark:text-stone-500">
                  All Current
                </div>
              </div>
            </div>

            {/* Node label */}
            <div className="absolute -bottom-2 right-4 px-2 py-0.5 bg-stone-100 dark:bg-slate-900 border border-emerald-600/20 dark:border-emerald-400/20 rounded text-[9px] font-mono text-slate-400 dark:text-stone-500">
              certs::summary
            </div>
          </DiagramNode>
        </motion.div>
      </div>
    </section>
  );
}