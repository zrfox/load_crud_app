// Component tests for the generic list/details/creation pages with fetch mocked.
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import DriversPage from '../pages/DriversPage';
import DriverDetailsPage from '../pages/DriverDetailsPage';
import DriverCreationPage from '../pages/DriverCreationPage';

const fetchMock = vi.fn();
vi.stubGlobal('fetch', fetchMock);

function jsonRes(body: unknown, ok = true) {
    return { ok, json: async () => body };
}

const driver = { id: 'driver-1', fullName: 'Doctor Evil', status: 'available' };

beforeEach(() => fetchMock.mockReset());

describe('DriversPage', () => {
    it('lists drivers with a link to each details page', async () => {
        fetchMock.mockResolvedValueOnce(jsonRes([driver]));
        render(<MemoryRouter initialEntries={['/drivers']}><DriversPage /></MemoryRouter>);
        expect(await screen.findByText('Doctor Evil')).toBeTruthy();
        expect(screen.getByRole('link', { name: 'driver-1' }).getAttribute('href')).toBe('/drivers/driver-1');
    });
});

describe('DriverDetailsPage', () => {
    function renderDetails() {
        return render(
            <MemoryRouter initialEntries={['/drivers/driver-1']}>
                <Routes>
                    <Route path="/drivers" element={<div>drivers list</div>} />
                    <Route path="/drivers/:id" element={<DriverDetailsPage />} />
                </Routes>
            </MemoryRouter>
        );
    }

    it('fetches and shows the driver fields', async () => {
        fetchMock.mockResolvedValueOnce(jsonRes(driver));
        renderDetails();
        expect(await screen.findByText('Doctor Evil')).toBeTruthy();
        expect(fetchMock).toHaveBeenCalledWith('/api/drivers/driver-1');
    });

    it('updates the driver through edit/save', async () => {
        fetchMock.mockResolvedValueOnce(jsonRes(driver)); // initial fetch
        renderDetails();
        await screen.findByText('Doctor Evil');
        await userEvent.click(screen.getByRole('button', { name: 'Edit' }));
        const inputs = screen.getAllByRole('textbox');
        await userEvent.clear(inputs[0]);
        await userEvent.type(inputs[0], 'Mini Me');
        fetchMock.mockResolvedValueOnce(jsonRes({ ...driver, fullName: 'Mini Me' })); // PUT
        await userEvent.click(screen.getByRole('button', { name: 'Save' }));
        expect(await screen.findByText('Mini Me')).toBeTruthy();
        const [url, init] = fetchMock.mock.calls.at(-1)!;
        expect(url).toBe('/api/drivers/driver-1');
        expect(init.method).toBe('PUT');
        expect(JSON.parse(init.body)).toEqual({ fullName: 'Mini Me', status: 'available' });
    });

    it('deletes the driver and navigates back to the list', async () => {
        fetchMock.mockResolvedValueOnce(jsonRes(driver));
        renderDetails();
        await screen.findByText('Doctor Evil');
        fetchMock.mockResolvedValueOnce(jsonRes(null)); // DELETE
        await userEvent.click(screen.getByRole('button', { name: 'Delete' }));
        expect(await screen.findByText('drivers list')).toBeTruthy();
        expect(fetchMock).toHaveBeenCalledWith('/api/drivers/driver-1', { method: 'DELETE' });
    });
});

describe('DriverCreationPage', () => {
    it('creates a driver and navigates back to the list', async () => {
        render(
            <MemoryRouter initialEntries={['/drivers/create']}>
                <Routes>
                    <Route path="/drivers" element={<div>drivers list</div>} />
                    <Route path="/drivers/create" element={<DriverCreationPage />} />
                </Routes>
            </MemoryRouter>
        );
        const inputs = screen.getAllByRole('textbox');
        await userEvent.type(inputs[0], 'Scott Evil');
        await userEvent.type(inputs[1], 'unavailable');
        fetchMock.mockResolvedValueOnce(jsonRes({ id: 'driver-3', fullName: 'Scott Evil', status: 'unavailable' }));
        await userEvent.click(screen.getByRole('button', { name: 'Create' }));
        expect(await screen.findByText('drivers list')).toBeTruthy();
        const [url, init] = fetchMock.mock.calls.at(-1)!;
        expect(url).toBe('/api/drivers');
        expect(JSON.parse(init.body)).toEqual({ fullName: 'Scott Evil', status: 'unavailable' });
    });

    it('shows an error and stays on the page when the API fails', async () => {
        render(
            <MemoryRouter initialEntries={['/drivers/create']}>
                <Routes>
                    <Route path="/drivers/create" element={<DriverCreationPage />} />
                </Routes>
            </MemoryRouter>
        );
        fetchMock.mockResolvedValueOnce(jsonRes(null, false));
        await userEvent.click(screen.getByRole('button', { name: 'Create' }));
        expect(await screen.findByText('Failed to create driver')).toBeTruthy();
    });
});
