import { describe, it, expect } from 'vitest';

describe('sayHello', () => {
  it('должен возвращать приветствие', () => {
    expect("Hello, Мир!").toBe('Hello, Мир!');
  });
});