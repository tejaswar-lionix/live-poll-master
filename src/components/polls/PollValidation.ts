import { z } from 'zod';

export const pollSchema = z.object({
  title: z.string().min(5, 'Title too short').max(120, 'Title too long'),
  description: z.string().max(500).optional(),
  options: z.array(z.string().min(1).max(80)).min(2).max(6).refine(
    arr => new Set(arr).size === arr.length, { message: 'Options must be unique' }
  ),
  expiresAt: z.date().optional().refine(d => !d || d > new Date(), { message: 'Expiry must be future' })
});

export type PollInput = z.infer<typeof pollSchema>;
