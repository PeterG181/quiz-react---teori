'use client';

import { useState } from 'react';
import Link from 'next/link';
import React from 'react';
import useSWR, { mutate } from 'swr';

interface Expense {
  id: string;
  nama: string;
  kuantitas: number;
  jumlah: number;
}

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function PengeluaranPage() {
  const { data: expenses, error } = useSWR<Expense[]>(
    '/api/pengeluaran',
    fetcher
  );

  const [nama, setNama] = useState('');
  const [kuantitas, setKuantitas] = useState('');
  const [jumlah, setJumlah] = useState('');

  const handleAddItem = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nama || !kuantitas || !jumlah) return;

    const newItem = { nama, kuantitas, jumlah };

    await fetch('/api/pengeluaran', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newItem),
    });

    mutate('/api/pengeluaran');
    setNama('');
    setKuantitas('');
    setJumlah('');
  };

  const handleDeleteItem = async (id: string) => {
    await fetch(`/api/pengeluaran/${id}`, {
      method: 'DELETE',
    });
    mutate('/api/pengeluaran');
  };

  if (error) return <div>Gagal memuat data</div>;
  if (!expenses) return <div>Memuat...</div>;

  return (
    <div>
      <h2 className="mb-4">Catatan Pengeluaran Harian</h2>
      <Link href="/explore" className="btn btn-info mb-3">
        Lihat Halaman Eksplorasi
      </Link>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Tambah Pengeluaran Baru</h5>
          <form onSubmit={handleAddItem}>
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
                placeholder="Contoh: Sandwich Burger"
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
                placeholder="Contoh: 2"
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
                placeholder="Contoh: 50000"
                required
              />
            </div>
            <button type="submit" className="btn btn-primary">
              Tambah
            </button>
          </form>
        </div>
      </div>

      <h3>Daftar Pengeluaran</h3>
      {expenses.length === 0 ? (
        <p>Belum ada pengeluaran.</p>
      ) : (
        <ul className="list-group">
          {expenses.map((item) => (
            <li
              key={item.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <div>
                <Link
                  href={`/pengeluaran/${item.id}`}
                  className="text-decoration-none"
                >
                  <strong className="text-dark">
                    {item.nama} ({item.kuantitas} pcs)
                  </strong>
                </Link>
                <br />
                <small>Rp {item.jumlah.toLocaleString('id-ID')}</small>
              </div>
              <div>
                <Link
                  href={`/pengeluaran/edit/${item.id}`}
                  className="btn btn-warning btn-sm me-2"
                >
                  Edit
                </Link>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDeleteItem(item.id)}
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
} 