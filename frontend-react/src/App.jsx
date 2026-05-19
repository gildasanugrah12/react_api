import { useEffect, useState } from 'react';

function App() {
  // Tempat menyimpan data yang diambil dari Laravel
  const [biodata, setBiodata] = useState(null);
  const [loading, setLoading] = useState(true);

  // Fungsi untuk mengambil data dari API Laravel
  useEffect(() => {
    fetch('http://127.0.0.1:8000/api/biodata') // URL API Laravel kamu
      .then((response) => response.json())
      .then((data) => {
        setBiodata(data); // Masukkan data ke dalam state
        setLoading(false); // Matikan status loading
      })
      .catch((error) => {
        console.error('Waduh, error saat ambil data:', error);
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial, sans-serif', textAlign: 'center' }}>
      <h1>Menghubungkan React dan Laravel API</h1>
      <hr style={{ width: '50%', margin: '20px auto' }} />

      {loading ? (
        <p>Sedang mengambil data dari dapur Laravel...</p>
      ) : biodata ? (
        <div style={{ background: '#f4f4f4', padding: '20px', borderRadius: '8px', display: 'inline-block' }}>
          <p><strong>Nama:</strong> {biodata.nama}</p>
          <p><strong>Kelas:</strong> {biodata.kelas}</p>
          <p><strong>Status:</strong> {biodata.status}</p>
        </div>
      ) : (
        <p style={{ color: 'red' }}>Gagal memuat data. Apakah server Laravel sudah dinyalakan?</p>
      )}
    </div>
  );
}

export default App;