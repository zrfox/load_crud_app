import CreationPageComp from "../components/CreationPageComp";
import { createProduct } from "../services/products";
import { productColumns } from "../config/columns";
import { parseProductValues } from "../config/parse";


function ProductCreationPage() {
    return (
        <CreationPageComp
            columns={productColumns}
            backTo={{ path: "/products", label: "Back to Products" }}
            create={values => createProduct(parseProductValues(values))}
        />
    )
}

export default ProductCreationPage;
