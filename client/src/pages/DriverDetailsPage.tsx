import DetailsPageComp from "../components/DetailsPageComp";
import type { Driver } from "../../../shared/types/drivers";
import { fetchDriverById, updateDriverById, deleteDriverById } from "../services/drivers";
import { driverColumns } from "../config/columns";
import { parseDriverValues } from "../config/parse";


function DriverDetailsPage() {
    return (
        <DetailsPageComp<Driver>
            columns={driverColumns}
            backTo={{ path: "/drivers", label: "Back to Drivers" }}
            fetchById={fetchDriverById}
            updateById={(id, values) => updateDriverById(id, parseDriverValues(values))}
            deleteById={deleteDriverById}
        />
    )
}

export default DriverDetailsPage;
