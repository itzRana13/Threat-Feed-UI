import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ThreatFeed from './components/ThreatFeed'
import threatData from './mockThreatData.json'

createRoot(document.getElementById('app')!).render(
    <StrictMode>
        <ThreatFeed data={threatData} />
    </StrictMode>,
)

