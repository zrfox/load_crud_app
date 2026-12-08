import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchAllShippers } from "../services/shippers";
import TableMUI from "../components/TableMUI";
import type { Shipper } from "../../../shared/types/shippers";
import { shipperColumns } from "../config/columns";

function ShippersPage() {
const [shippers, setShippers] = useState<Shipper[]>([]);

async function fetchShippers() {
    const fetchedShippers = await fetchAllShippers();
    setShippers(fetchedShippers);
}

    useEffect(() => {
        fetchShippers();
    }, [])

// cast shippers as uknown before to Record<string, unknown>. Standard ts workaorund when refusing direct cast.
    return (
        <>
        <div>Shippers Page</div>
        <Link to="/shippers/create">(Create Shipper)</Link>
            <TableMUI columns={shipperColumns} data={shippers as unknown as Record<string, unknown>[]} getRowLink={row => `/shippers/${row.id}`} />
        </>
    )
}


export default ShippersPage;
