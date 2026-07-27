# System Architecture

## Overview

Fish Tank is a standalone Next.js application using the App Router, TypeScript, Tailwind CSS, shadcn/ui, and Supabase. The current codebase includes a local demo mode so the app can run before a Supabase project is configured, but the architecture is organized around a clean future Supabase integration.

## High-level layers

- Presentation layer: Next.js routes and reusable UI components.
- Domain layer: stage definitions, score utilities, validation rules, and idea workflows.
- Data layer: a repository abstraction that can use local state for demo mode or Supabase once configured.
- Persistence layer: standalone Supabase tables, RLS policies, and seed scripts created specifically for Fish Tank.

## Runtime model

- App Router drives route-level composition.
- Client state powers the interactive MVP workflow out of the box.
- Supabase environment variables enable remote persistence when configured.
- Vercel is the intended deployment target.

## Key modules

- `src/types`: core TypeScript contracts for ideas, scores, stages, and settings.
- `src/lib`: constants, score logic, demo seed data, formatting helpers, and Supabase clients.
- `src/components`: route-independent UI building blocks and forms.
- `src/app`: route entrypoints for dashboard, pipeline, detail, archive, weekly review, settings, and login.
- `supabase/migrations`: Fish Tank-only schema and policies.
- `supabase/seed`: seed scripts for a fresh environment.

## Design principles

- Keep the stage system explicit and centralized.
- Make data structures readable enough to map directly to Supabase tables.
- Prefer composable components over route-specific one-offs.
- Preserve an easy path from demo mode to real backend wiring.
