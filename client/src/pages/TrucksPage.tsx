import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchAllTrucks } from "../services/trucks";
import TableMUI from "../components/TableMUI";
import type { Truck } from "../../../shared/types/trucks";
import { truckColumns } from "../config/columns";

function TrucksPage() {
const [trucks, setTrucks] = useState<Truck[]>([]);

async function fetchTrucks() {
    const fetchedTrucks = await fetchAllTrucks();
    setTrucks(fetchedTrucks);
}

    useEffect(() => {
        fetchTrucks();
    }, [])

// cast trucks as uknown before to Record<string, unknown>. Standard ts workaorund when refusing direct cast.
    return (
        <>
        <div>Trucks Page</div>
        <Link to="/trucks/create">(Create Truck)</Link>
            <TableMUI columns={truckColumns} data={trucks as unknown as Record<string, unknown>[]} getRowLink={row => `/trucks/${row.id}`} />
        </>
    )
}


export default TrucksPage;
