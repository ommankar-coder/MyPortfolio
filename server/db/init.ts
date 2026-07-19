import Database from 'better-sqlite3';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DB_PATH = path.join(__dirname, '..', 'portfolio.db');

const schema = `
CREATE TABLE IF NOT EXISTS hero (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    name TEXT NOT NULL,
    title TEXT NOT NULL,
    image TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS about (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    bio TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS about_stats (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    about_id INTEGER NOT NULL REFERENCES about(id) ON DELETE CASCADE,
    label TEXT NOT NULL,
    value TEXT NOT NULL,
    suffix TEXT NOT NULL DEFAULT '',
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS education (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    institution TEXT NOT NULL,
    degree TEXT NOT NULL,
    duration TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS skills (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS projects (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    tech TEXT NOT NULL,
    link TEXT NOT NULL DEFAULT '#',
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS hackathons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    role TEXT NOT NULL,
    description TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS achievements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    date TEXT NOT NULL,
    description TEXT NOT NULL,
    icon TEXT NOT NULL DEFAULT 'star',
    sort_order INTEGER NOT NULL DEFAULT 0
);

CREATE TABLE IF NOT EXISTS photographs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    url TEXT NOT NULL,
    caption TEXT NOT NULL,
    sort_order INTEGER NOT NULL DEFAULT 0
);
`;

export function initDB(): Database.Database {
  const db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  db.exec(schema);

  // Check if already seeded
  const heroCount = db.prepare('SELECT COUNT(*) as count FROM hero').get() as { count: number };
  if (heroCount.count === 0) {
    seed(db);
  }

  return db;
}

function seed(db: Database.Database) {
  const insertHero = db.prepare('INSERT INTO hero (id, name, title, image) VALUES (1, ?, ?, ?)');
  insertHero.run('Om Mankar', 'B.Tech CSE Student & Full Stack Developer', '/om.jpeg');

  const insertAbout = db.prepare('INSERT INTO about (id, bio) VALUES (1, ?)');
  insertAbout.run('I am a passionate Computer Science student currently in my 2nd year of B.Tech CSE at Tulsiramji Gaikwad-Patil College of Engineering, Nagpur. I enjoy coding, solving DSA problems, and participating in hackathons. I actively take part in technical events and often work as an event coordinator. I also attended a conference at IIT Guwahati. I regularly solve DSA and coding challenges and love exploring new technologies.');

  const insertStat = db.prepare('INSERT INTO about_stats (about_id, label, value, suffix, sort_order) VALUES (1, ?, ?, ?, ?)');
  insertStat.run('Problems Solved', '50', '+', 0);
  insertStat.run('Projects Built', '5', '+', 1);
  insertStat.run('Hackathons', '3', '+', 2);

  const insertEdu = db.prepare('INSERT INTO education (institution, degree, duration, sort_order) VALUES (?, ?, ?, ?)');
  insertEdu.run('Tulsiramji Gaikwad-Patil College of Engineering, Nagpur', 'B.Tech in Computer Science & Engineering', '2025 – 2028 (Expected)', 0);
  insertEdu.run('Agnihotri School of Technology, Wardha', 'Diploma in Computer Engineering', 'Completed', 1);

  const insertSkill = db.prepare('INSERT INTO skills (name, sort_order) VALUES (?, ?)');
  const skillList = ['C / C++', 'Python', 'Java', 'JavaScript', 'Data Structures & Algorithms', 'Problem Solving', 'HTML / CSS', 'React', 'Git & GitHub', 'SQL / Databases'];
  skillList.forEach((s, i) => insertSkill.run(s, i));

  const insertProject = db.prepare('INSERT INTO projects (title, description, tech, link, sort_order) VALUES (?, ?, ?, ?, ?)');
  insertProject.run('Portfolio Website', 'A modern, animated portfolio built with React, Tailwind CSS, and Framer Motion.', 'React, Tailwind CSS, Framer Motion', '#', 0);
  insertProject.run('SEVA SATU', 'Seva Satu (Healthcare) is a platform that connects patients with doctors, online consultations, and medical resources.', 'Tailwind CSS, React, MongoDB, Node.js', '#', 1);
  insertProject.run('AI-Powered Secure File Encryption Decryption System', 'An advanced system that uses AI-driven algorithms to securely encrypt and decrypt files.', 'Python, Flask, HTML/CSS', '#', 2);
  insertProject.run('IoT-Based Smart Notice Board', 'An IoT-enabled smart notice board that displays real-time updates.', 'C++, Raspberry Pi, LED/LCD Display', '#', 3);

  const insertHack = db.prepare('INSERT INTO hackathons (name, role, description, sort_order) VALUES (?, ?, ?, ?)');
  insertHack.run('Enkryptia', 'Hackathon', 'Participated in Enkryptia Hackathon at Government Polytechnic Nagpur, a competitive event focused on building innovative and secure tech solutions using encryption, cybersecurity principles, and modern development tools.', 0);
  insertHack.run('TechAlfa', 'Hackathon', 'TechAlfa Hackathon at Priyadarshni Nagpur – Participated in this competitive hackathon, developing innovative tech solutions and gaining hands-on experience in modern technologies and problem-solving.', 1);
  insertHack.run('NEC Conference', 'Conference', 'NEC Conference at IIT Guwahati – Participated in the National Conference on Entrepreneurship, gaining insights into innovation, startups, and entrepreneurial strategies.', 2);
  insertHack.run('Head of AI-Xplore', 'Organiser', 'Head of AI-Xplore Tech Fest at TGPCET – Led the organization of the tech fest, including Hackathon, Quiz, Paper Presentations, and other technical events, ensuring smooth execution and active participation.', 3);

  const insertAch = db.prepare('INSERT INTO achievements (title, date, description, icon, sort_order) VALUES (?, ?, ?, ?, ?)');
  insertAch.run('ISTE Vice President – Agnihotri School of Technology, Wardha', '2023', 'Served as Vice President of the ISTE student chapter, leading initiatives, organizing workshops, and promoting technical activities among students.', 'users', 0);
  insertAch.run('Front-End Internship – WideshofTech, Nagpur', '2023', 'Completed a front-end development internship at WideshofTech, Nagpur, working on React projects, enhancing UI/UX skills, and contributing to real-world applications.', 'code', 1);
  insertAch.run('NCE Conference – IIT Guwahati', '2023', 'Participated in the National Conference on Entrepreneurship organized by E-Cell, IIT Guwahati, gaining insights into innovation, startups, and networking with industry leaders.', 'ribbon', 2);
  insertAch.run('Hackathon Participations', '2023 - 2024', 'Actively took part in multiple hackathons, building innovative solutions, collaborating with diverse teams, and enhancing technical and problem-solving skills.', 'medal', 3);
  insertAch.run('Campus Ambassador – EDC IIT Delhi', '2023', 'Recognized with a certificate for representing the Entrepreneurship Development Cell (EDC) of IIT Delhi, promoting initiatives, and engaging peers in innovation and entrepreneurship activities.', 'star', 4);

  const insertPhoto = db.prepare('INSERT INTO photographs (url, caption, sort_order) VALUES (?, ?, ?)');
  insertPhoto.run('/media/image copy 2.png', 'Udgam Event – IIT Guwahati', 0);
  insertPhoto.run('/media/image copy 10.png', 'TechAlfa-Hackathon', 1);
  insertPhoto.run('/media/image copy 7.png', 'Project Expo Advantage Vidarbha', 2);
  insertPhoto.run('/media/image copy 9.png', 'Enkryptia Hackathon', 3);
  insertPhoto.run('/media/image copy 8.png', 'Sava Satu Team', 4);
  insertPhoto.run('/media/image copy 6.png', 'Met Minister Dr. Pankaj Bhoyar', 5);
}
