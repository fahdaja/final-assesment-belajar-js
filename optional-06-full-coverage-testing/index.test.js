import {describe, it , expect} from 'bun:test'
import sum from './index.js'

describe("Pengujian function sum", () => {
  it("Menjumlahkan dua bilangan dengan benar", () => {
    // Arrange
    const operandA = 2;
    const operandB = 3;

    // Action
    const prosesPenjumlahan = sum(operandA, operandB)

    // Assert 
    const ekspektasiHasil = 5;
    expect(prosesPenjumlahan).toBe(ekspektasiHasil)
  });
  it("harus mengembalikan 0 jika salah satu atau kedua input bernilai negatif", () => {
    // Arrange 
    const operandA = -5
    const operandB = 5

    // Action
    expect(sum(operandA, operandB)).toBe(0);
  });
  it("harus mengembalikan 0 jika input 'a' bukan tipe 'number'", () => {
    // Arrange
    const operandA = '5';
    const operandB = 5;

    // Action
    expect(sum(operandA,operandB)).toBe(0)
  });
  it("harus mengembalikan 0 jika input 'b' bukan tipe 'number'", () => {
    // Arrange
    const operandA = 5;
    const operandB = '5';

    // Action
    expect(sum(operandA,operandB)).toBe(0)
  });
});
