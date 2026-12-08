import CreationPageComp from "../components/CreationPageComp";
import { createDriver } from "../services/drivers";
import { driverColumns } from "../config/columns";
import { parseDriverValues } from "../config/parse";


function DriverCreationPage() {
    return (
        <CreationPageComp
            columns={driverColumns}
            backTo={{ path: "/drivers", label: "Back to Drivers" }}
            create={values => createDriver(parseDriverValues(values))}
        />
    )
}

export default DriverCreationPage;
