/**
 * Einzige Route, die nicht statisch gebaut wird: Der Admin holt hier beim
 * Bearbeiten die aktualisierten Bereiche ab. Für normale Besucher antwortet
 * sie mit 404/405.
 */
import { experimental_createIslandRoute } from '@tinacms/astro/experimental';
import type { APIRoute } from 'astro';

import { islands } from '../../lib/islands';

export const prerender = false;
export const ALL: APIRoute = experimental_createIslandRoute(islands);
