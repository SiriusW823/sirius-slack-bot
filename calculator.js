'use strict';

const TOKEN_PATTERN = /\s*(sqrt|\d+(?:\.\d+)?|[()+\-*/%^])\s*/gy;

function tokenize(expression) {
  const tokens = [];
  let position = 0;
  while (position < expression.length) {
    TOKEN_PATTERN.lastIndex = position;
    const match = TOKEN_PATTERN.exec(expression);
    if (!match || match.index !== position) throw new Error('Unsupported character or function');
    tokens.push(match[1]);
    position = TOKEN_PATTERN.lastIndex;
  }
  return tokens;
}

function calculate(expression) {
  const tokens = tokenize(expression);
  let position = 0;
  const peek = () => tokens[position];
  const consume = (expected) => {
    if (expected && peek() !== expected) throw new Error(`Expected ${expected}`);
    return tokens[position++];
  };

  function parsePrimary() {
    if (peek() === '(') {
      consume('(');
      const value = parseAdditive();
      consume(')');
      return value;
    }
    if (peek() === 'sqrt') {
      consume('sqrt');
      consume('(');
      const value = parseAdditive();
      consume(')');
      if (value < 0) throw new Error('Square root requires a non-negative number');
      return Math.sqrt(value);
    }
    const token = consume();
    const value = Number(token);
    if (!token || !Number.isFinite(value)) throw new Error('Expected a number');
    return value;
  }

  function parseUnary() {
    if (peek() === '+') { consume('+'); return parseUnary(); }
    if (peek() === '-') { consume('-'); return -parseUnary(); }
    return parsePrimary();
  }

  function parsePower() {
    const left = parseUnary();
    if (peek() === '^') { consume('^'); return left ** parsePower(); }
    return left;
  }

  function parseMultiplicative() {
    let value = parsePower();
    while (['*', '/', '%'].includes(peek())) {
      const operator = consume();
      const right = parsePower();
      if (operator === '*') value *= right;
      if (operator === '/') value /= right;
      if (operator === '%') value %= right;
    }
    return value;
  }

  function parseAdditive() {
    let value = parseMultiplicative();
    while (['+', '-'].includes(peek())) {
      const operator = consume();
      const right = parseMultiplicative();
      value = operator === '+' ? value + right : value - right;
    }
    return value;
  }

  if (!tokens.length) throw new Error('Expression is empty');
  const result = parseAdditive();
  if (position !== tokens.length) throw new Error('Unexpected token');
  if (!Number.isFinite(result)) throw new Error('Result is not finite');
  return result;
}

module.exports = { calculate };
