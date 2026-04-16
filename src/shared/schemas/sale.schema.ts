import { z } from 'zod';

export const saleSchema = z.object({
  productId: z.number().int().positive('productId must be a positive integer'),
  nodeId: z.number().int().positive('nodeId must be a positive integer'),
  date: z.string().refine(val => !isNaN(Date.parse(val)), 'date must be a valid date string'),
  quantity: z.number().int().positive('quantity must be a positive integer'),
});

export const salesBatchSchema = z.array(saleSchema).min(1, 'At least one sale is required');

export type SaleInput = z.infer<typeof saleSchema>;
export type SalesBatchInput = z.infer<typeof salesBatchSchema>;