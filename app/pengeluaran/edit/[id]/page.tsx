'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import useSWR from 'swr';
import Link from 'next/link';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function EditPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const { data: item, error } = useSWR(
    id ? `/api/pengeluaran/${id}` : null,
    fetcher
  );

  const [nama, setNama] = useState('');
  const [kuantitas, setKuantitas] = useState('');
  const [jumlah, setJumlah] = useState('');

  useEffect(() => {
    if (item) {
      setNama(item.nama);
      setKuantitas(item.kuantitas.toString());
      setJumlah(item.jumlah.toString());
    }
  }, [item]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const updatedItem = { nama, kuantitas, jumlah };

    await fetch(`/api/pengeluaran/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedItem),
    });

    router.push('/pengeluaran');
  };

  if (error) return <div>Gagal memuat</div>;
  if (!item) return <div>Memuat...</div>;

  return (
    <div>
      <h2 className="mb-4">Edit Pengeluaran</h2>
      <div className="card">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label htmlFor="nama" className="form-label">
                Nama Pengeluaran
              </label>
              <input
                type="text"
                className="form-control"
                id="nama"
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="kuantitas" className="form-label">
                Kuantitas
              </label>
              <input
                type="number"
                className="form-control"
                id="kuantitas"
                value={kuantitas}
                onChange={(e) => setKuantitas(e.target.value)}
                required
              />
            </div>
            <div className="mb-3">
              <label htmlFor="jumlah" className="form-label">
                Total Jumlah (Rp)
              </label>
              <input
                type="number"
                className="form-control"
                id="jumlah"
                value={jumlah}
                onChange={(e) => setJumlah(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-primary me-2">
              Simpan Perubahan
            </button>
            <Link href="/pengeluaran" className="btn btn-secondary">
              Batal
            </Link>
          </form>
        </div>
      </div>
    </div>
  );
}