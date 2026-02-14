# 🚀 Modern MERN Portfolio

A stunning, modern portfolio website built with the MERN stack (MongoDB, Express, React, Node.js) featuring premium animations, glassmorphism effects, and a beautiful gradient color scheme.

## ✨ Features

- **Modern Design**: Premium UI with glassmorphism, vibrant gradients, and smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **MERN Stack**: Full-stack application with MongoDB, Express, React, and Node.js
- **Animated**: Beautiful animations powered by Framer Motion
- **Contact Form**: Functional contact form with MongoDB storage
- **Projects Showcase**: Dynamic project display with filtering
- **Coding Profiles**: Integration with LeetCode, CodeChef, and Codeforces
- **SEO Optimized**: Proper meta tags and semantic HTML

## 🛠️ Technologies Used

### Frontend
- React 18
- Framer Motion (animations)
- React Router
- Axios
- React Icons
- React Toastify
- React Intersection Observer

### Backend
- Node.js
- Express.js
- MongoDB (with Mongoose)
- CORS
- dotenv

## 📦 Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (installed and running locally)

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Make sure MongoDB is running on your system:
```bash
# On Windows (if MongoDB is installed as a service, it should be running automatically)
# Otherwise, start it with:
mongod
```

4. Seed the database with sample projects:
```bash
node seedData.js
```

5. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Open a new terminal and navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## 🚀 Production Deployment

### Quick Start
This portfolio is production-ready! See our detailed guides:
- **[Full Deployment Guide](DEPLOYMENT_GUIDE.md)** - Complete step-by-step instructions
- **[Production Checklist](PRODUCTION_CHECKLIST.md)** - Quick checklist for deployment

### Deployment Stack (Recommended)
- **Frontend**: Vercel or Netlify (Free)
- **Backend**: Render or Railway (Free tier available)
- **Database**: MongoDB Atlas (Free M0 cluster)

### Quick Deploy Steps
1. **Setup MongoDB Atlas** - Create cluster and get connection string
2. **Deploy Backend** - Push to GitHub, deploy on Render with environment variables
3. **Deploy Frontend** - Push to GitHub, deploy on Vercel with API URL
4. **Test Everything** - Verify all endpoints and features work

### Environment Variables

**Backend (.env):**
```env
PORT=5000
NODE_ENV=production
MONGODB_URI=your_mongodb_atlas_uri
FRONTEND_URL=your_deployed_frontend_url
```

**Frontend (.env.production):**
```env
REACT_APP_API_URL=your_deployed_backend_url/api
```

**📖 For detailed instructions, see [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md)**

## 🎨 Design Features

### Color Palette
- **Primary Gradient**: Purple to Deep Purple (#667eea → #764ba2)
- **Accent Gradient**: Cyan to Bright Cyan (#4facfe → #00f2fe)
- **Success Gradient**: Green to Cyan (#43e97b → #38f9d7)
- **Dark Theme**: Deep navy backgrounds with subtle gradients

### Key Design Elements
- **Glassmorphism**: Frosted glass effect on cards and components
- **Gradient Text**: Eye-catching gradient text for headings
- **Smooth Animations**: Scroll-triggered and hover animations
- **Floating Elements**: Animated floating tech badges
- **Progress Bars**: Animated skill progress indicators
- **Hover Effects**: Interactive hover states on all clickable elements

## 📁 Project Structure

```
Portfolio/
├── backend/
│   ├── models/
│   │   ├── Contact.js
│   │   └── Project.js
│   ├── routes/
│   │   ├── contact.js
│   │   └── projects.js
│   ├── .env
│   ├── package.json
│   ├── seedData.js
│   └── server.js
├── frontend/
│   ├── public/
│   │   ├── index.html
│   │   ├── manifest.json
│   │   ├── Rishi.jpeg
│   │   └── Rishi_Resume.pdf
│   ├── src/
│   │   ├── components/
│   │   │   ├── About/
│   │   │   ├── Contact/
│   │   │   ├── Footer/
│   │   │   ├── Hero/
│   │   │   ├── Navbar/
│   │   │   ├── Projects/
│   │   │   ├── Resume/
│   │   │   ├── ScrollProgress/
│   │   │   ├── Skills/
│   │   │   └── Typewriter/
│   │   ├── utils/
│   │   │   └── api.js
│   │   ├── App.js
│   │   ├── index.css
│   │   └── index.js
│   ├── .env
│   └── package.json
├── README.md
└── start.bat
```

## 🚀 Deployment

### Backend Deployment (Example: Render, Railway, or Heroku)
1. Update MongoDB URI in `.env` to your production MongoDB instance (MongoDB Atlas recommended)
2. Deploy the backend folder to your hosting service
3. Set environment variables in the hosting platform

### Frontend Deployment (Example: Vercel or Netlify)
1. Update `REACT_APP_API_URL` in `.env` to your production backend URL
2. Build the React app: `npm run build`
3. Deploy the `build` folder to your hosting service

## 📝 Customization

### Update Your Information

1. **Personal Details**: Update in `frontend/src/components/Hero/Hero.js` and other components
2. **Social Links**: Update URLs in all components that display social links
3. **Projects**: Add/edit projects through the API or directly in MongoDB
4. **Skills**: Update in `frontend/src/components/Skills/Skills.js`
5. **Email**: Update contact email in `frontend/src/components/Contact/Contact.js` and `frontend/src/components/Footer/Footer.js`

### Add New Projects

You can add projects by making a POST request to `/api/projects` or by using the seed script as a reference.

## 🔧 API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/featured` - Get featured projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create new project
- `PATCH /api/projects/:id` - Update project
- `DELETE /api/projects/:id` - Delete project

### Contact
- `GET /api/contact` - Get all contact messages
- `POST /api/contact` - Create new contact message
- `PATCH /api/contact/:id` - Update contact status
- `DELETE /api/contact/:id` - Delete contact message

### Health
- `GET /api/health` - Check server health

## 🎯 Features to Add (Future Enhancements)

- [ ] Blog section
- [ ] Admin dashboard for managing projects
- [ ] Dark/Light mode toggle
- [ ] Analytics integration
- [ ] Testimonials section
- [ ] Photo gallery
- [ ] Resume download feature
- [ ] Live chat integration

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Rishi Diwakar**
- LinkedIn: [Rishi Diwakar](https://www.linkedin.com/in/rishi-diwakar-a87b86263/)
- GitHub: [@rishi925-eng](https://github.com/rishi925-eng)
- LeetCode: [@rishi925](https://leetcode.com/u/rishi925/)
- CodeChef: [@rishi_925](https://www.codechef.com/users/rishi_925)
- Codeforces: [@rishi925](https://codeforces.com/profile/rishi925)

## 🙏 Acknowledgments

- Design inspiration from modern portfolio trends
- Icons from React Icons
- Animations powered by Framer Motion
- Images from Unsplash

---

Made with ❤️ by Rishi Diwakar
