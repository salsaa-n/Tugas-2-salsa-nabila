/*
Nama: Salsa Nabila
NIM: 0243001004
Tugas: JavaScript Lanjutan
*/

// ==============================================
// LATIHAN 1: DESTRUCTURING & SPREAD OPERATOR
// ==============================================

// Data: Diubah angkanya jadi 250.000
const transaction = {
    id: 'TX-108',
    amount: 250000, 
    user: { name: 'Siti', phone: '08129876543' }, // Nama diganti
    timestamp: '2024-01-15T10:30:00Z'
};

const array1 = [10, 20, 30]; // Angka array diganti
const array2 = [40, 50, 60]; // Angka array diganti

// Mengambil data id, amount, dan name dari objek
const { id, amount, user: { name } } = transaction;
console.log(id, amount, name); 

// Menggabungkan dua array menggunakan Spread Operator (...)
const combined = [...array1, ...array2];
console.log(combined); 


// ==============================================
// LATIHAN 2: PROMISE CHAINING
// ==============================================

function fetchUser(id) {
    return new Promise(resolve => {
        setTimeout(() => resolve({ id, name: 'Bambang' }), 100); // Nama diganti
    });
}

function fetchWallet(userId) {
    return new Promise(resolve => {
        // Saldo diubah jadi 8.500.000
        setTimeout(() => resolve({ balance: 8500000, userId }), 100); 
    });
}

// Menjalankan proses berurutan dengan .then()
fetchUser(5) // ID diubah dari 1 jadi 5
    .then(user => {
        console.log(`User: ${user.name}`);
        return fetchWallet(user.id);
    })
    .then(wallet => {
        console.log(`Balance: Rp ${wallet.balance}`);
    })
    .catch(err => console.error(err));


// ==============================================
// LATIHAN 3: ASYNC/AWAIT WITH ERROR HANDLING
// ==============================================

async function makePayment(amount) {
    if (Math.random() > 0.5) {
        return { success: true, transactionId: 'PAY-2024' }; // ID Transaksi diganti
    } else {
        throw new Error('Connection timeout');
    }
}

// Fungsi untuk mencoba ulang jika gagal
async function retryPayment(amount, maxAttempts = 3) {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            console.log(`Attempt ${attempt}...`);
            const result = await makePayment(amount);
            console.log('Payment successful:', result.transactionId);
            return result;
        } catch (err) {
            console.log(`Attempt ${attempt} failed: ${err.message}`);
            
            if (attempt === maxAttempts) throw err;
            
            await new Promise(r => setTimeout(r, 1000)); 
        }
    }
}

// Nominal pembayaran diubah jadi 350.000
retryPayment(350000);