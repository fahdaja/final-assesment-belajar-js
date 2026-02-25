// Gunakan fungsi di bawah ini untuk menghasilkan id yang unik
function generateUniqueId() {
  return `_${Math.random().toString(36).slice(2, 9)}`;
}

// TODO: buatlah variabel yang menampung data orders
let orders = [] ;

// TODO: selesaikan fungsi addOrder
function addOrder(customerName, items) {
  let total = 0;
  for(let i = 0; i < items.length; i++){
    total += items[i].price;
  }
  const pesananBaru = {
    id: generateUniqueId(),
    customerName: customerName,
    items: items,
    totalPrice: total,
    status: 'Menunggu'
  }
  orders.push(pesananBaru)
}

// TODO: selesaikan fungsi updateOrderStatus
function updateOrderStatus(orderId, status) {
  const pesananYangDicari = orders.find(pesanan => pesanan.id === orderId);

  if(pesananYangDicari){
    pesananYangDicari.status = status;
  }
}

// TODO: selesaikan fungsi calculateTotalRevenue dari order yang berstatus Selesai
function calculateTotalRevenue() {
    const pesananSelesai = orders.filter(pesanan => pesanan.status === 'Selesai');

    const totalPendapatan = pesananSelesai.reduce((acc, pesanan) => {
      return acc + pesanan.totalPrice
    }, 0);
    return totalPendapatan
}

// TODO: selesaikan fungsi deleteOrder
function deleteOrder(id) {
  const index = orders.findIndex(pesanan => pesanan.id === id);
    
  if (index !== -1) {
    orders.splice(index, 1);
    return true;
  } else {
    return false;
  }
}

export {
  orders,
  addOrder,
  updateOrderStatus,
  calculateTotalRevenue,
  deleteOrder,
};
