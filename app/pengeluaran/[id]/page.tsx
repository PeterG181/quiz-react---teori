'use client';

import { useParams } from 'next/navigation';
import Link from 'next/link';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function DetailPengeluaranPage() {
  const params = useParams();
  const id = params.id as string;

  const { data: item, error } = useSWR(
    id ? `/api/pengeluaran/${id}` : null,
    fetcher
  );

  if (error) return <div>Item tidak ditemukan</div>;
  if (!item) return <div>Memuat...</div>;

  return (
    <div>
      <h2 className="mb-3">Detail Pengeluaran</h2>
      <div className="card">
        <div className="card-header">
          <strong>ID Pengeluaran:</strong> {item.id}
        </div>
        <div className="card-body">
          <h4 className="card-title">{item.nama}</h4>
          <p className="card-text fs-5 mb-1">
            Kuantitas: <strong>{item.kuantitas} pcs</strong>
          </p>
          <p className="card-text fs-5">
            Total Jumlah:{' '}
            <strong>Rp {item.jumlah.toLocaleString('id-ID')}</strong>
          </p>
        </div>
      </div>

      <Link href="/pengeluaran" className="btn btn-secondary mt-3">
        Kembali ke Daftar
      </Link>
    </div>
  );
}