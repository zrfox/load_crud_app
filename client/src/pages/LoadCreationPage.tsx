import CreationPageComp from "../components/CreationPageComp";
import { createLoad } from "../services/loads";
import { loadColumns } from "../config/columns";
import { parseLoadValues } from "../config/parse";


function LoadCreationPage() {
    return (
        <CreationPageComp
            columns={loadColumns}
            backTo={{ path: "/loads", label: "Back to Loads" }}
            create={values => createLoad(parseLoadValues(values))}
        />
    )
}

export default LoadCreationPage;
