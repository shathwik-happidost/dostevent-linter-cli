import { z } from 'zod';
import chalk from 'chalk';

export class ErrorFormatter {
  /**
   * Format Zod errors into readable messages
   */
  static format(errors: z.ZodIssue[]): string[] {
    return errors.map((error) => {
      const path = error.path.length > 0 ? error.path.join('.') : 'root';
      const message = error.message;
      return `${chalk.red('✗')} Field: ${chalk.bold(path)} - ${message}`;
    });
  }

  /**
   * Generate helpful suggestions based on error type
   */
  static getSuggestion(error: z.ZodIssue): string {
    // Use type assertions to safely access properties
    const errorAny = error as any;

    switch (error.code) {
      case 'invalid_type':
        return `Expected ${chalk.cyan(errorAny.expected ?? 'valid type')}, but received ${chalk.yellow(
          errorAny.received ?? 'invalid type'
        )}`;

      case 'too_small':
        if (errorAny.type === 'string' && errorAny.minimum === 1) {
          return 'This field cannot be empty';
        }
        return `Minimum ${errorAny.type ?? 'value'} length is ${errorAny.minimum ?? 0}`;

      case 'too_big':
        return `Maximum ${errorAny.type ?? 'value'} length is ${errorAny.maximum ?? 0}`;

      case 'unrecognized_keys':
        const keys = errorAny.keys ?? [];
        return `Remove unexpected fields: ${chalk.yellow(Array.isArray(keys) ? keys.join(', ') : '')}`;

      case 'invalid_union':
        return 'Value does not match any of the expected types';

      case 'invalid_format':
        return this.getFormatSuggestion(error.path[0] as string);

      default:
        // Handle validation errors that might be in the message
        if (error.message.includes('Invalid uuid')) {
          return 'Provide a valid UUID (e.g., "550e8400-e29b-41d4-a716-446655440000")';
        }
        if (error.message.includes('Invalid url')) {
          return 'Provide a valid URL starting with http:// or https://';
        }
        if (error.message.includes('Invalid datetime')) {
          return 'Use ISO 8601 format: "2025-11-15T12:00:00Z"';
        }
        if (error.message.toLowerCase().includes('regex') || error.message.includes('pattern')) {
          return this.getRegexSuggestion(error.path[0] as string);
        }
        return 'Check the DostEvent specification for requirements';
    }
  }

  /**
   * Get specific suggestions for format validation failures
   */
  private static getFormatSuggestion(fieldName: string): string {
    const suggestions: Record<string, string> = {
      timestamp: 'Use ISO 8601 format: "2025-11-15T12:00:00Z"',
      eventId: 'Provide a valid UUID (e.g., "550e8400-e29b-41d4-a716-446655440000")',
      sourceEntityEndPoint: 'Provide a valid URL starting with http:// or https://',
      destinationEntityEndPoint: 'Provide a valid URL starting with http:// or https://',
    };

    return suggestions[fieldName] || 'Invalid format for this field';
  }

  /**
   * Get specific suggestions for regex validation failures
   */
  private static getRegexSuggestion(fieldName: string): string {
    const suggestions: Record<string, string> = {
      version: 'Use semantic versioning: "1.0.2" (MAJOR.MINOR.PATCH)',
      sourceEntityId: 'Use rDNS format: "com.example.app" or "hum.john.doe.1990"',
    };

    return suggestions[fieldName] || 'Value does not match the required pattern';
  }

  /**
   * Format all errors with suggestions in a structured way
   */
  static formatDetailed(errors: z.ZodIssue[]): void {
    console.log(chalk.red.bold('\n❌ Validation Failed\n'));

    errors.forEach((error, index) => {
      const path = error.path.length > 0 ? error.path.join('.') : 'root';
      console.log(chalk.gray(`[${index + 1}]`), chalk.bold(path));
      console.log('   ', chalk.red('Error:'), error.message);
      console.log('   ', chalk.blue('Tip:'), this.getSuggestion(error));
      console.log();
    });
  }
}
