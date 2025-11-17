import Link from 'next/link';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
}

interface ProductResponse {
  products: Product[];
}

async function getProducts(): Promise<ProductResponse> {
  const res = await fetch('https://dummyjson.com/products?limit=10');
  if (!res.ok) {
    throw new Error('Failed to fetch data');
  }
  return res.json();
}

export default async function ExplorePage() {
  const data = await getProducts();

  return (
    <div>
      <h2 className="mb-4">Eksplorasi Produk (API Eksternal)</h2>
      <Link href="/pengeluaran" className="btn btn-secondary mb-3">
        Kembali ke Catatan
      </Link>
      
      <div className="row">
        {data.products.map((product) => (
          <div key={product.id} className="col-md-6 mb-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text">{product.description}</p>
                <p className="card-text">
                  <strong>Harga: ${product.price}</strong>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}