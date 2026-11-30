function createLexer(line) {
  return {
    line: line,
    index: 0,
  };
}

function parseString(lexer) {
  let char = lexer.line[lexer.index];
  const start = lexer.index;
  const quote = char;

  do {
    char = lexer.line[++lexer.index];
  } while (char !== undefined && char !== quote);

  return lexer.line.slice(start + 1, lexer.index++);
}

function parseArg(lexer) {
  let char = lexer.line[lexer.index];
  const start = lexer.index;

  while (char !== undefined && !' \t\'"'.includes(char)) {
    char = lexer.line[++lexer.index];
  }

  return lexer.line.slice(start, lexer.index);
}

//tokens.push(parseString(lexer));

export function getTokens(lexer) {
  const tokens = [];

  while (lexer.index < lexer.line.length) {
    const char = lexer.line[lexer.index];
    switch (char) {
      case ' ':
      case '\t':
        lexer.index++;
        break;
      case '"':
      case "'":
        tokens.push(parseString(lexer));
        break;
      default:
        tokens.push(parseArg(lexer));
        break;
    }
  }

  return tokens;
}

// parse line into structured obj
export function parser(line) {
  if (line === null || line === undefined || typeof line !== 'string') {
    throw new Error('Invalid line'); // TODO: A better error type and msg
  }

  line = line.trim();
  if (line === '') {
    return;
  }

  const command = {
    cmd: null,
    args: [],
    options: [],
  };

  const lexer = createLexer(line);
  const tokens = getTokens(lexer);

  command.cmd = tokens.shift();
  for (const token of tokens) {
    if (token[0] === '-') {
      command.options.push(token);
    } else {
      command.args.push(token);
    }
  }

  return command;
}
