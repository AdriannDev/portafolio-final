import type { APIRoute } from 'astro';
import { renderResume } from '../lib/resume';

export const GET: APIRoute = async () => new Response(await renderResume(), { headers: { 'Content-Type': 'application/pdf' } });
