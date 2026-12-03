import type { APIRoute } from 'astro';
import { getAgentDoc, renderAgentMarkdown } from '../lib/llms';

/* Markdown twin of /ai-agent-instructions. Content-Type is set in
   public/_headers too, because a prerendered endpoint's own headers are not
   carried onto the static file. */
export const prerender = true;

export const GET: APIRoute = async ({ site }) =>
  new Response(renderAgentMarkdown(await getAgentDoc(site!)), {
    headers: { 'Content-Type': 'text/markdown; charset=utf-8' },
  });
