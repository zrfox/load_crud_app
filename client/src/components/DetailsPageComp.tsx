import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import type { Column } from "../types/Column";


interface DetailsPageCompProps<T> {
    columns: Column[];
    backTo: { path: string; label: string };
    fetchById: (id: string) => Promise<T>;
    updateById: (id: string, values: Record<string, string>) => Promise<T>;
    deleteById: (id: string) => Promise<void>;
}

// render any field value as a string for display / form prefill
function toFormValue(value: unknown): string {
    if (value === null || value === undefined) return '';
    if (typeof value === 'string') return value;
    if (typeof value === 'object') return JSON.stringify(value);
    return String(value);
}

function DetailsPageComp<T>({ columns, backTo, fetchById, updateById, deleteById }: DetailsPageCompProps<T>) {

    const [entity, setEntity] = useState<T>();
    const [editing, setEditing] = useState(false);
    const [values, setValues] = useState<Record<string, string>>({});
    const [error, setError] = useState<string | null>(null);
    const { id } = useParams();
    const navigate = useNavigate();

    // maybe refactor these so we don't have a new async fetch definition for every page
    async function fetchEntity(id: string) {
        const fetched = await fetchById(id);
        setEntity(fetched);
    }

    useEffect(() => {
        if (!id) return;
        fetchEntity(id);
    }, [id])

    function startEditing() {
        // prefill form with current values (including non-editable ones so they round-trip on update)
        setValues(Object.fromEntries(
            columns.map(col => [col.key, toFormValue((entity as Record<string, unknown> | undefined)?.[col.key])])
        ));
        setEditing(true);
    }

    async function handleSave() {
        if (!id) return;
        try {
            const updated = await updateById(id, values);
            setEntity(updated);
            setEditing(false);
            setError(null);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update');
        }
    }

    async function handleDelete() {
        if (!id) return;
        try {
            await deleteById(id);
            navigate(backTo.path);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to delete');
        }
    }

    return (
        <>
        <Link to={backTo.path}>({backTo.label})</Link>
            {columns.map((col) => {
                return (
                <div key={col.key}>
                    <strong>{col.label}:</strong>
                    {editing && col.key !== 'id' && col.key !== 'createdAt'
                        ? <input
                            value={values[col.key] ?? ''}
                            onChange={e => setValues({ ...values, [col.key]: e.target.value })}
                          />
                        : toFormValue((entity as Record<string, unknown> | undefined)?.[col.key])}
                </div>
            )})}
            {editing
                ? <>
                    <button onClick={handleSave}>Save</button>
                    <button onClick={() => setEditing(false)}>Cancel</button>
                  </>
                : <>
                    <button onClick={startEditing}>Edit</button>
                    <button onClick={handleDelete}>Delete</button>
                  </>}
            {error && <div>{error}</div>}
        </>
    )
}

export default DetailsPageComp;
