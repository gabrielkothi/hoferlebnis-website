/**
 * The only route that is not prerendered: the admin's visual editor fetches
 * updated regions from here. Ordinary visitors get 404/405 responses
 * (see `rejectIfUnsafe` in @tinacms/astro).
 */
import { experimental_createIslandRoute } from '@tinacms/astro/experimental';
import type { APIRoute } from 'astro';

import { islands } from '../../lib/islands';

export const prerender = false;
export const ALL: APIRoute = experimental_createIslandRoute(islands);
