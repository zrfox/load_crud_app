import DetailsPageComp from "../components/DetailsPageComp";
import type { Shipper } from "../../../shared/types/shippers";
import { fetchShipperById, updateShipperById, deleteShipperById } from "../services/shippers";
import { shipperColumns } from "../config/columns";
import { parseShipperValues } from "../config/parse";


function ShipperDetailsPage() {
    return (
        <DetailsPageComp<Shipper>
            columns={shipperColumns}
            backTo={{ path: "/shippers", label: "Back to Shippers" }}
            fetchById={fetchShipperById}
            updateById={(id, values) => updateShipperById(id, parseShipperValues(values))}
            deleteById={deleteShipperById}
        />
    )
}

export default ShipperDetailsPage;
