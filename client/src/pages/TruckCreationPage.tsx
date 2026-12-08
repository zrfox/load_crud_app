import CreationPageComp from "../components/CreationPageComp";
import { createTruck } from "../services/trucks";
import { truckColumns } from "../config/columns";
import { parseTruckValues } from "../config/parse";


function TruckCreationPage() {
    return (
        <CreationPageComp
            columns={truckColumns}
            backTo={{ path: "/trucks", label: "Back to Trucks" }}
            create={values => createTruck(parseTruckValues(values))}
        />
    )
}

export default TruckCreationPage;
