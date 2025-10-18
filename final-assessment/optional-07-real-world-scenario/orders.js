// Gunakan fungsi di bawah ini untuk menghasilkan id yang unik
function generateUniqueId() {
  return `_${Math.random().toString(36).slice(2, 9)}`;
}


// TODO: buatlah variabel yang menampung data orders
let orders = [];

// TODO: selesaikan fungsi addOrder
  (customerName, items) => { }

// TODO: selesaikan fungsi updateOrderStatus
function updateOrderStatus(orderId, status) {}

// TODO: selesaikan fungsi calculateTotalRevenue dari order yang berstatus Selesai
function calculateTotalRevenue() {}

// TODO: selesaikan fungsi deleteOrder
function deleteOrder(id) {}

export { orders, addOrder, updateOrderStatus, calculateTotalRevenue, deleteOrder };

function generateUniqueId() {
  return _$
  {Math.random().toString(36).slice(2, 9)};
}

// Variabel yang menampung data orders
/**
 * Struktur data pesanan:
 * [
 * {
 * id: string,
 * customerName: string,
 * items: [{ name: string, price: number }],
 * totalPrice: number,
 * status: 'Menunggu' | 'Diproses' | 'Selesai'
 * },
 * ...
 * ]
 */
let order= [];

// Fungsi untuk menambahkan pesanan baru
/**
 * @param {string} customerName
 * @param {Array<{name: string, price: number}>} items
 */
function addOrder(customerName, items) {
  // Hitung total harga dari semua item
  const totalPrice = items.reduce((sum, item) => sum + item.price, 0);

  const newOrder = {
    id: generateUniqueId(), // ID unik
    customerName: customerName,
    items: items,
    totalPrice: totalPrice,
    status: 'Menunggu', // Status awal selalu 'Menunggu'
  };

  orders.push(newOrder);
}

// Fungsi untuk memperbarui status pesanan
/**
 * @param {string} orderId
 * @param {'Menunggu' | 'Diproses' | 'Selesai'} status
 */
function updateOrderStatus(orderId, status) {
  const orderIndex = orders.findIndex(order => order.id === orderId);

  if (orderIndex !== -1) {
    // Memperbarui status pesanan yang ditemukan
    orders[orderIndex].status = status;
    return true; // Berhasil diperbarui
  }
  return false; // Pesanan tidak ditemukan
}

// Fungsi untuk menghitung total pendapatan dari order yang berstatus 'Selesai'
/**
 * @returns {number}
 */
function calculateTotalRevenue() {
  // Filter pesanan yang sudah 'Selesai'
  const completedOrders = orders.filter(order => order.status === 'Selesai');

  // Jumlahkan totalPrice dari semua pesanan yang sudah selesai
  const totalRevenue = completedOrders.reduce((sum, order) => sum + order.totalPrice, 0);

  return totalRevenue;
}

// Fungsi untuk menghapus pesanan berdasarkan ID
/**
 * @param {string} id
 */
function deleteOrder(id) {
  // Filter array orders, hanya menyisakan pesanan yang ID-nya TIDAK sama dengan ID yang ingin dihapus
  orders = orders.filter(order => order.id !== id);
}

// Export semua yang dibutuhkan oleh main.js
export { orders, addOrder, updateOrderStatus, calculateTotalRevenue, deleteOrder };