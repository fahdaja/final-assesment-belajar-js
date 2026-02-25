/**
 * TODO
 * Selesaikan kode pembuatan class Inventory dengan ketentuan:
 * - Memiliki properti `items` untuk menampung daftar item dalam bentuk array.
 * - Memiliki method `addItem` untuk menambahkan item ke properti `items`.
 * - Memiliki method `removeItem` untuk menghapus item berdasarkan `id`.
 * - Memiliki method `listItems` untuk mengembalikan string yang merupakan informasi detail barang (dipanggil dari fungs `item.displayDetails()`).
 */

class Inventory {
  constructor(){
    this.items = []
  }
  addItem(item){
    if (!item || typeof item.id === "undefined") {
      throw new Error("Item harus memiliki properti 'id'");
    }
    if (this.items.some(i => i.id === item.id)) {
      throw new Error(`Item dengan id ${item.id} sudah ada.`); 
    }
    this.items.push(item);
  }
  removeItem(id){
    if (typeof id === "undefined" || id === "null") {
      throw new Error("ID tidak boleh kosong");
    }
    
    const index = this.items.findIndex(item => item.id === id);
    
    if (index !== -1) {
      this.items.splice(index, 1);
      return true;
    } else {
      console.warn(`Item dengan id ${id} tidak ditemukan`);
      return false;
    }
  }
  listItems(){
    return this.items.map(item => item.displayDetails()).join('\n');
  }
}

// Jangan hapus kode di bawah ini!
export default Inventory;
