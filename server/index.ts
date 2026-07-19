import express, { Request, Response } from 'express';
import cors from 'cors';
import { initDB } from './db/init.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

const db = initDB();

// ─── GET full portfolio ───
app.get('/api/portfolio', (_req: Request, res: Response) => {
  const hero = db.prepare('SELECT * FROM hero WHERE id = 1').get();
  const about = db.prepare('SELECT * FROM about WHERE id = 1').get();
  const stats = db.prepare('SELECT * FROM about_stats ORDER BY sort_order').all();
  const education = db.prepare('SELECT * FROM education ORDER BY sort_order').all();
  const skills = db.prepare('SELECT * FROM skills ORDER BY sort_order').all();
  const projects = db.prepare('SELECT * FROM projects ORDER BY sort_order').all();
  const hackathons = db.prepare('SELECT * FROM hackathons ORDER BY sort_order').all();
  const achievements = db.prepare('SELECT * FROM achievements ORDER BY sort_order').all();
  const photographs = db.prepare('SELECT * FROM photographs ORDER BY sort_order').all();

  res.json({
    hero,
    about: { ...(about as any), stats },
    education,
    skills: (skills as any[]).map((s) => s.name),
    projects,
    hackathons,
    achievements,
    photographs,
  });
});

// ─── PUT full portfolio ───
app.put('/api/portfolio', (req: Request, res: Response) => {
  const data = req.body;

  const updateAll = db.transaction(() => {
    // Hero
    db.prepare('DELETE FROM hero').run();
    db.prepare('INSERT INTO hero (id, name, title, image) VALUES (1, ?, ?, ?)').run(
      data.hero.name, data.hero.title, data.hero.image
    );

    // About
    db.prepare('DELETE FROM about_stats').run();
    db.prepare('DELETE FROM about').run();
    db.prepare('INSERT INTO about (id, bio) VALUES (1, ?)').run(data.about.bio);
    data.about.stats.forEach((s: any, i: number) => {
      db.prepare('INSERT INTO about_stats (about_id, label, value, suffix, sort_order) VALUES (1, ?, ?, ?, ?)').run(
        s.label, s.value, s.suffix, i
      );
    });

    // Education
    db.prepare('DELETE FROM education').run();
    data.education.forEach((e: any, i: number) => {
      db.prepare('INSERT INTO education (institution, degree, duration, sort_order) VALUES (?, ?, ?, ?)').run(
        e.institution, e.degree, e.duration, i
      );
    });

    // Skills
    db.prepare('DELETE FROM skills').run();
    data.skills.forEach((s: string, i: number) => {
      db.prepare('INSERT INTO skills (name, sort_order) VALUES (?, ?)').run(s, i);
    });

    // Projects
    db.prepare('DELETE FROM projects').run();
    data.projects.forEach((p: any, i: number) => {
      db.prepare('INSERT INTO projects (title, description, tech, link, sort_order) VALUES (?, ?, ?, ?, ?)').run(
        p.title, p.desc, p.tech, p.link, i
      );
    });

    // Hackathons
    db.prepare('DELETE FROM hackathons').run();
    data.hackathons.forEach((h: any, i: number) => {
      db.prepare('INSERT INTO hackathons (name, role, description, sort_order) VALUES (?, ?, ?, ?)').run(
        h.name, h.role, h.description, i
      );
    });

    // Achievements
    db.prepare('DELETE FROM achievements').run();
    data.achievements.forEach((a: any, i: number) => {
      db.prepare('INSERT INTO achievements (title, date, description, icon, sort_order) VALUES (?, ?, ?, ?, ?)').run(
        a.title, a.date, a.description, a.icon, i
      );
    });

    // Photographs
    db.prepare('DELETE FROM photographs').run();
    data.photographs.forEach((p: any, i: number) => {
      db.prepare('INSERT INTO photographs (url, caption, sort_order) VALUES (?, ?, ?)').run(
        p.url, p.caption, i
      );
    });
  });

  updateAll();
  res.json({ success: true });
});

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});
