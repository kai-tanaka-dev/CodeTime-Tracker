import { Command } from 'commander';
import { describeNextSession } from './generator.js';
import { recordSession, summarizeSessions } from './sessionStore.js';
import { formatHistory } from './formatters.js';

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
      console.log(preview.followUp);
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
      console.log('Logged session', entry.id);
    });

  program
    .command('journal')
    .description('Dump the recent timeline so the next night feels connected.')
    .option('--keep <count>', 'Number of entries to include', '5')
    .action(async (options) => {
      const history = await summarizeSessions(Number(options.keep));
      console.log(formatHistory(history));
    });
}
