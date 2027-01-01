INSERT INTO profiles (name, email, professional_title, bio)
VALUES
('Alex Morgan', 'alex@example.com', 'Backend Developer', 'Likes building APIs.'),
('Sam Lee', 'sam@example.com', 'Frontend Developer', 'Enjoys creating websites.'),
('Taylor Kim', 'taylor@example.com', 'Data Analyst', 'Works with data and reports.')
ON CONFLICT (email) DO NOTHING;