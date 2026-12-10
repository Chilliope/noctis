import { z } from "zod";

export const loginSchema = z.object({
  username: z.string().trim().min(1).max(40),
  password: z.string().min(1).max(200),
});

export const completionSchema = z.object({
  reflection: z.string().trim().min(10).max(3000),
});

export const noteSchema = z.object({
  title: z.string().trim().min(1).max(200),
  content: z.string().trim().min(1),
  categoryId: z.string().optional().nullable(),
  moduleId: z.string().optional().nullable(),
  tags: z.array(z.string().trim().min(1).max(60)).max(12).default([]),
});
