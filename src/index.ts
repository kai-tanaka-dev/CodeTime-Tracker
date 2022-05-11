#!/usr/bin/env node
import { Command } from 'commander';
import { withSessionCommands } from './cli.js';

const program = new Command();
withSessionCommands(program);

program.parse(process.argv);
