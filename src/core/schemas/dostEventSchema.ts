import { z } from 'zod';

/**
 * DostEvent Schema - Production-grade validation schema
 * Based on DostEvent specification v1.0
 */
export const DostEventSchema = z
  .object({
    version: z
      .string()
      .regex(/^\d+\.\d+\.\d+$/, {
        message: 'Version must follow semantic versioning (e.g., 1.0.2)',
      })
      .describe('Semantic version of the DostEvent spec'),

    timestamp: z
      .string()
      .datetime({ message: 'Timestamp must be in ISO 8601 format (e.g., 2025-11-15T12:00:00Z)' })
      .describe('ISO 8601 timestamp when event was generated'),

    eventId: z
      .string()
      .uuid({ message: 'Event ID must be a valid UUID' })
      .describe('Unique UUID for this event'),

    eventType: z.string().optional().describe('High-level event classification (optional)'),

    eventPriority: z.string().optional().describe('Priority level (optional)'),

    eventHint: z
      .string()
      .optional()
      .describe('Action hint like "checkout", "add_to_cart" (optional)'),

    sessionId: z
      .string()
      .min(1, { message: 'Session ID cannot be empty' })
      .describe('Session identifier for contextual discussion'),

    sourceEntityId: z
      .string()
      .regex(/^[a-z]+(\.[a-z0-9]+)+$/, {
        message: 'Must be in rDNS format (e.g., com.example.app or hum.john.doe)',
      })
      .describe('rDNS-based source entity identifier'),

    isAiGenerated: z.boolean().describe('Whether AI generated this event'),

    sourceEntityEndPoint: z
      .string()
      .url({ message: 'Must be a valid URL (e.g., https://api.example.com)' })
      .describe('Source REST endpoint URL'),

    destinationEntityEndPoint: z
      .string()
      .url({ message: 'Must be a valid URL (e.g., https://api.receiver.com)' })
      .describe('Destination REST endpoint URL'),

    apiKeyId: z
      .string()
      .min(1, { message: 'API Key ID cannot be empty' })
      .describe('API key identifier for encryption'),

    message: z.record(z.string(), z.unknown()).describe('Multimodal message object'),
    location: z.record(z.string(), z.unknown()).optional().describe('Optional GPS location data'),
    address: z.record(z.string(), z.unknown()).optional().describe('Optional delivery address'),
    payload: z.record(z.string(), z.unknown()).describe('Event payload data'),
  })
  .strict(); // Reject additional properties

/**
 * TypeScript type inferred from schema
 * This ensures schema and type are always in sync
 */
export type DostEvent = z.infer<typeof DostEventSchema>;
