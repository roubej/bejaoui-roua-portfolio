# Professional Portfolio Website

A modern portfolio website built with **React**, **Node.js**, and **Express.js** to showcase professional experience, academic projects, skills, education, and contact information.

## Features

- CV-focused home page with experience, skills, education, and leadership sections
- Filterable projects showcase covering BI, ML, web, mobile, Java, Python/R, and VB.NET work
- Contact form for visitor messages
- Responsive design for desktop and mobile devices
- Clean TailwindCSS-based interface

## Tech Stack

### Frontend
- React 18
- React Router v6
- TailwindCSS
- Axios
- Vite

### Backend
- Node.js
- Express.js
- MongoDB (optional)
- Nodemailer (for email notifications)

## Installation

### 1. Clone or open the project

```bash
cd port
```

### 2. Install dependencies

```bash
npm run install-all
```

This installs dependencies for:
- Root project
- Client (React app)
- Server (Express app)

### 3. Configure environment variables

Create a `.env` file in `server/` if you want to connect MongoDB or email services.

```bash
PORT=5000
NODE_ENV=development
MONGODB_URI=your-mongodb-connection-string
EMAIL_SERVICE=gmail
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password
```

## Running the Project

### Development mode

```bash
npm run dev
```

### Client only

```bash
npm run client
```

### Server only

```bash
npm run server
```

### Production build

```bash
npm run build
```

## Project Structure

```text
port/
├── client/
│   ├── src/
│   │   ├── components/     # Navbar, Hero, Footer, ContactForm
│   │   ├── pages/          # Home, Projects, Contact
│   │   ├── styles/         # TailwindCSS setup
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
├── server/
│   ├── src/
│   │   ├── controllers/    # Project and contact logic
│   │   ├── models/         # MongoDB schemas
│   │   ├── routes/         # API routes
│   │   └── server.js       # Main server file
│   └── package.json
└── package.json            # Root package
```

## API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get a specific project
- `POST /api/projects` - Create a project
- `PUT /api/projects/:id` - Update a project
- `DELETE /api/projects/:id` - Delete a project

### Contact
- `POST /api/contact` - Submit a message
- `GET /api/contact` - Get submitted messages

### Health
- `GET /api/health` - Check server status

## Customization

Update these files to personalize the portfolio:

- `client/src/components/Hero.jsx` - Hero content and contact chips
- `client/src/pages/Home.jsx` - CV sections, skills, education, and leadership content
- `client/src/pages/Projects.jsx` - Project cards and filters
- `client/src/pages/Contact.jsx` - Contact information
- `client/src/components/Footer.jsx` - Footer details

## Pages

- **Home** (`/`): Hero section and CV overview
- **Projects** (`/projects`): Filterable project showcase
- **Contact** (`/contact`): Contact form and direct contact details

## License

MIT License - feel free to use this portfolio as a starting point.

## Author

Roua Bejaoui - Business Intelligence Analyst