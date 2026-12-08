import DetailsPageComp from "../components/DetailsPageComp";
import type { Truck } from "../../../shared/types/trucks";
import { fetchTruckById, updateTruckById, deleteTruckById } from "../services/trucks";
import { truckColumns } from "../config/columns";
import { parseTruckValues } from "../config/parse";


function TruckDetailsPage() {
    return (
        <DetailsPageComp<Truck>
            columns={truckColumns}
            backTo={{ path: "/trucks", label: "Back to Trucks" }}
            fetchById={fetchTruckById}
            updateById={(id, values) => updateTruckById(id, parseTruckValues(values))}
            deleteById={deleteTruckById}
        />
    )
}

export default TruckDetailsPage;
