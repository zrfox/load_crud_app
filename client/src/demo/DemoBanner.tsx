// A thin strip across the top of the hosted demo: says where the data lives
// and lets the visitor put it back to the seed data.

import { resetDemoData } from './mockApi';

function DemoBanner() {
    function handleReset() {
        resetDemoData();
        window.location.reload();
    }

    return (
        <div
            role="note"
            style={{
                display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '8px 16px',
                padding: '6px 12px', fontSize: 13, background: '#fff4e5', color: '#663c00', borderBottom: '1px solid #ffd8a8',
            }}
        >
            <span>Demo mode: changes are saved in your browser only. The real app uses an Express API with Firestore.</span>
            <button type="button" onClick={handleReset} style={{ font: 'inherit', cursor: 'pointer' }}>
                Reset demo data
            </button>
        </div>
    );
}

export default DemoBanner;
