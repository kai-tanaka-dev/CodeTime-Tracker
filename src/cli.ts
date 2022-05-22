import chalk from 'chalk';
import { Command } from 'commander';
import { describeNextSession } from './generator.js';
import { exportJournal } from './exporter.js';
import { readHistoryEntries, recordSession, summarizeSessions } from './sessionStore.js';
import { formatHistory } from './formatters.js';
import { domainSnapshot, energySnapshot } from './insight.js';

export function withSessionCommands(program: Command) {
  program
    .name('aurora-pulse')
    .description('Sketch random CodeTime missions and keep a short activity log.');

  program
    .command('preview')
    .description('Show the next micro-session idea with a gentle reminder.')
    .option('--anchor <anchor>', 'Set a guiding theme for the suggestion')
    .action((options) => {
      const preview = describeNextSession(options.anchor);
      console.log(chalk.cyan(preview.followUp));
      console.log(chalk.gray(`Energy: ${preview.suggestion.energy}, Domain: ${preview.suggestion.domain}`));
    });

  program
    .command('log')
    .description('Log a session after it is finished.')
    .requiredOption('--minutes <minutes>', 'Duration in minutes', Number)
    .requiredOption('--focus <focus>', 'What you worked on')
    .option('--notes <notes>', 'Optional reflection')
    .action(async (opts) => {
      const entry = await recordSession({
        focus: opts.focus,
        minutes: opts.minutes,
        notes: opts.notes ?? '',
      });
      console.log(chalk.green('Logged session:'), entry.id);
      console.log(chalk.gray(`Focus: ${entry.focus} (${entry.minutes}m, ${entry.domain})`));
    });

  program
    .command('journal')
    .description('Dump the recent timeline so the next night feels connected.')
    .option('--keep <count>', 'Number of entries to include', '5')
    .action(async (options) => {
      const history = await summarizeSessions(Number(options.keep));
      console.log(formatHistory(history));
    });

  program
    .command('export')
    .description('Write the latest sessions to a markdown journal')
    .option('--keep <count>', 'Number of entries to include', '6')
    .action(async (options) => {
      const history = await summarizeSessions(Number(options.keep));
      const target = await exportJournal(history, Number(options.keep));
      console.log(chalk.blue('Journal refreshed:'), target);
    });

  program
    .command('pulse')
    .description('Peek at the energy and domain mix from recent sessions')
    .action(async () => {
      const history = await readHistoryEntries();
      console.log(energySnapshot(history));
      console.log(domainSnapshot(history));
    });
}
