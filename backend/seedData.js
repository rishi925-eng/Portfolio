const mongoose = require('mongoose');
const Project = require('./models/Project');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
})
    .then(() => console.log('✅ MongoDB Connected'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));

const sampleProjects = [
    {
        title: 'CodeSphere — Real-time Collaborative Code Interview Platform',
        description: 'Engineered a full-stack real-time collaborative code editor with WebSocket-based communication and implemented secure API integration with JWT authentication and optimized backend queries, supporting concurrent users with p50ms latency response times for room-based session management supporting concurrent users.',
        technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Socket.IO', 'MongoDB', 'WebRTC', 'REST APIs', 'Tailwind CSS'],
        githubUrl: 'https://github.com/rishi925-eng/CodeSphere',
        liveUrl: null,
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800',
        featured: true,
        order: 1
    },
    {
        title: 'CollabSpace — Scalable Real-Time Collaborative Workspace',
        description: 'Built a real-time collaborative WebSocket platform supporting 50+ concurrent users with p50ms latency. Implemented custom Operational Transformation algorithm for conflict-free real-time editing. Improved scalability using Redis Pub/Sub, event-driven architecture, and container-ized deployment with Docker.',
        technologies: ['Node.js', 'Next.js', 'PostgreSQL', 'Redis', 'WebSocket', 'Docker', 'Microservices'],
        githubUrl: 'https://github.com/rishi925-eng/CollabSpace',
        liveUrl: null,
        image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800',
        featured: true,
        order: 2
    },
    {
        title: 'Gemini AI Clone — AI Chatbot Web Application',
        description: 'Developed a document-based chatbot with secure API integration and global state management using React. Implemented chat history persistence and optimized frontend rendering for smooth real-time interaction.',
        technologies: ['React', 'Gemini API', 'Context API', 'REST Integration'],
        githubUrl: 'https://github.com/rishi925-eng/Gemini-clone',
        liveUrl: 'https://gemini-clone-six-orpin.vercel.app/',
        image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800',
        featured: true,
        order: 3
    }
];

async function seedDatabase() {
    try {
        // Clear existing projects
        await Project.deleteMany({});
        console.log('🗑️  Cleared existing projects');

        // Insert sample projects
        await Project.insertMany(sampleProjects);
        console.log('✅ Sample projects added successfully!');

        mongoose.connection.close();
        console.log('👋 Database connection closed');
    } catch (error) {
        console.error('❌ Error seeding database:', error);
        mongoose.connection.close();
    }
}

seedDatabase();
