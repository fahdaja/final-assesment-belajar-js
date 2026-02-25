function factorial(n) {
  if(n === 0) return 1;
  
  let hasil = 1;
  
  for(let i = 1; i <= n; i++){
    hasil = hasil * i
  }
  return hasil; 
}


// Jangan hapus kode di bawah ini!
export default factorial;
