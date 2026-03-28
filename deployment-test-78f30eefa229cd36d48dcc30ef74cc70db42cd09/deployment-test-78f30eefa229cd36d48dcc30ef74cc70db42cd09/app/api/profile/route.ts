import { NextResponse } from 'next/server';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 🔌 API ROUTE — /api/profile
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// This is a Next.js Route Handler (App Router).
// It runs SERVER-SIDE ONLY and returns JSON.
//
// In a real app, you'd replace the mock data below
// with a database query, CMS fetch, or external API call.
//
// Try it: visit /api/profile in your browser!
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

// Type definitions
export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  year: number;
  link?: string;
}

export interface ProfileData {
  name: string;
  role: string;
  bio: string;
  location: string;
  available: boolean;
  skills: string[];
  projects: Project[];
  stats: { label: string; value: string }[];
}

// Mock data — swap this with a real DB/CMS in production
const profileData: ProfileData = {
  name: 'Alex Rivera',
  role: 'Full-Stack Engineer',
  bio: 'I build products that people actually want to use. Focused on performance, clarity, and shipping things that matter.',
  location: 'San Francisco, CA',
  available: true,
  skills: [
    'Next.js',
    'TypeScript',
    'React',
    'Node.js',
    'PostgreSQL',
    'Tailwind CSS',
    'Docker',
    'AWS',
  ],
  stats: [
    { label: 'Years Experience', value: '6+' },
    { label: 'Projects Shipped', value: '40+' },
    { label: 'Open Source Stars', value: '2.1k' },
  ],
  projects: [
    {
      id: 1,
      title: 'Forge — Design System',
      description:
        'A component library used by 12 product teams. Built for consistency at scale with zero compromise on developer experience.',
      tags: ['React', 'TypeScript', 'Storybook'],
      year: 2024,
      link: 'https://github.com',
    },
    {
      id: 2,
      title: 'Relay — Real-time Collab',
      description:
        'WebSocket-powered collaboration tool with operational transforms. Handles 50k concurrent users on a $30/mo server.',
      tags: ['Next.js', 'WebSockets', 'Redis'],
      year: 2024,
    },
    {
      id: 3,
      title: 'Atlas — Data Pipeline',
      description:
        'ETL pipeline processing 10M events/day. Reduced data latency from 4 hours to under 90 seconds.',
      tags: ['Node.js', 'PostgreSQL', 'AWS'],
      year: 2023,
    },
  ],
};

export async function GET() {
  // Simulate a slight network delay (like a real DB call)
  // Remove this in production!
  await new Promise((resolve) => setTimeout(resolve, 50));

  return NextResponse.json(profileData, {
    headers: {
      // Cache for 60 seconds — a key concept in managed hosting
      'Cache-Control': 's-maxage=60, stale-while-revalidate=30',
    },
  });
}
