import DetailsPageComp from "../components/DetailsPageComp";
import type { Load } from "../../../shared/types/loads";
import { fetchLoadById, updateLoadById, deleteLoadById } from "../services/loads";
import { loadColumns } from "../config/columns";
import { parseLoadValues } from "../config/parse";


function LoadDetailsPage() {
    return (
        <DetailsPageComp<Load>
            columns={loadColumns}
            backTo={{ path: "/loads", label: "Back to Loads" }}
            fetchById={fetchLoadById}
            updateById={(id, values) => updateLoadById(id, parseLoadValues(values))}
            deleteById={deleteLoadById}
        />
    )
}

export default LoadDetailsPage;
