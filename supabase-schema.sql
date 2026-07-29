-- Run this in Supabase SQL Editor (https://supabase.com/dashboard/project/dcabxaybwvmthfipopmh/sql/new)

-- Drop existing tables (so this script can be re-run safely)
DROP TABLE IF EXISTS photographs CASCADE;
DROP TABLE IF EXISTS achievements CASCADE;
DROP TABLE IF EXISTS hackathons CASCADE;
DROP TABLE IF EXISTS projects CASCADE;
DROP TABLE IF EXISTS skills CASCADE;
DROP TABLE IF EXISTS education CASCADE;
DROP TABLE IF EXISTS about_stats CASCADE;
DROP TABLE IF EXISTS about CASCADE;
DROP TABLE IF EXISTS hero CASCADE;

-- Hero section
CREATE TABLE hero (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  title TEXT NOT NULL,
  image TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
INSERT INTO hero (id, name, title, image) VALUES (1, 'Om Mankar', 'B.Tech CSE Student & Full Stack Developer', '/om.jpeg');

-- About
CREATE TABLE about (
  id SERIAL PRIMARY KEY,
  bio TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
INSERT INTO about (id, bio) VALUES (1, 'I am a passionate Computer Science student currently in my 2nd year of B.Tech CSE at Tulsiramji Gaikwad-Patil College of Engineering, Nagpur. I enjoy coding, solving DSA problems, and participating in hackathons. I actively take part in technical events and often work as an event coordinator. I also attended a conference at IIT Guwahati. I regularly solve DSA and coding challenges and love exploring new technologies.');

-- About stats
CREATE TABLE about_stats (
  id SERIAL PRIMARY KEY,
  about_id INTEGER REFERENCES about(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  value TEXT NOT NULL,
  suffix TEXT DEFAULT '',
  sort_order INTEGER DEFAULT 0
);
INSERT INTO about_stats (about_id, label, value, suffix, sort_order) VALUES
  (1, 'Problems Solved', '50', '+', 0),
  (1, 'Projects Built', '5', '+', 1),
  (1, 'Hackathons', '3', '+', 2);

-- Education
CREATE TABLE education (
  id SERIAL PRIMARY KEY,
  institution TEXT NOT NULL,
  degree TEXT NOT NULL,
  duration TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0
);
INSERT INTO education (institution, degree, duration, sort_order) VALUES
  ('Tulsiramji Gaikwad-Patil College of Engineering, Nagpur', 'B.Tech in Computer Science & Engineering', '2025 – 2028 (Expected)', 0),
  ('Agnihotri School of Technology, Wardha', 'Diploma in Computer Engineering', 'Completed', 1);

-- Skills
CREATE TABLE skills (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  sort_order INTEGER DEFAULT 0
);
INSERT INTO skills (name, sort_order) VALUES
  ('C / C++', 0), ('Python', 1), ('Java', 2), ('JavaScript', 3),
  ('Data Structures & Algorithms', 4), ('Problem Solving', 5), ('HTML / CSS', 6),
  ('React', 7), ('Git & GitHub', 8), ('SQL / Databases', 9);

-- Projects
CREATE TABLE projects (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT,
  tech TEXT,
  link TEXT,
  sort_order INTEGER DEFAULT 0
);
INSERT INTO projects (title, description, tech, link, sort_order) VALUES
  ('Portfolio Website', 'A modern, animated portfolio built with React, Tailwind CSS, and Framer Motion.', 'React, Tailwind CSS, Framer Motion', '#', 0),
  ('SEVA SATU', 'Seva Satu (Healthcare) is a platform that connects patients with doctors, online consultations, and medical resources.', 'Tailwind CSS, React, MongoDB, Node.js', '#', 1),
  ('AI-Powered Secure File Encryption Decryption System', 'An advanced system that uses AI-driven algorithms to securely encrypt and decrypt files.', 'Python, Flask, HTML/CSS', '#', 2),
  ('IoT-Based Smart Notice Board', 'An IoT-enabled smart notice board that displays real-time updates.', 'C++, Raspberry Pi, LED/LCD Display', '#', 3);

-- Hackathons
CREATE TABLE hackathons (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT,
  description TEXT,
  sort_order INTEGER DEFAULT 0
);
INSERT INTO hackathons (name, role, description, sort_order) VALUES
  ('Enkryptia', 'Hackathon', 'Participated in Enkryptia Hackathon at Government Polytechnic Nagpur, a competitive event focused on building innovative and secure tech solutions using encryption, cybersecurity principles, and modern development tools.', 0),
  ('TechAlfa', 'Hackathon', 'TechAlfa Hackathon at Priyadarshni Nagpur – Participated in this competitive hackathon, developing innovative tech solutions and gaining hands-on experience in modern technologies and problem-solving.', 1),
  ('NEC Conference', 'Conference', 'NEC Conference at IIT Guwahati – Participated in the National Conference on Entrepreneurship, gaining insights into innovation, startups, and entrepreneurial strategies.', 2),
  ('Head of AI-Xplore', 'Organiser', 'Head of AI-Xplore Tech Fest at TGPCET – Led the organization of the tech fest, including Hackathon, Quiz, Paper Presentations, and other technical events, ensuring smooth execution and active participation.', 3);

-- Achievements
CREATE TABLE achievements (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  date TEXT,
  description TEXT,
  icon TEXT DEFAULT 'star',
  sort_order INTEGER DEFAULT 0
);
INSERT INTO achievements (title, date, description, icon, sort_order) VALUES
  ('ISTE Vice President – Agnihotri School of Technology, Wardha', '2023', 'Served as Vice President of the ISTE student chapter, leading initiatives, organizing workshops, and promoting technical activities among students.', 'users', 0),
  ('Front-End Internship – WideshofTech, Nagpur', '2023', 'Completed a front-end development internship at WideshofTech, Nagpur, working on React projects, enhancing UI/UX skills, and contributing to real-world applications.', 'code', 1),
  ('NCE Conference – IIT Guwahati', '2023', 'Participated in the National Conference on Entrepreneurship organized by E-Cell, IIT Guwahati, gaining insights into innovation, startups, and networking with industry leaders.', 'ribbon', 2),
  ('Hackathon Participations', '2023 - 2024', 'Actively took part in multiple hackathons, building innovative solutions, collaborating with diverse teams, and enhancing technical and problem-solving skills.', 'medal', 3),
  ('Campus Ambassador – EDC IIT Delhi', '2023', 'Recognized with a certificate for representing the Entrepreneurship Development Cell (EDC) of IIT Delhi, promoting initiatives, and engaging peers in innovation and entrepreneurship activities.', 'star', 4);

-- Photographs
CREATE TABLE photographs (
  id SERIAL PRIMARY KEY,
  url TEXT NOT NULL,
  caption TEXT,
  sort_order INTEGER DEFAULT 0
);
INSERT INTO photographs (url, caption, sort_order) VALUES
  ('/media/image copy 2.png', 'Udgam Event – IIT Guwahati', 0),
  ('/media/image copy 10.png', 'TechAlfa-Hackathon', 1),
  ('/media/image copy 7.png', 'Project Expo Advantage Vidarbha', 2),
  ('/media/image copy 9.png', 'Enkryptia Hackathon', 3),
  ('/media/image copy 8.png', 'Sava Satu Team', 4),
  ('/media/image copy 6.png', 'Met Minister Dr. Pankaj Bhoyar', 5);

-- RLS: Allow public read access
ALTER TABLE hero ENABLE ROW LEVEL SECURITY;
ALTER TABLE about ENABLE ROW LEVEL SECURITY;
ALTER TABLE about_stats ENABLE ROW LEVEL SECURITY;
ALTER TABLE education ENABLE ROW LEVEL SECURITY;
ALTER TABLE skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE hackathons ENABLE ROW LEVEL SECURITY;
ALTER TABLE achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE photographs ENABLE ROW LEVEL SECURITY;

-- Public can SELECT (read) everything
CREATE POLICY "Public read access" ON hero FOR SELECT USING (true);
CREATE POLICY "Public read access" ON about FOR SELECT USING (true);
CREATE POLICY "Public read access" ON about_stats FOR SELECT USING (true);
CREATE POLICY "Public read access" ON education FOR SELECT USING (true);
CREATE POLICY "Public read access" ON skills FOR SELECT USING (true);
CREATE POLICY "Public read access" ON projects FOR SELECT USING (true);
CREATE POLICY "Public read access" ON hackathons FOR SELECT USING (true);
CREATE POLICY "Public read access" ON achievements FOR SELECT USING (true);
CREATE POLICY "Public read access" ON photographs FOR SELECT USING (true);

-- Admin access via Supabase Auth (authenticated users can write)
CREATE POLICY "Authenticated full access" ON hero FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated full access" ON about FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated full access" ON about_stats FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated full access" ON education FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated full access" ON skills FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated full access" ON projects FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated full access" ON hackathons FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated full access" ON achievements FOR ALL USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated full access" ON photographs FOR ALL USING (auth.role() = 'authenticated');

-- Create an admin user in Supabase Dashboard: Authentication > Users > Add User
-- Use email: admin@yourportfolio.com with a strong password
