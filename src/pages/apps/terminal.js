// src/pages/apps/terminal.js

// will be modified if there is need to.
import EnhancedWindow from '@/components/EnhancedWindow';

const STDIN = '0';
const STDOUT = '1';
const STDERR = '2';

// builtin command definitions each command have a name `cmd`,
// positional args `args` which should be defined in the order
// they are supplied in, and flags `options` which can appear
// anywhere and are not required to be in order.
// TODO: Arg definition
// TODO: Option definition
const builtin_commands = [
  { cmd: 'help', args: [], options: [] },
  {
    cmd: 'ls',
    args: [
      {
        name: 'dir',
        type: 'string',
        required: false,
        default: '.',
      },
    ],
    options: [],
  },
  {
    cmd: 'cd',
    args: [
      {
        name: 'dir',
        type: 'string',
        required: false,
        default: '.',
      },
    ],
    options: [],
  },
  { cmd: 'pwd', args: [], options: [] },
  {
    cmd: 'cat',
    args: [
      {
        name: 'file',
        type: 'string',
        required: false,
        default: STDIN,
      },
    ],
    options: [],
  },
  {
    cmd: 'touch',
    args: [
      {
        name: 'file',
        type: 'string',
        required: true,
        default: null,
      },
    ],
    options: [],
  },
  {
    cmd: 'rm',
    args: [
      {
        name: 'file',
        type: 'string',
        required: true,
        default: null,
      },
    ],
    options: [],
  },
  {
    cmd: 'mkdir',
    args: [
      {
        name: 'path',
        type: 'string',
        required: true,
        default: null,
      },
    ],
    options: [],
  },
  {
    cmd: 'rmdir',
    args: [
      {
        name: 'dir',
        type: 'string',
        required: true,
        default: null,
      },
    ],
    options: [],
  },
  {
    cmd: 'echo',
    args: [
      {
        name: 'string',
        type: 'string',
        required: false,
        default: '',
      },
    ],
    options: [],
  },
  { cmd: 'clear', args: [], options: [] },
  { cmd: 'whoami', args: [], options: [] },
  { cmd: 'date', args: [], options: [] },
  {
    cmd: 'open',
    args: [
      {
        name: 'app',
        type: 'string',
        required: true,
        default: null,
      },
    ],
    options: [],
  },
  {
    // not sure about this
    cmd: 'theme',
    args: [
      {
        name: 'string',
        type: 'string',
        required: false,
        default: '',
      },
    ],
    options: [],
  },
  { cmd: 'neofetch', args: [], options: [] },
  {
    cmd: 'exit',
    args: [
      {
        name: 'code',
        type: 'number',
        required: false,
        default: 0,
      },
    ],
    options: [],
  },
];

// parse line into structured obj
export function parser(line) {
  if (line === null || line === undefined || typeof line !== 'string') {
    throw new Error('Invalid line'); // TODO: A better error type and msg
  }

  if (line.trim() === '') {
    return;
  }

  const command = {
    cmd: null,
    args: [],
    options: [],
  };

  // TODO: logic

  return command;
}

// execute cmd command
export function interpret(cmd) {}

export default function Terminal() {
  // TODO: work on the layout
  return <div />;
}
