import { z, ZodError } from 'zod';
import { DostEventSchema } from '../schemas/dostEventSchema';

export interface ValidationResult {
  valid: boolean;
  errors?: z.ZodIssue[];
  data?: unknown;
}

export class EventValidator {
  /**
   * Validates event data against DostEvent schema
   * @param eventData - The event data to validate
   * @returns ValidationResult with status and errors if any
   */
  validate(eventData: unknown): ValidationResult {
    try {
      const validatedData = DostEventSchema.parse(eventData);
      return {
        valid: true,
        data: validatedData,
      };
    } catch (error) {
      if (error instanceof ZodError) {
        return {
          valid: false,
          errors: error.issues,
        };
      }
      // Re-throw unexpected errors
      throw error;
    }
  }

  /**
   * Safe parse that never throws
   * @param eventData - The event data to validate
   * @returns SafeParseReturnType from Zod
   */
  safeParse(eventData: unknown) {
    return DostEventSchema.safeParse(eventData);
  }
}
