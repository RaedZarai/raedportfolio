-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Projects table
create table if not exists public.projects (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text not null unique,
  description text not null,
  long_description text,
  tech_stack text[] not null default '{}',
  category text not null check (category in ('web', 'mobile', 'ai', 'other')),
  image_url text,
  gallery_images text[] not null default '{}',
  live_url text,
  github_url text,
  featured boolean not null default false,
  created_at timestamptz not null default now()
);

-- Messages table
create table if not exists public.messages (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text not null,
  message text not null,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

-- Enable Row Level Security
alter table public.projects enable row level security;
alter table public.messages enable row level security;

-- Projects: public read, authenticated write
create policy "Projects are viewable by everyone"
  on public.projects for select
  using (true);

create policy "Authenticated users can manage projects"
  on public.projects for all
  using (auth.role() = 'authenticated');

-- Messages: anyone can insert, only authenticated can read/update
create policy "Anyone can submit a message"
  on public.messages for insert
  with check (true);

create policy "Authenticated users can read messages"
  on public.messages for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can update messages"
  on public.messages for update
  using (auth.role() = 'authenticated');

create policy "Authenticated users can delete messages"
  on public.messages for delete
  using (auth.role() = 'authenticated');

-- Storage bucket for project images
insert into storage.buckets (id, name, public)
values ('projects', 'projects', true)
on conflict (id) do nothing;

create policy "Anyone can view project images"
  on storage.objects for select
  using (bucket_id = 'projects');

create policy "Authenticated users can upload project images"
  on storage.objects for insert
  with check (bucket_id = 'projects' and auth.role() = 'authenticated');

create policy "Authenticated users can update project images"
  on storage.objects for update
  using (bucket_id = 'projects' and auth.role() = 'authenticated');

create policy "Authenticated users can delete project images"
  on storage.objects for delete
  using (bucket_id = 'projects' and auth.role() = 'authenticated');

-- Sample data
insert into public.projects (title, slug, description, long_description, tech_stack, category, live_url, github_url, featured)
values
  (
    'AI Chat Application',
    'ai-chat-app',
    'A real-time AI-powered chat application with context memory and streaming responses.',
    'Built with Next.js and the OpenAI API, this application features real-time streaming, conversation history, and a beautiful dark-mode UI. The app uses Server-Sent Events for streaming and Supabase for persisting conversations.',
    array['Next.js', 'TypeScript', 'OpenAI', 'Supabase', 'Tailwind CSS'],
    'ai',
    'https://example.com',
    'https://github.com',
    true
  ),
  (
    'E-Commerce Platform',
    'ecommerce-platform',
    'Full-stack e-commerce platform with payments, inventory management, and analytics.',
    'A complete e-commerce solution featuring Stripe payments, real-time inventory tracking, an admin dashboard with analytics, and a seamless checkout flow. Built with Next.js App Router and PostgreSQL.',
    array['Next.js', 'TypeScript', 'PostgreSQL', 'Stripe', 'Tailwind CSS', 'Prisma'],
    'web',
    'https://example.com',
    'https://github.com',
    true
  ),
  (
    'Mobile Fitness Tracker',
    'fitness-tracker',
    'Cross-platform mobile app for tracking workouts, nutrition, and progress over time.',
    'A React Native application that allows users to log workouts, track calories, set goals, and visualize progress with interactive charts. Features offline support and cloud sync.',
    array['React Native', 'TypeScript', 'Expo', 'Supabase', 'Victory Charts'],
    'mobile',
    null,
    'https://github.com',
    false
  );
