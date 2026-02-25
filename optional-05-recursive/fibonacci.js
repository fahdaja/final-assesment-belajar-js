function fibonacci(n) {
  const deret = [0,1]
  if (n === 0) return[0];

  for(let i = 2; i<= n; i++){
    const angkaSelanjutnya = deret [i-1] + deret[i-2];
    deret.push(angkaSelanjutnya)
  }
  return deret
}

// Jangan hapus kode di bawah ini!
export default fibonacci;
