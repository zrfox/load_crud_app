import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { fetchAllDrivers } from "../services/drivers";
import TableMUI from "../components/TableMUI";
import type { Driver } from "../../../shared/types/drivers";
import { driverColumns } from "../config/columns";

function DriversPage() {
const [drivers, setDrivers] = useState<Driver[]>([]);

async function fetchDrivers() {
    const fetchedDrivers = await fetchAllDrivers();
    setDrivers(fetchedDrivers);
}

    useEffect(() => {
        fetchDrivers();
    }, [])

// cast drivers as uknown before to Record<string, unknown>. Standard ts workaorund when refusing direct cast.
    return (
        <>
        <div>Drivers Page</div>
        <Link to="/drivers/create">(Create Driver)</Link>
            <TableMUI columns={driverColumns} data={drivers as unknown as Record<string, unknown>[]} getRowLink={row => `/drivers/${row.id}`} />
        </>
    )
}


export default DriversPage;
