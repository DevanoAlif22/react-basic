import { Link, useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";

type Product = {
  id: number;
  name?: string;
  price: number;
  category?: string;
};

const products: Product[] = [
  { id: 1, name: "Laptop Asus", price: 15000000, category: "Electronics" },
  { id: 2, name: "Meja Belajar", price: 750000, category: "Furniture" },
  { id: 3, name: "Buku JavaScript", price: 120000 },
  { id: 4, price: 50000 }, // anonymous product
];

const ProductListPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const handleSortValueChange = (sortValue: string) => {
    searchParams.set("sort", sortValue);
    setSearchParams(searchParams);
  };

  // ambil value sort dari query string
  const sortValue = searchParams.get("sort");

  // sort products sesuai sortValue
  const sortedProducts = [...products].sort((a, b) => {
    if (sortValue === "asc") return a.price - b.price;
    if (sortValue === "desc") return b.price - a.price;
    return 0; // default tanpa sort
  });

  return (
    <div>
      <h1>Product List Page</h1>
      <p>This is the product list page.</p>
      <Link to="/product/product-slug-1/1">Go to Product 1</Link>
      <p>Sort : {sortValue}</p>
      <p>Name : {searchParams.get("name")}</p>

      <button onClick={() => handleSortValueChange("asc")}>
        Sort price asc
      </button>
      <button onClick={() => handleSortValueChange("desc")}>
        Sort price desc
      </button>

      <h2>Products</h2>
      <div style={{ display: "flex", gap: "10px" }}>
        {sortedProducts.map((product) => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            category={product.category}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductListPage;
