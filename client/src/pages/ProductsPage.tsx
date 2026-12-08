import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchAllProducts } from "../services/products";
import TableMUI from "../components/TableMUI";
import type { Product } from "../../../shared/types/products";
import { productColumns } from "../config/columns";

function ProductsPage() {
const [products, setProducts] = useState<Product[]>([]);

async function fetchProducts() {
    const fetchedProducts = await fetchAllProducts();
    setProducts(fetchedProducts);
}

    useEffect(() => {
        fetchProducts();
    }, [])

// cast products as uknown before to Record<string, unknown>. Standard ts workaorund when refusing direct cast.
    return (
        <>
        <div>Products Page</div>
        <Link to="/products/create">(Create Product)</Link>
            <TableMUI columns={productColumns} data={products as unknown as Record<string, unknown>[]} getRowLink={row => `/products/${row.id}`} />
        </>
    )
}


export default ProductsPage;
