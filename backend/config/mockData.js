const mockUsers = {
  '66487f98e1694f481c4e92a1': {
    _id: '66487f98e1694f481c4e92a1',
    name: 'Sharma & Associates',
    email: 'patelpreyansh1409@gmail.com',
    username: 'corporate',
    bio: 'Over 25 years of delivering audit, taxation, and strategic advisory excellence to businesses and families across Gujarat and India.',
    tagline: 'Chartered Accountants · Ahmedabad',
    location: '304, Sakar-VII, Nehru Bridge Corner, Ashram Road, Ahmedabad — 380 009',
    selectedTemplate: 'corporate-ca',
    contactInfo: {
      phone: '+91 99099 12345 · +91 79 2658 7890',
      email: 'info@sharmaassociates.in',
      linkedin: '',
      github: '',
      office: '304, Sakar-VII, Nehru Bridge Corner, Ashram Road, Ahmedabad — 380 009',
      hours: 'Mon-Sat: 9.30 AM - 7.00 PM'
    },
    skills: {
      frontend: ['GST registration', 'GSTR filing', 'Departmental audits', 'ITC reconciliation', 'Customs advisory'],
      backend: ['Income tax planning', 'ITR filing', 'Scrutiny assessments', 'Appeals Tribunal representation'],
      database: ['Statutory Audit', 'Bank audits', 'Internal Audit', 'IFC testing', 'Management reporting'],
      devops: ['Project reports', 'Valuations', 'FEMA advisory', 'M&A due diligence', 'Financial projections']
    }
  },
  '66487f98e1694f481c4e92a2': {
    _id: '66487f98e1694f481c4e92a2',
    name: 'Minami SL',
    email: 'minimalist@codespace.dev',
    username: 'minimalist',
    bio: 'Designing clean, high-performance web systems. Obsessed with elegant typography, minimalist visual design systems, and fluid micro-animations.',
    tagline: 'Frontend Architect & Designer',
    location: 'Bangalore, India',
    selectedTemplate: 'minimal-apple',
    skills: {
      frontend: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'Vue 3'],
      backend: ['Node.js', 'Python', 'Django', 'FastAPI', 'Express'],
      database: ['PostgreSQL', 'MongoDB', 'Redis', 'Supabase'],
      devops: ['AWS', 'Docker', 'GitHub Actions', 'Vercel'],
      mobile: ['React Native', 'Expo', 'Flutter'],
      ai: ['LangChain', 'OpenAI API', 'RAG', 'Vector DBs']
    }
  },
  '66487f98e1694f481c4e92a3': {
    _id: '66487f98e1694f481c4e92a3',
    name: 'Zero Cool',
    email: 'cyberpunk@codespace.dev',
    username: 'cyberpunk',
    bio: 'Securing the grid. Custom firmware engineer, smart contract auditor, and kernel level exploit researcher. Running nodes in darknets since 1995.',
    tagline: 'Technical Operations & Neural Grid Specialist',
    location: 'Neo-Tokyo, Grid Section 9',
    selectedTemplate: 'cyberpunk-neon',
    skills: {
      frontend: ['React', 'WebGL', 'Three.js'],
      backend: ['Node.js', 'Go', 'Rust'],
      database: ['Redis', 'Cassandra'],
      devops: ['Linux', 'Docker', 'Kubernetes'],
      security: ['Zero Trust Architecture', 'eBPF Shielding', 'Quantum Cryptography']
    }
  }
};

const mockProjects = {
  '66487f98e1694f481c4e92a1': [
    {
      _id: 'p_corp_1',
      user: '66487f98e1694f481c4e92a1',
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
      _id: 'p_corp_2',
      user: '66487f98e1694f481c4e92a1',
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
      _id: 'p_corp_3',
      user: '66487f98e1694f481c4e92a1',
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
      _id: 'p_corp_4',
      user: '66487f98e1694f481c4e92a1',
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
      _id: 'p_corp_5',
      user: '66487f98e1694f481c4e92a1',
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
  ],
  '66487f98e1694f481c4e92a2': [
    {
      _id: 'p_min_1',
      user: '66487f98e1694f481c4e92a2',
      title: 'PayFlow India',
      description: 'A UPI-integrated payment dashboard for small businesses in tier-2 cities. Processes ₹2Cr+ in monthly transactions with real-time reconciliation.',
      techStack: ['Next.js', 'FastAPI', 'PostgreSQL', 'Razorpay'],
      githubUrl: 'https://github.com/aidenvance/payflow',
      liveUrl: 'https://payflow.codespace.dev',
      image: '',
      order: 1
    },
    {
      _id: 'p_min_2',
      user: '66487f98e1694f481c4e92a2',
      title: 'VidyaPath LMS',
      description: 'Multilingual learning platform serving 15,000+ students across rural Karnataka. Supports offline-first content delivery via service workers.',
      techStack: ['React', 'Node.js', 'MongoDB', 'PWA'],
      githubUrl: 'https://github.com/aidenvance/vidyapath',
      liveUrl: 'https://vidyapath.codespace.dev',
      image: '',
      order: 2
    },
    {
      _id: 'p_min_3',
      user: '66487f98e1694f481c4e92a2',
      title: 'DocSeva AI',
      description: 'Government document assistant that helps citizens understand bureaucratic forms in local languages. Reduced form rejection rates by 68%.',
      techStack: ['Python', 'LangChain', 'Streamlit', 'AWS'],
      githubUrl: 'https://github.com/aidenvance/docseva',
      liveUrl: 'https://docseva.codespace.dev',
      image: '',
      order: 3
    },
    {
      _id: 'p_min_4',
      user: '66487f98e1694f481c4e92a2',
      title: 'KhādiKart',
      description: 'Artisan marketplace connecting handloom weavers directly to global buyers. Built custom inventory and logistics management from scratch.',
      techStack: ['Vue 3', 'Django', 'Redis', 'Stripe'],
      githubUrl: 'https://github.com/aidenvance/khadikart',
      liveUrl: 'https://khadikart.codespace.dev',
      image: '',
      order: 4
    },
    {
      _id: 'p_min_5',
      user: '66487f98e1694f481c4e92a2',
      title: 'AyurTrack',
      description: 'Ayurveda-based wellness app with personalized dosha tracking, consultation booking, and herb remedy guides for urban professionals.',
      techStack: ['React Native', 'Expo', 'Supabase', 'OpenAI'],
      githubUrl: 'https://github.com/aidenvance/ayurtrack',
      liveUrl: 'https://ayurtrack.codespace.dev',
      image: '',
      order: 5
    },
    {
      _id: 'p_min_6',
      user: '66487f98e1694f481c4e92a2',
      title: 'BharatAPI Kit',
      description: 'Open-source SDK wrapping India-specific APIs — Aadhaar, DigiLocker, PAN verification — into one clean developer interface. 800+ GitHub stars.',
      techStack: ['TypeScript', 'Node.js', 'Jest', 'npm'],
      githubUrl: 'https://github.com/aidenvance/bharatapi',
      liveUrl: 'https://bharatapi.codespace.dev',
      image: '',
      order: 6
    }
  ],
  '66487f98e1694f481c4e92a3': [
    {
      _id: 'p_cyb_1',
      user: '66487f98e1694f481c4e92a3',
      title: 'Neon Netrunner Shell',
      description: 'Monospace terminal shell emulator with dynamic matrix raining code overlays, customized color themes, and full WebSSH secure client capability.',
      techStack: ['WebGL', 'Rust', 'React'],
      githubUrl: 'https://github.com/zerocool/netrunner-shell',
      liveUrl: 'https://netrunner.codespace.dev',
      image: '',
      order: 1
    },
    {
      _id: 'p_cyb_2',
      user: '66487f98e1694f481c4e92a3',
      title: 'Spectre Relay',
      description: 'Encrypted data routing grid providing secure telemetry tunnels across public decentralized nodes. Fully hardened against packet capture and tampering.',
      techStack: ['Go', 'Docker', 'Kubernetes'],
      githubUrl: 'https://github.com/zerocool/spectre-relay',
      liveUrl: 'https://spectre.codespace.dev',
      image: '',
      order: 2
    },
    {
      _id: 'p_cyb_3',
      user: '66487f98e1694f481c4e92a3',
      title: 'Aegis Core Firewall',
      description: 'Zero-trust network layer packet inspection firewall operating at kernel level with real-time AI-based intrusion detection telemetry logs.',
      techStack: ['C++', 'eBPF', 'Linux'],
      githubUrl: 'https://github.com/zerocool/aegis-firewall',
      liveUrl: 'https://aegis.codespace.dev',
      image: '',
      order: 3
    },
    {
      _id: 'p_cyb_4',
      user: '66487f98e1694f481c4e92a3',
      title: 'Neural Interface Grid',
      description: 'High-bandwidth neural telemetry capture suite translating brain waves into active modular terminal execution threads and WebGL charts.',
      techStack: ['Python', 'TensorFlow', 'WebGL'],
      githubUrl: 'https://github.com/zerocool/neural-grid',
      liveUrl: 'https://neural.codespace.dev',
      image: '',
      order: 4
    },
    {
      _id: 'p_cyb_5',
      user: '66487f98e1694f481c4e92a3',
      title: 'Spectre Relay Quantum',
      description: 'Peer-to-peer secure communication protocol utilizing dynamic quantum-safe key exchanges across unstable decentralized public network segments.',
      techStack: ['Rust', 'WebRTC', 'WASM'],
      githubUrl: 'https://github.com/zerocool/quantum-relay',
      liveUrl: 'https://quantum.codespace.dev',
      image: '',
      order: 5
    },
    {
      _id: 'p_cyb_6',
      user: '66487f98e1694f481c4e92a3',
      title: 'Overdrive Edge Cluster',
      description: 'Automated load-balancer orchestrating parallel deep neural model inference scaling dynamically across decentralized edge computing rigs.',
      techStack: ['Docker', 'Kubernetes', 'CUDA'],
      githubUrl: 'https://github.com/zerocool/overdrive-cluster',
      liveUrl: 'https://overdrive.codespace.dev',
      image: '',
      order: 6
    }
  ]
};

const mockSnippets = [
  {
    _id: 's1',
    user: {
      _id: '66487f98e1694f481c4e92a2',
      name: 'Minami SL',
      avatar: '/indian_developer.png'
    },
    title: 'useLocalStorage Hook',
    description: 'A custom React hook for syncing state with localStorage with support for SSR.',
    code: `import { useState, useEffect } from 'react';

export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(error);
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch (error) {
      console.warn(error);
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
}`,
    language: 'javascript',
    tags: ['react', 'hooks', 'storage'],
    isPublic: true,
    createdAt: new Date().toISOString()
  },
  {
    _id: 's2',
    user: {
      _id: '66487f98e1694f481c4e92a3',
      name: 'Zero Cool',
      avatar: ''
    },
    title: 'FastAPI JWT Middleware',
    description: 'High-performance ASGI middleware for JWT validation in Python.',
    code: `from fastapi import Request, HTTPException
from jose import jwt, JWTError

SECRET_KEY = "cyberpunk_secret_key"
ALGORITHM = "HS256"

async def verify_token(request: Request):
    authorization: str = request.headers.get("Authorization")
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Unauthorized")
    
    token = authorization.split(" ")[1]
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        request.state.user = payload
    except JWTError:
        raise HTTPException(status_code=401, detail="Invalid token")`,
    language: 'python',
    tags: ['python', 'fastapi', 'auth', 'security'],
    isPublic: true,
    createdAt: new Date().toISOString()
  },
  {
    _id: 's3',
    user: {
      _id: '66487f98e1694f481c4e92a1',
      name: 'Sharma & Associates',
      avatar: '/indian_developer.png'
    },
    title: 'GST Tax Calculator',
    description: 'Standard Indian Goods and Services Tax (GST) computation module with CGST, SGST, and IGST division.',
    code: `function calculateGST(amount, rate, isInterstate = false) {
  const totalGST = (amount * rate) / 100;
  const totalAmount = amount + totalGST;
  
  if (isInterstate) {
    return {
      baseAmount: amount,
      igst: totalGST,
      cgst: 0,
      sgst: 0,
      totalGST,
      totalAmount
    };
  } else {
    const halfGST = totalGST / 2;
    return {
      baseAmount: amount,
      igst: 0,
      cgst: halfGST,
      sgst: halfGST,
      totalGST,
      totalAmount
    };
  }
}`,
    language: 'javascript',
    tags: ['finance', 'tax', 'utility'],
    isPublic: true,
    createdAt: new Date().toISOString()
  }
];

module.exports = {
  mockUsers,
  mockProjects,
  mockSnippets
};
