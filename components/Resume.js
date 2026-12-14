'use client';
import { motion } from 'framer-motion';

const JOBS = [
 {
  "role": "Co-founder & Technical Lead",
  "at": "UTU Engineer",
  "date": "Jan 2026 - Present",
  "points": [
   "Oversaw the strategic direction and operational execution of technology initiatives, ensuring alignment with business objectives.",
   "Developed and implemented technology policies and procedures to enhance operational efficiency and security.",
   "Managed a cross-functional team of IT professionals, fostering collaboration and continuous improvement in service delivery.",
   "Spearheaded the integration of innovative technologies, resulting in a 25% increase in system performance and reliability.",
   "Established and monitored key performance indicators (KPIs) to assess the effectiveness of technology operations.",
   "Implemented project management methodologies to streamline technology projects and ensure timely delivery.",
   "Evaluated and adopted enterprise software tools to enhance productivity and resource management.",
   "Collaborated with business units to identify technology needs and implement solutions that drive business growth.",
   "Implemented an IT service management framework, resulting in a 20% reduction in ticket resolution time.",
   "Monitored industry trends and competitor activities to inform technology strategy and innovation efforts."
  ]
 },
 {
  "role": "Full Stack Developer",
  "at": "KAPITA",
  "date": "Feb 2025 - Jan 2026",
  "points": [
   "Developed and maintained responsive web applications using JavaScript, HTML, and CSS to enhance user experience.",
   "Collaborated with cross-functional teams to gather requirements and ensure alignment with project objectives.",
   "Utilized frameworks such as React and Node.js to create dynamic and efficient front-end and back-end solutions.",
   "Designed and optimized database schemas using MongoDB and SQL, resulting in improved data retrieval times.",
   "Employed version control systems like Git to manage code repositories and facilitate collaboration among team members.",
   "Led Agile development practices, contributing to improved project timelines and team productivity.",
   "Performed unit and integration testing to validate application functionality and reliability.",
   "Developed deployment pipelines using Docker and CI/CD tools, streamlining the release process.",
   "Participated in client meetings to gather feedback and refine project deliverables based on user needs.",
   "Researched and evaluated emerging technologies to incorporate innovative solutions into ongoing projects.",
   "Managed daily operations and ensured smooth workflow within the development team.",
   "Developed mobile-first applications to enhance accessibility and reach a broader audience.",
   "Maintained up-to-date knowledge of industry trends and best practices to drive continuous improvement.",
   "Analyzed application performance metrics to identify areas for enhancement and optimize user engagement."
  ]
 },
 {
  "role": "Operations Manager",
  "at": "Oval International Academy",
  "date": "Aug 2021 - Jan 2025",
  "points": [
   "Developed and implemented strategic plans to enhance operational efficiency and reduce costs.",
   "Collaborated with cross-functional teams to streamline processes and improve workflow.",
   "Monitored key performance indicators to identify areas for improvement and drive performance.",
   "Oversaw daily operations and ensured seamless administrative functions.",
   "Directed team activities, fostering efficiency and productivity."
  ]
 },
 {
  "role": "Coordinator",
  "at": "Baghdad International School",
  "date": "Oct 2020 - Jul 2021",
  "points": [
   "Developed and maintained project documentation, ensuring all stakeholders were informed and aligned on objectives.",
   "Facilitated smooth communication and coordination among staff, students, and parents.",
   "Managed event logistics and supported curriculum delivery."
  ]
 },
 {
  "role": "Data Entry",
  "at": "Sandoog",
  "date": "Feb 2019 - Sep 2019",
  "points": [
   "Processed and managed organizational data, maintained database integrity and produced timely reports."
  ]
 },
 {
  "role": "Customer Service",
  "at": "Zain Iraq",
  "date": "Aug 2018 - Dec 2018",
  "points": [
   "Resolved inquiries and improved customer satisfaction through effective communication and problem-solving."
  ]
 }
];
const WINS = [
  'Deployed web, mobile and AI platforms that cut client manual processing times by over 40%.',
  'Architected FastAPI, Node.js, Celery and Redis backends with 99.9% uptime and 35% lower peak API latency.',
  'Directed an engineering team on e-commerce, ERP and logistics products, speeding up releases by 25% with CI/CD and code review standards.',
  'Selected as a leadership finalist for international postgraduate fellowships, ranking in the top 5% of regional technical applicants.',
  'Graduated in the top tier of the Computer Engineering class, leading a capstone on intelligent systems and distributed architecture.',
];
const SKILLS = ['Project Management','Team Leadership','Docker','Git','JavaScript','SQL','MongoDB','Node.js','React','Web Development','Cross-functional Collaboration','Technology Integration','Database Management','Programming & Mobile App Development','Microsoft Office Suite','Leadership & Team Coordination','Communication & Problem-Solving'];
const show = { initial: { opacity: 0, x: -30 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: true } };
const H = ({ children }) => <h2 className="text-3xl md:text-4xl font-semibold mb-10 mt-16">{children}</h2>;

export default function Resume() {
  return (
    <section className="container mx-auto px-6 py-4"><div className="max-w-7xl mx-auto">
      <H>Work Experience</H>
      {JOBS.map((j, i) => (
        <motion.div {...show} key={j.at} className="grid md:grid-cols-4 gap-4 py-8 border-b border-border">
          <div><p className="text-sm text-muted-foreground">{j.date}</p><p className="text-sm font-semibold text-primary">{j.at}</p></div>
          <details className="md:col-span-3" open={i === 0}>
            <summary className="text-xl font-semibold cursor-pointer">{j.role}</summary>
            <ul className="mt-3 list-disc ps-5 space-y-2 text-muted-foreground">{j.points.map((p) => <li key={p}>{p}</li>)}</ul>
          </details>
        </motion.div>
      ))}
      <H>Key Achievements</H>
      <div className="grid md:grid-cols-2 gap-4">{WINS.map((w) => <motion.p {...show} key={w} className="rounded-3xl border border-border bg-card p-6">{w}</motion.p>)}</div>
      <H>Education</H>
      <p className="font-semibold">Bachelor of Computer Engineering, Iraqia University (2014 - 2018)</p>
      <p className="text-muted-foreground">High School Diploma, Distinguished High School (2008 - 2014)</p>
      <H>Skills</H>
      <ul className="flex flex-wrap gap-2">{SKILLS.map((s, i) => <motion.li key={s} initial={{ opacity: 0, scale: 0.5 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.04 }} whileHover={{ y: -4 }} className="rounded-full bg-primary/10 text-primary px-4 py-2 text-sm">{s}</motion.li>)}</ul>
      <p className="mt-6 text-muted-foreground">Languages: Arabic (Native), English (Native), French (Intermediate)</p>
    </div></section>
  );
}
