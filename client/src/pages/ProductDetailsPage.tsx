import DetailsPageComp from "../components/DetailsPageComp";
import type { Product } from "../../../shared/types/products";
import { fetchProductById, updateProductById, deleteProductById } from "../services/products";
import { productColumns } from "../config/columns";
import { parseProductValues } from "../config/parse";


function ProductDetailsPage() {
    return (
        <DetailsPageComp<Product>
            columns={productColumns}
            backTo={{ path: "/products", label: "Back to Products" }}
            fetchById={fetchProductById}
            updateById={(id, values) => updateProductById(id, parseProductValues(values))}
            deleteById={deleteProductById}
        />
    )
}

export default ProductDetailsPage;
