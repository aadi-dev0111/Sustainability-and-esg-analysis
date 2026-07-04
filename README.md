# Sustainability and ESG Analysis of a Top Indian Company

Full-stack MCA project based on ESG analysis of Reliance Industries Limited.

## Tech Stack
- Frontend: React.js, HTML, CSS, JavaScript, Recharts, Axios
- Backend: Node.js, Express.js
- Database: MySQL / SQL
- Server tools: XAMPP, Apache, phpMyAdmin

## Advanced Features Added
1. Advanced ESG analytics dashboard
2. Automatic ESG score calculator from database KPI values
3. ESG benchmark comparison module
4. Admin comparison CRUD
5. User feedback module
6. Admin feedback viewer
7. Admin audit logs table
8. CSV export for admin records
9. User report download as TXT
10. User report download as JSON
11. Browser print / Save as PDF report option
12. Dark / Light theme toggle
13. Search and filter in report dashboard
14. Recharts-based bar and radar charts
15. Better error handling and no blank page fallback

## Default Login
Admin:
- Email: admin@esg.com
- Password: admin123

User:
- Email: user@esg.com
- Password: user123

## Database Setup with XAMPP
1. Open XAMPP Control Panel.
2. Start Apache and MySQL.
3. Open browser: http://localhost/phpmyadmin
4. Click New and create database: esg_analysis_db
5. Select esg_analysis_db.
6. Click Import.
7. Import file: database/esg_analysis_db.sql
8. Click Go.

## Backend Setup
Open terminal:

```bash
cd backend
npm install
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

If nodemon error comes, run:

```bash
node server.js
```

## Frontend Setup
Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Important
Keep three things running together:
- XAMPP MySQL
- Backend terminal
- Frontend terminal

## API Routes
Main CRUD:
- /api/company
- /api/environment
- /api/social
- /api/governance
- /api/ratings
- /api/challenges
- /api/future-strategy
- /api/reports

Advanced:
- /api/analytics/summary
- /api/comparison
- /api/feedback
- /api/audit-logs
- /api/brsr-scores


## New Photo + BRSR/ESG Dashboard Tool Upgrade
This upgraded version removes the old Requirements page and adds a BRSR/ESG dashboard tool MVP. It also includes copyright-safe ESG visual assets inside:

```text
frontend/public/assets/
```

Added pages:
- `/gallery` - all ESG project photos/illustrations
- `/brsr-tool` - BRSR/ESG dashboard tool with GRI/SASB/BRSR framework selection, company data input, auto ESG score calculation and CSV export

Major visual assets added:
- Hero ESG image
- Company overview image
- Environmental performance image
- Social responsibility image
- Governance ethics image
- ESG ratings image
- Future outlook image
- BRSR/ESG dashboard tool image

Run again after extracting:

```bash
cd backend
npm install
npm run dev
```

```bash
cd frontend
npm install
npm run dev
```
