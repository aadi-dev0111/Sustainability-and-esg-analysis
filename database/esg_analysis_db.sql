CREATE DATABASE IF NOT EXISTS esg_analysis_db;
USE esg_analysis_db;

DROP TABLE IF EXISTS audit_logs;
DROP TABLE IF EXISTS brsr_scores;
DROP TABLE IF EXISTS feedback;
DROP TABLE IF EXISTS esg_comparison;
DROP TABLE IF EXISTS reports;
DROP TABLE IF EXISTS future_strategy;
DROP TABLE IF EXISTS challenges_opportunities;
DROP TABLE IF EXISTS esg_ratings;
DROP TABLE IF EXISTS governance_data;
DROP TABLE IF EXISTS social_data;
DROP TABLE IF EXISTS environmental_data;
DROP TABLE IF EXISTS companies;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin','user') DEFAULT 'user',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE companies (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_name VARCHAR(150) NOT NULL,
  industry_sector VARCHAR(255) NOT NULL,
  market_position VARCHAR(255) NOT NULL,
  business_segments TEXT NOT NULL,
  description TEXT NOT NULL
);

CREATE TABLE environmental_data (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT NOT NULL,
  emission_target VARCHAR(255) NOT NULL,
  renewable_energy VARCHAR(255) NOT NULL,
  water_conservation VARCHAR(255) NOT NULL,
  waste_management VARCHAR(255) NOT NULL,
  circular_economy TEXT NOT NULL,
  net_zero_target VARCHAR(255) NOT NULL,
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

CREATE TABLE social_data (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT NOT NULL,
  employee_welfare TEXT NOT NULL,
  diversity TEXT NOT NULL,
  community_development TEXT NOT NULL,
  health_safety TEXT NOT NULL,
  supply_chain_ethics TEXT NOT NULL,
  stakeholder_engagement TEXT NOT NULL,
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

CREATE TABLE governance_data (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT NOT NULL,
  board_composition TEXT NOT NULL,
  executive_compensation TEXT NOT NULL,
  risk_management TEXT NOT NULL,
  compliance_ethics TEXT NOT NULL,
  transparency_disclosure TEXT NOT NULL,
  anti_corruption_policy TEXT NOT NULL,
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

CREATE TABLE esg_ratings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT NOT NULL,
  msci_rating VARCHAR(100) NOT NULL,
  sustainalytics_rating VARCHAR(100) NOT NULL,
  sp_global_score VARCHAR(100) NOT NULL,
  awards TEXT NOT NULL,
  recognition TEXT NOT NULL,
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

CREATE TABLE challenges_opportunities (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT NOT NULL,
  challenges TEXT NOT NULL,
  opportunities TEXT NOT NULL,
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

CREATE TABLE future_strategy (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT NOT NULL,
  net_zero_plan TEXT NOT NULL,
  green_energy_plan TEXT NOT NULL,
  technology_plan TEXT NOT NULL,
  collaboration_plan TEXT NOT NULL,
  sustainable_growth_plan TEXT NOT NULL,
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

CREATE TABLE reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_id INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  summary TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (company_id) REFERENCES companies(id) ON DELETE CASCADE
);

CREATE TABLE esg_comparison (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_name VARCHAR(150) NOT NULL,
  environment_score INT NOT NULL,
  social_score INT NOT NULL,
  governance_score INT NOT NULL,
  overall_score INT NOT NULL,
  remarks TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE feedback (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(120) NOT NULL,
  message TEXT NOT NULL,
  rating INT DEFAULT 5,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE audit_logs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  action VARCHAR(50) NOT NULL,
  module_name VARCHAR(100) NOT NULL,
  details TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
);

CREATE TABLE brsr_scores (
  id INT AUTO_INCREMENT PRIMARY KEY,
  company_name VARCHAR(150) NOT NULL,
  framework ENUM('BRSR','GRI','SASB') DEFAULT 'BRSR',
  environmental_score INT NOT NULL,
  social_score INT NOT NULL,
  governance_score INT NOT NULL,
  overall_score INT NOT NULL,
  score_band VARCHAR(50),
  input_data JSON NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO users(name,email,password,role) VALUES
('Admin','admin@esg.com','admin123','admin'),
('User','user@esg.com','user123','user');

INSERT INTO companies(company_name, industry_sector, market_position, business_segments, description) VALUES
('Reliance Industries Limited', 'Energy, petrochemicals, retail, digital services, and new energy', 'One of India’s largest diversified conglomerates with dominant positions in its core segments.', 'Oil to Chemicals, Jio Platforms, Reliance Retail, New Energy and Materials', 'Reliance Industries Limited is analyzed in this project to understand Environmental, Social and Governance practices, sustainability initiatives, challenges, opportunities and future strategies.');

INSERT INTO environmental_data(company_id, emission_target, renewable_energy, water_conservation, waste_management, circular_economy, net_zero_target) VALUES
(1, '50% reduction in net carbon emissions intensity by 2030', '36% renewable energy integration through solar and wind initiatives', '28% reduction in freshwater consumption through recycling and rainwater harvesting', '95% operational waste recycled, reused or co-processed', 'Focus on converting waste into valuable resources and improving product lifecycle efficiency.', 'Achieving net-zero carbon target by 2040');

INSERT INTO social_data(company_id, employee_welfare, diversity, community_development, health_safety, supply_chain_ethics, stakeholder_engagement) VALUES
(1, 'Employee welfare programs support workplace wellbeing, skill development and safety culture.', 'Diversity and inclusion initiatives encourage equal opportunity and inclusive work environment.', 'Community development initiatives focus on education, healthcare, infrastructure and rural support.', 'Strong health and safety standards protect workers, contractors and operational sites.', 'Supply chain ethics promotes fair labor practices, ethical sourcing and environmental responsibility.', 'Regular stakeholder engagement improves transparency, feedback and shared value creation.');

INSERT INTO governance_data(company_id, board_composition, executive_compensation, risk_management, compliance_ethics, transparency_disclosure, anti_corruption_policy) VALUES
(1, 'Board includes experienced and independent leadership for strategic oversight.', 'Executive compensation is linked with long-term performance and responsible growth.', 'Risk management framework identifies and monitors financial, operational, climate and ESG risks.', 'Compliance and ethics programs include code of conduct and regular awareness practices.', 'Transparent disclosure supports accountability toward shareholders and stakeholders.', 'Anti-corruption policy promotes ethical conduct and responsible corporate behavior.');

INSERT INTO esg_ratings(company_id, msci_rating, sustainalytics_rating, sp_global_score, awards, recognition) VALUES
(1, 'AAA Rating', 'Low ESG Risk', 'Top quartile ESG performance', 'Global ESG Excellence Award, Green Company of the Year', 'Recognized for sustainability leadership, green initiatives and diversity practices.');

INSERT INTO challenges_opportunities(company_id, challenges, opportunities) VALUES
(1, 'Energy transition, balancing growth and sustainability, supply chain vulnerabilities, evolving ESG regulations.', 'Green energy leadership, circular economy innovation, sustainable technology development, enhanced brand value and responsible investment.');

INSERT INTO future_strategy(company_id, net_zero_plan, green_energy_plan, technology_plan, collaboration_plan, sustainable_growth_plan) VALUES
(1, 'Accelerate decarbonization across operations and target net-zero by 2040.', 'Scale solar, wind and green hydrogen investments for cleaner energy growth.', 'Use AI, IoT and analytics to optimize resource efficiency and sustainability monitoring.', 'Partner with stakeholders, suppliers and communities to co-create sustainable solutions.', 'Integrate ESG into business strategy to deliver resilient growth and stakeholder value.');

INSERT INTO reports(company_id, title, summary) VALUES
(1, 'RIL ESG Summary Report', 'Reliance Industries Limited demonstrates a holistic ESG approach through environmental targets, social initiatives, governance practices, ratings, and future green energy strategies.');


INSERT INTO esg_comparison(company_name, environment_score, social_score, governance_score, overall_score, remarks) VALUES
('Reliance Industries Limited', 82, 78, 84, 81, 'Strong ESG direction with major green energy plans and governance focus.'),
('Industry Benchmark', 70, 72, 75, 72, 'Benchmark values for comparison in dashboard.'),
('Best Practice Target', 90, 88, 92, 90, 'Aspirational score used to show improvement scope.');

INSERT INTO feedback(name,email,message,rating) VALUES
('Project Evaluator','evaluator@example.com','Dashboard is useful for understanding ESG data visually.',5);

INSERT INTO audit_logs(user_id, action, module_name, details) VALUES
(1,'SYSTEM','database','Initial advanced ESG project data inserted.');

INSERT INTO brsr_scores(company_name, framework, environmental_score, social_score, governance_score, overall_score, score_band, input_data) VALUES
('Reliance Industries Limited','BRSR',82,79,85,82,'Excellent', JSON_OBJECT('emissions',50,'renewable',36,'water',28,'waste',95));
