import { z } from "zod";

export const eventSchema = z.object({
  title: z.string().min(3, "Title is required"),
  description: z.string().min(5, "Description is required"),
  date: z.string().min(1, "Date is required"),
  capacity: z.coerce.number().min(1, "Capacity must be at least 1"),
});

export type EventFormData = z.infer<typeof eventSchema>;
