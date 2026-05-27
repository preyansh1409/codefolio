require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./models/User');
const Project = require('./models/Project');

const seedPortfolios = async () => {
  try {
    console.log('Connecting to MongoDB Atlas...');
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected! Seeding database...');

    // 1. Clean up existing seeded portfolios to enable safe re-runs
    const seedUsernames = ['minimalist', 'cyberpunk', 'corporate'];
    
    for (const username of seedUsernames) {
      const user = await User.findOne({ username });
      if (user) {
        console.log(`Cleaning up existing seed user: ${username}`);
        await Project.deleteMany({ user: user._id });
        await User.deleteOne({ _id: user._id });
      }
    }

    // 2. Create Minimalist Portfolio
    console.log('Creating Minimalist Portfolio user...');
    const minimalistUser = await User.create({
      name: 'Minami SL',
      email: 'minimalist@codespace.dev',
      password: 'password123',
      username: 'minimalist',
      profileImage: '/indian_developer.png',
      tagline: 'Frontend Architect & Designer',
      bio: 'Designing clean, high-performance web systems. Obsessed with elegant typography, minimalist visual design systems, and fluid micro-animations.',
      location: 'Bangalore, India',
      selectedTemplate: 'minimal-apple',
      isPublished: true,
      skills: {
        frontend: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Vue 3'],
        backend: ['Node.js', 'Python', 'Django', 'FastAPI', 'Express'],
        database: ['PostgreSQL', 'MongoDB', 'Redis', 'Supabase'],
        devops: ['AWS', 'Docker', 'GitHub Actions', 'Vercel'],
        mobile: ['React Native', 'Expo', 'Flutter'],
        ai: ['LangChain', 'OpenAI API', 'RAG', 'Vector DBs']
      }
    });

    console.log('Creating Minimalist Portfolio projects...');
    await Project.create([
      {
        user: minimalistUser._id,
        title: 'PayFlow India',
        description: 'A UPI-integrated payment dashboard for small businesses in tier-2 cities. Processes ₹2Cr+ in monthly transactions with real-time reconciliation.',
        techStack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Razorpay'],
        githubUrl: 'https://github.com/aidenvance/payflow',
        liveUrl: 'https://payflow.codespace.dev',
        image: '',
        order: 1
      },
      {
        user: minimalistUser._id,
        title: 'VidyaPath LMS',
        description: 'Multilingual learning platform serving 15,000+ students across rural Karnataka. Supports offline-first content delivery via service workers.',
        techStack: ['React', 'Node.js', 'MongoDB', 'PWA'],
        githubUrl: 'https://github.com/aidenvance/vidyapath',
        liveUrl: 'https://vidyapath.codespace.dev',
        image: '',
        order: 2
      },
      {
        user: minimalistUser._id,
        title: 'DocSeva AI',
        description: 'Government document assistant that helps citizens understand bureaucratic forms in local languages. Reduced form rejection rates by 68%.',
        techStack: ['Python', 'LangChain', 'Streamlit', 'AWS'],
        githubUrl: 'https://github.com/aidenvance/docseva',
        liveUrl: 'https://docseva.codespace.dev',
        image: '',
        order: 3
      },
      {
        user: minimalistUser._id,
        title: 'KhādiKart',
        description: 'Artisan marketplace connecting handloom weavers directly to global buyers. Built custom inventory and logistics management from scratch.',
        techStack: ['Vue 3', 'Django', 'Redis', 'Stripe'],
        githubUrl: 'https://github.com/aidenvance/khadikart',
        liveUrl: 'https://khadikart.codespace.dev',
        image: '',
        order: 4
      },
      {
        user: minimalistUser._id,
        title: 'AyurTrack',
        description: 'Ayurveda-based wellness app with personalized dosha tracking, consultation booking, and herb remedy guides for urban professionals.',
        techStack: ['React Native', 'Expo', 'Supabase', 'OpenAI'],
        githubUrl: 'https://github.com/aidenvance/ayurtrack',
        liveUrl: 'https://ayurtrack.codespace.dev',
        image: '',
        order: 5
      },
      {
        user: minimalistUser._id,
        title: 'BharatAPI Kit',
        description: 'Open-source SDK wrapping India-specific APIs — Aadhaar, DigiLocker, PAN verification — into one clean developer interface. 800+ GitHub stars.',
        techStack: ['TypeScript', 'Node.js', 'Jest', 'npm'],
        githubUrl: 'https://github.com/aidenvance/bharatapi',
        liveUrl: 'https://bharatapi.codespace.dev',
        image: '',
        order: 6
      }
    ]);

    // 3. Create Cyberpunk Portfolio
    console.log('Creating Cyberpunk Portfolio user...');
    const cyberpunkUser = await User.create({
      name: 'Zero Cool',
      email: 'cyberpunk@codespace.dev',
      password: 'password123',
      username: 'cyberpunk',
      tagline: 'Technical Operations & Neural Grid Specialist',
      bio: 'Pioneering cybersecurity relays, secure modular endpoints, and next-gen hardware architectures. System execution operations active.',
      location: 'Neo-Tokyo, Grid Section 9',
      selectedTemplate: 'cyberpunk-neon',
      isPublished: true,
      skills: {
        frontend: ['React', 'WebGL', 'Three.js'],
        backend: ['Node.js', 'Go', 'Rust'],
        database: ['Redis', 'Cassandra'],
        devops: ['Linux', 'Docker', 'Kubernetes'],
        security: ['Zero Trust Architecture', 'eBPF Shielding', 'Quantum Cryptography']
      }
    });

    console.log('Creating Cyberpunk Portfolio projects...');
    await Project.create([
      {
        user: cyberpunkUser._id,
        title: 'Neon Netrunner Shell',
        description: 'Monospace terminal shell emulator with dynamic matrix raining code overlays, customized color themes, and full WebSSH secure client capability.',
        techStack: ['WebGL', 'Rust', 'React'],
        githubUrl: 'https://github.com/zerocool/netrunner-shell',
        liveUrl: 'https://netrunner.codespace.dev',
        image: '',
        order: 1
      },
      {
        user: cyberpunkUser._id,
        title: 'Spectre Relay',
        description: 'Encrypted data routing grid providing secure telemetry tunnels across public decentralized nodes. Fully hardened against packet capture and tampering.',
        techStack: ['Go', 'Docker', 'Kubernetes'],
        githubUrl: 'https://github.com/zerocool/spectre-relay',
        liveUrl: 'https://spectre.codespace.dev',
        image: '',
        order: 2
      },
      {
        user: cyberpunkUser._id,
        title: 'Aegis Core Firewall',
        description: 'Zero-trust network layer packet inspection firewall operating at kernel level with real-time AI-based intrusion detection telemetry logs.',
        techStack: ['C++', 'eBPF', 'Linux'],
        githubUrl: 'https://github.com/zerocool/aegis-firewall',
        liveUrl: 'https://aegis.codespace.dev',
        image: '',
        order: 3
      },
      {
        user: cyberpunkUser._id,
        title: 'Neural Interface Grid',
        description: 'High-bandwidth neural telemetry capture suite translating brain waves into active modular terminal execution threads and WebGL charts.',
        techStack: ['Python', 'TensorFlow', 'WebGL'],
        githubUrl: 'https://github.com/zerocool/neural-grid',
        liveUrl: 'https://neural.codespace.dev',
        image: '',
        order: 4
      },
      {
        user: cyberpunkUser._id,
        title: 'Spectre Relay Quantum',
        description: 'Peer-to-peer secure communication protocol utilizing dynamic quantum-safe key exchanges across unstable decentralized public network segments.',
        techStack: ['Rust', 'WebRTC', 'WASM'],
        githubUrl: 'https://github.com/zerocool/quantum-relay',
        liveUrl: 'https://quantum.codespace.dev',
        image: '',
        order: 5
      },
      {
        user: cyberpunkUser._id,
        title: 'Overdrive Edge Cluster',
        description: 'Automated load-balancer orchestrating parallel deep neural model inference scaling dynamically across decentralized edge computing rigs.',
        techStack: ['Docker', 'Kubernetes', 'CUDA'],
        githubUrl: 'https://github.com/zerocool/overdrive-cluster',
        liveUrl: 'https://overdrive.codespace.dev',
        image: '',
        order: 6
      }
    ]);

    // 4. Create Corporate CA Portfolio
    console.log('Creating Corporate CA Portfolio user...');
    const corporateUser = await User.create({
      name: 'Sharma & Associates',
      email: 'patelpreyansh1409@gmail.com',
      password: '14092004',
      username: 'corporate',
      profileImage: '/indian_developer.png',
      tagline: 'Chartered Accountants · Ahmedabad',
      bio: 'Over 25 years of delivering audit, taxation, and strategic advisory excellence to businesses and families across Gujarat and India.',
      location: '304, Sakar-VII, Nehru Bridge Corner, Ashram Road, Ahmedabad — 380 009',
      selectedTemplate: 'corporate-ca',
      isPublished: true,
      skills: {
        frontend: ['GST registration', 'GSTR filing', 'Departmental audits', 'ITC reconciliation', 'Customs advisory'],
        backend: ['Income tax planning', 'ITR filing', 'Scrutiny assessments', 'Appeals Tribunal representation'],
        database: ['Statutory Audit', 'Bank audits', 'Internal Audit', 'IFC testing', 'Management reporting'],
        devops: ['Project reports', 'Valuations', 'FEMA advisory', 'M&A due diligence', 'Financial projections']
      }
    });

    console.log('Creating Corporate CA Portfolio projects...');
    await Project.create([
      {
        user: corporateUser._id,
        title: 'Rajkot textile group',
        description: 'statutory audit & transfer pricing documentation',
        techStack: ['Audit'],
        githubUrl: 'https://github.com/corporate/rajkot-textile',
        liveUrl: 'https://corporate.codespace.dev',
        image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=60',
        images: [
          'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=60',
          'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=60'
        ],
        order: 1
      },
      {
        user: corporateUser._id,
        title: 'Ahmedabad NBFC',
        description: 'GST litigation & ITC reversal advisory',
        techStack: ['GST'],
        githubUrl: 'https://github.com/corporate/ahmedabad-nbfc',
        liveUrl: 'https://corporate.codespace.dev',
        image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=60',
        images: [
          'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=60',
          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=60'
        ],
        order: 2
      },
      {
        user: corporateUser._id,
        title: 'Real estate developer',
        description: 'RERA compliance & project cost audit',
        techStack: ['Advisory'],
        githubUrl: 'https://github.com/corporate/real-estate',
        liveUrl: 'https://corporate.codespace.dev',
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&auto=format&fit=crop&q=60',
        images: [
          'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&auto=format&fit=crop&q=60',
          'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&auto=format&fit=crop&q=60'
        ],
        order: 3
      },
      {
        user: corporateUser._id,
        title: 'Family business',
        description: 'HUF restructuring & succession planning',
        techStack: ['Tax'],
        githubUrl: 'https://github.com/corporate/family-business',
        liveUrl: 'https://corporate.codespace.dev',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=60',
        images: [
          'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format&fit=crop&q=60',
          'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=60'
        ],
        order: 4
      },
      {
        user: corporateUser._id,
        title: 'Pharma exporter',
        description: 'FEMA advisory & RBI compounding application',
        techStack: ['Corporate'],
        githubUrl: 'https://github.com/corporate/pharma-export',
        liveUrl: 'https://corporate.codespace.dev',
        image: 'https://images.unsplash.com/photo-1532187643603-ba119ca4109e?w=600&auto=format&fit=crop&q=60',
        images: [
          'https://images.unsplash.com/photo-1532187643603-ba119ca4109e?w=600&auto=format&fit=crop&q=60',
          'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=600&auto=format&fit=crop&q=60'
        ],
        order: 5
      }
    ]);

    console.log('\n======================================================');
    console.log('🎉 SEEDING COMPLETED SUCCESSFULLY!');
    console.log('======================================================');
    console.log('Live public URLs created:');
    console.log('🔗 Minimalist:  http://localhost:5173/minimalist');
    console.log('🔗 Cyberpunk:   http://localhost:5173/cyberpunk');
    console.log('🔗 Corporate:   http://localhost:5173/corporate');
    console.log('======================================================\n');
    
    mongoose.connection.close();
    process.exit(0);
  } catch (err) {
    console.error('Seeding encountered an error:', err);
    process.exit(1);
  }
};

seedPortfolios();
