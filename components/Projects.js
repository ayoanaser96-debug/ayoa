'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Tilt, CountUp } from './Effects';

// Edit project text here
const OTHER_PROJECTS = 1000;
const PROJECTS = [
  { name: 'Captain (كابتن)', type: 'Mobile', text: 'Arabic football analytics app (Flutter) with AI tactical analysis. Captain Vision tracks players using YOLO, ByteTrack and homography at 30+ FPS with over 92% accuracy.', tags: ['Flutter', 'Claude API', 'API-Football', 'YOLO', 'ByteTrack'] },
  { name: 'Tayer Alsaad (طير السعد)', type: 'Mobile', text: 'Real-time parcel delivery platform (web and mobile) for merchants and drivers, with live tracking, QR verification and automated routing. No critical dispatch failures after launch.', tags: ['Socket.IO', 'QR', 'Routing'] },
  { name: 'MalaabAI', type: 'Mobile', text: 'Arabic-first AI football analytics app with player comparison reports in Arabic and English.', tags: ['React Native', 'Node.js', 'MongoDB'] },
  { name: 'iscris', type: 'Systems', text: 'One of the projects I have worked on.', tags: [] },
  { name: 'Dental apps', type: 'Mobile', text: 'Applications built for dentistry.', tags: ['Healthcare'] },
  { name: 'International Hospital system', type: 'Systems', text: 'A system built for the International Hospital.', tags: ['Healthcare'] },
];
PROJECTS.push({ name: 'Conversational AI agent', type: 'Systems', text: 'Omnichannel assistant with semantic caching that deflects 70% of routine inquiries from live support.', tags: ['FastAPI', 'Qdrant', 'WhatsApp Cloud API'] });
const FILTERS = ['All', 'Mobile', 'Systems'];

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const list = PROJECTS.filter((p) => filter === 'All' || p.type === filter);
  return (
    <section id="projects" className="container mx-auto px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold mb-6">Projects</h2>
        <div className="flex gap-2 mb-8">
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`relative px-5 py-2 rounded-full text-sm font-semibold ${filter === f ? 'text-primary-foreground' : 'text-muted-foreground'}`}>
              {filter === f && <motion.span layoutId="pill" className="absolute inset-0 rounded-full bg-primary" />}
              <span className="relative">{f}</span>
            </button>
          ))}
        </div>
        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.div layout key={p.name} initial={{ opacity: 0, scale: 0.85, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }} viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.85 }} transition={{ delay: i * 0.07 }}>
                <Tilt className="h-full bg-card rounded-[1.5rem] border border-border/50 shadow-sm hover:shadow-xl hover:border-primary/40 p-6 flex flex-col gap-3">
                  <h3 className="text-lg font-semibold">{p.name}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{p.text}</p>
                  <ul className="flex flex-wrap gap-2 mt-auto">
                    {p.tags.map((t) => <li key={t} className="text-xs rounded-full bg-primary/10 text-primary px-3 py-1">{t}</li>)}
                  </ul>
                </Tilt>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        <p className="mt-10 text-4xl md:text-6xl font-semibold text-primary">
          +<CountUp to={OTHER_PROJECTS} /> <span className="text-xl md:text-2xl text-foreground">other projects</span>
        </p>
      </div>
    </section>
  );
}
