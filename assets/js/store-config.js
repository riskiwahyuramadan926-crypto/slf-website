/* Pengaturan tampilan Store SLF.
   Harga server juga diverifikasi ulang di functions/_lib/catalog.js.
   Jika mengganti harga, ubah kedua file dan tes checkout lagi. */
window.SLF_STORE_CONFIG = {
  currency: 'IDR',
  storeName: 'SLF Store',
  // Isi nomor WhatsApp admin dengan kode negara, angka saja. Contoh format: 62812xxxxxxx.
  adminWhatsApp: '6281396440173',
  products: [
    { id: 'VIP_PLUS', name: 'VIP+', price: 45000, icon: '♜', tag: 'Rank permanen + fitur berlangganan', description: 'Rank VIP+ dan Custom Rank permanen. Fitur tambahan VIP+ berlangganan 60 hari, lalu berhenti jika masa langganan habis.', note: 'Fitur tambahan VIP+ aktif selama langganan 60 hari. Rank VIP+ dan Custom Rank tetap permanen setelah langganan habis. Saat aktif: 20 chunk/2 claim dan akses /shop jarak jauh. Nyawa awal VIP+ adalah 10; tiket re-entry memulihkan nyawa ke set awal rank.' },
    { id: 'CUSTOM_RANK', name: 'Custom Rank', price: 7500, icon: '✧', tag: 'Personalisasi', description: 'Tentukan nama rank, warna, dan gaya tulisan yang kamu inginkan.', note: 'Gaya final mengikuti kemampuan plugin dan format teks server SLF.' },
    { id: 'REENTRY_1', name: 'Tiket Masuk Kembali · 1', price: 15000, icon: '♥', tag: 'Paket 1 tiket', description: 'Satu tiket memulihkan jumlah nyawa ke set awal sesuai rank: Member 8 nyawa, VIP/VIP+ 10 nyawa. Batas total 3 tiket per pemain per season.', note: 'Satu tiket = satu kali pemulihan penuh ke set awal rank (Member 8; VIP/VIP+ 10), bukan penambahan nyawa. Maksimal 3 tiket per pemain per season; pengajuan diproses manual oleh admin.' },
    { id: 'REENTRY_2', name: 'Tiket Masuk Kembali · 2', price: 28000, icon: '♥', tag: 'Paket 2 tiket', description: 'Paket dua tiket re-entry; setiap tiket memulihkan jumlah nyawa ke set awal rank (Member 8; VIP/VIP+ 10). Dihitung sebagai 2 tiket dalam batas 3 tiket per pemain per season.', note: 'Paket 2 memberikan dua kali pemulihan penuh ke set awal rank, bukan tambahan nyawa. Penggunaan diproses manual oleh admin.' },
    { id: 'REENTRY_3', name: 'Tiket Masuk Kembali · 3', price: 35000, icon: '♥', tag: 'Paket 3 tiket', description: 'Paket tiga tiket re-entry; setiap tiket memulihkan jumlah nyawa ke set awal rank (Member 8; VIP/VIP+ 10). Menghabiskan kuota 3 tiket per pemain per season.', note: 'Paket 3 memberikan tiga kali pemulihan penuh ke set awal rank, bukan tambahan nyawa. Penggunaan diproses manual oleh admin.' },
  ],
  rankColors: [
    { value: '#FFFFFF', label: 'Putih' }, { value: '#FF5555', label: 'Merah' }, { value: '#FFAA00', label: 'Emas' },
    { value: '#FFFF55', label: 'Kuning' }, { value: '#55FF55', label: 'Hijau' }, { value: '#55FFFF', label: 'Aqua' },
    { value: '#5555FF', label: 'Biru' }, { value: '#AA00AA', label: 'Ungu' }, { value: '#FF55FF', label: 'Pink' },
    { value: '#B98CF4', label: 'Ungu SLF' }, { value: '#E8C47C', label: 'Emas SLF' }
  ],
  rankStyles: [
    { value: 'normal', label: 'Normal' }, { value: 'bold', label: 'Tebal' },
    { value: 'italic', label: 'Miring' }, { value: 'bold_italic', label: 'Tebal + Miring' }
  ]
};
