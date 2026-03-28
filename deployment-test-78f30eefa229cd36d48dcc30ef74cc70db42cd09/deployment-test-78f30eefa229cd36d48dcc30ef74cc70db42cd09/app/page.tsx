// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// 🖥️  SERVER COMPONENT (default in App Router)
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// No "use client" directive = this runs on the SERVER.
// The fetch() below happens at request time (SSR).
// The user receives fully-rendered HTML — no loading
// spinners, no client-side JS required for this data.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { ArrowUpRight, MapPin, Circle } from 'lucide-react';
import type { ProfileData } from './api/profile/route';

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// DATA FETCHING — runs server-side at request time
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
async function getProfile(): Promise<ProfileData> {
  // In Next.js App Router, fetch() is enhanced.
  // - { cache: "no-store" }    → always fresh (SSR)
  // - { next: { revalidate: 60 } } → ISR every 60s
  // - default                  → cached (SSG)
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000'}/api/profile`,
    { cache: 'no-store' } // SSR: fresh data on every request
  );

  if (!res.ok) throw new Error('Failed to fetch profile data');
  return res.json();
}

// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
// PAGE COMPONENT
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
export default async function Home() {
  // await works directly in Server Components!
  const profile = await getProfile();

  return (
    <main className="min-h-screen bg-ink text-paper">
      {/* ── NAV ─────────────────────────────────────── */}
      <nav className="border-b border-border px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <span className="font-display text-lg tracking-tight">
            {profile.name.split(' ')[0]}
            <span className="text-accent">.</span>
          </span>
          <div className="flex items-center gap-2 text-xs text-paper/50 font-body">
            <Circle
              size={7}
              className={
                profile.available
                  ? 'fill-emerald-400 text-emerald-400'
                  : 'fill-red-400 text-red-400'
              }
            />
            {profile.available ? 'Available for work' : 'Not available'}
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-20 space-y-24">
        {/* ── HERO ────────────────────────────────────── */}
        <section className="animate-fade-up delay-1">
          <p className="text-xs uppercase tracking-[0.2em] text-accent font-body mb-6">
            Portfolio — {new Date().getFullYear()}
          </p>
          <h1 className="font-display text-6xl md:text-8xl leading-[0.95] tracking-tight mb-8">
            {profile.name.split(' ').map((word, i) => (
              <span key={i} className="block">
                {i === 1 ? (
                  <em className="not-italic text-paper/40">{word}</em>
                ) : (
                  word
                )}
              </span>
            ))}
          </h1>
          <div className="flex flex-wrap items-center gap-6 text-sm text-paper/50">
            <span className="font-display italic text-lg text-paper/70">
              {profile.role}
            </span>
            <span className="flex items-center gap-1">
              <MapPin size={13} />
              {profile.location}
            </span>
          </div>
        </section>

        {/* ── STATS ───────────────────────────────────── */}
        <section className="animate-fade-up delay-2 grid grid-cols-3 border border-border divide-x divide-border">
          {profile.stats.map((stat) => (
            <div key={stat.label} className="px-8 py-6">
              <div className="font-display text-4xl text-accent mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-accent uppercase tracking-widest">
                {stat.label}
              </div>
            </div>
          ))}
        </section>

        {/* ── BIO ─────────────────────────────────────── */}
        <section className="animate-fade-up delay-2 max-w-2xl">
          <p className="font-display text-2xl leading-relaxed text-paper/80 italic">
            &ldquo;{profile.bio}&rdquo;
          </p>
        </section>

        {/* ── SKILLS ──────────────────────────────────── */}
        <section className="animate-fade-up delay-3">
          <h2 className="text-xs uppercase tracking-[0.2em] text-paper/30 mb-6">
            Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {profile.skills.map((skill) => (
              <Badge
                key={skill}
                variant="outline"
                className="text-paper/60 border-border font-body"
              >
                {skill}
              </Badge>
            ))}
          </div>
        </section>

        {/* ── PROJECTS ────────────────────────────────── */}
        <section className="animate-fade-up delay-4">
          <h2 className="text-xs uppercase tracking-[0.2em] text-paper/30 mb-8">
            Selected Work
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {profile.projects.map((project) => (
              <Card
                key={project.id}
                className="group hover:border-accent/40 transition-colors duration-300"
              >
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <CardTitle className="font-display text-lg leading-tight">
                      {project.title}
                    </CardTitle>
                    {project.link && (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-paper/20 group-hover:text-accent transition-colors mt-1"
                      >
                        <ArrowUpRight size={16} />
                      </a>
                    )}
                  </div>
                  <CardDescription>{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {project.tags.map((tag) => (
                      <Badge key={tag} variant="accent" className="text-[10px]">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <span className="text-xs text-paper/20">{project.year}</span>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* ── FOOTER ──────────────────────────────────── */}
        <footer className="animate-fade-up delay-5 border-t border-border pt-10 flex items-center justify-between text-xs text-paper/25">
          <span className="font-display italic">
            Data fetched server-side via{' '}
            <code className="font-body text-accent/70 not-italic">
              /api/profile
            </code>
          </span>
          <span>© {new Date().getFullYear()}</span>
        </footer>
      </div>
    </main>
  );
}
