import { Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
import { Link } from "react-router-dom";
import type { TableProps } from "../types/TableProps";


function TableMUI({ columns, data, getRowLink }: TableProps) {
    return (
        <>
            <Table stickyHeader aria-label="sticky table">
                <TableHead>
                    <TableRow>
                        {columns.map(col => <TableCell key={col.key}>{col.label}</TableCell>)}
                    </TableRow>
                </TableHead>
                <TableBody>
                    {data.map(row => (
                        <TableRow key={row.id as string}>
                            {columns.map(col => (
                                <TableCell key={col.key}>
                                    {col.key === 'id' && getRowLink
                                        ? <Link to={getRowLink(row)}>{String(row[col.key])}</Link>
                                        : String(row[col.key])}
                                </TableCell>
                            ))}
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </>
    )
}

export default TableMUI;
