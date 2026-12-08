import CreationPageComp from "../components/CreationPageComp";
import { createShipper } from "../services/shippers";
import { shipperColumns } from "../config/columns";
import { parseShipperValues } from "../config/parse";


function ShipperCreationPage() {
    return (
        <CreationPageComp
            columns={shipperColumns}
            backTo={{ path: "/shippers", label: "Back to Shippers" }}
            create={values => createShipper(parseShipperValues(values))}
        />
    )
}

export default ShipperCreationPage;
