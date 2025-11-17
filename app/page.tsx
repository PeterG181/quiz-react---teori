import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <h1 className="mb-3">Quiz React Praktikum</h1>
      <div className="card">
        <div className="card-body">
          <h5 className="card-title">Informasi Mahasiswa</h5>
          <p className="card-text">
            <strong>Nama:</strong> Peter Gunawan
            <br />
            <strong>NIM:</strong> 535240123
            <br />
            <strong>Topik:</strong> Catatan Pengeluaran Harian
          </p>
          <Link href="/pengeluaran" className="btn btn-primary">
            Mulai ke Aplikasi
          </Link>
        </div>
      </div>
    </div>
  );
}