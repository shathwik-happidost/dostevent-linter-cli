#!/usr/bin/env node

import { Command } from 'commander';
import fs from 'fs';
import path from 'path';
import chalk from 'chalk';
import { EventValidator } from '../core/validators/eventValidator';
import { ErrorFormatter } from '../utils/errorFormatter';
import { Logger } from '../utils/logger';
import { APP_NAME, APP_VERSION, APP_DESCRIPTION, EXIT_CODES } from '../config/constants';

const program = new Command();

program.name(APP_NAME).description(APP_DESCRIPTION).version(APP_VERSION);

/**
 * Validate command - validates a single DostEvent JSON file
 */
program
  .command('validate <file>')
  .description('Validate a DostEvent JSON file against the schema')
  .option('-v, --verbose', 'Enable verbose output')
  .action((file: string, options: { verbose?: boolean }) => {
    try {
      // Check if file exists
      if (!fs.existsSync(file)) {
        Logger.error(`File not found: ${file}`);
        process.exit(EXIT_CODES.FILE_NOT_FOUND);
      }

      // Display file info
      if (options.verbose) {
        Logger.info(`Validating: ${chalk.cyan(path.resolve(file))}`);
      }

      // Read file content
      const fileContent = fs.readFileSync(file, 'utf-8');
      let eventData: unknown;

      // Parse JSON
      try {
        eventData = JSON.parse(fileContent);
      } catch (error) {
        Logger.error('Invalid JSON file');
        if (options.verbose && error instanceof Error) {
          console.error(chalk.gray(error.message));
        }
        process.exit(EXIT_CODES.INVALID_JSON);
      }

      // Validate with Zod
      const validator = new EventValidator();
      const result = validator.validate(eventData);

      if (result.valid) {
        Logger.success('Event is valid!');
        console.log(chalk.gray(`File: ${file}`));

        if (options.verbose) {
          console.log(chalk.gray('\nValidated Fields:'));
          console.log(chalk.gray(JSON.stringify(result.data, null, 2)));
        }

        process.exit(EXIT_CODES.SUCCESS);
      } else {
        ErrorFormatter.formatDetailed(result.errors!);
        process.exit(EXIT_CODES.VALIDATION_ERROR);
      }
    } catch (error) {
      Logger.error('Unexpected error occurred');
      if (error instanceof Error) {
        console.error(chalk.red(error.message));
        if (options.verbose) {
          console.error(chalk.gray(error.stack));
        }
      }
      process.exit(EXIT_CODES.UNEXPECTED_ERROR);
    }
  });

/**
 * Batch validate command - validates multiple files
 */
program
  .command('batch <pattern>')
  .description('Validate multiple DostEvent JSON files using glob pattern')
  .option('-v, --verbose', 'Enable verbose output')
  .action((pattern: string, options: { verbose?: boolean }) => {
    const glob = require('glob');
    const files = glob.sync(pattern);

    if (files.length === 0) {
      Logger.warning(`No files found matching pattern: ${pattern}`);
      process.exit(EXIT_CODES.SUCCESS);
    }

    Logger.info(`Found ${files.length} file(s) to validate\n`);

    let validCount = 0;
    let invalidCount = 0;

    files.forEach((file: string) => {
      try {
        const fileContent = fs.readFileSync(file, 'utf-8');
        const eventData = JSON.parse(fileContent);
        const validator = new EventValidator();
        const result = validator.validate(eventData);

        if (result.valid) {
          Logger.success(`${file}`);
          validCount++;
        } else {
          Logger.error(`${file}`);
          if (options.verbose) {
            ErrorFormatter.formatDetailed(result.errors!);
          }
          invalidCount++;
        }
      } catch (error) {
        Logger.error(`${file} - Failed to process`);
        invalidCount++;
      }
    });

    console.log(chalk.bold(`\n📊 Summary:`));
    console.log(chalk.green(`  ✓ Valid: ${validCount}`));
    console.log(chalk.red(`  ✗ Invalid: ${invalidCount}`));
    console.log(chalk.gray(`  📁 Total: ${files.length}`));

    process.exit(invalidCount > 0 ? EXIT_CODES.VALIDATION_ERROR : EXIT_CODES.SUCCESS);
  });

// Parse command line arguments
program.parse();
