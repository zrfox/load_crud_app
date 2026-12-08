import { Routes, Route, Link } from 'react-router-dom'
import LoadCreationPage from './pages/LoadCreationPage'
import LoadsPage from './pages/LoadsPage'
import LoadDetailsPage from './pages/LoadDetailsPage'
import DriverCreationPage from './pages/DriverCreationPage'
import DriversPage from './pages/DriversPage'
import DriverDetailsPage from './pages/DriverDetailsPage'
import ProductCreationPage from './pages/ProductCreationPage'
import ProductsPage from './pages/ProductsPage'
import ProductDetailsPage from './pages/ProductDetailsPage'
import ShipperCreationPage from './pages/ShipperCreationPage'
import ShippersPage from './pages/ShippersPage'
import ShipperDetailsPage from './pages/ShipperDetailsPage'
import TruckCreationPage from './pages/TruckCreationPage'
import TrucksPage from './pages/TrucksPage'
import TruckDetailsPage from './pages/TruckDetailsPage'

function App() {
    return (
        <>
        <nav>
            <Link to="/loads">Loads</Link>{' | '}
            <Link to="/drivers">Drivers</Link>{' | '}
            <Link to="/trucks">Trucks</Link>{' | '}
            <Link to="/shippers">Shippers</Link>{' | '}
            <Link to="/products">Products</Link>
        </nav>
        <Routes>
            <Route path="/loads" element={<LoadsPage />} />
            <Route path="/loads/create" element={<LoadCreationPage />} />
            <Route path="/loads/:id" element={<LoadDetailsPage />} />
            <Route path="/drivers" element={<DriversPage />} />
            <Route path="/drivers/create" element={<DriverCreationPage />} />
            <Route path="/drivers/:id" element={<DriverDetailsPage />} />
            <Route path="/trucks" element={<TrucksPage />} />
            <Route path="/trucks/create" element={<TruckCreationPage />} />
            <Route path="/trucks/:id" element={<TruckDetailsPage />} />
            <Route path="/shippers" element={<ShippersPage />} />
            <Route path="/shippers/create" element={<ShipperCreationPage />} />
            <Route path="/shippers/:id" element={<ShipperDetailsPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/create" element={<ProductCreationPage />} />
            <Route path="/products/:id" element={<ProductDetailsPage />} />
        </Routes>
        </>
    )
}

export default App
