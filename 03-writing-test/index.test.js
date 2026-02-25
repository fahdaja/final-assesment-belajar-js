import {describe, it, expect} from 'bun:test'
import {sum} from './index.js'

describe("Pengujian function Sum", () => {
    it("Harus menjumlahkan dua bilangan dengan benar", () => {
      // Arrange 
      const penjumlahan1 = 1
      const penjumlahan2 = 2
  
      // Action 
      const prosesPenjumlahan = sum(penjumlahan1, penjumlahan2);
      
      // Assert 
      const ekspektasiHasil = 3
      expect(prosesPenjumlahan).toBe(ekspektasiHasil);
    });
});