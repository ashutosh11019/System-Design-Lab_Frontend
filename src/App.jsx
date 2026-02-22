import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import ProblemList from './pages/ProblemList'
import Workspace from './pages/Workspace'

function App() {
    return (
        <>
            <Navbar />
            <Routes>
                <Route path="/" element={<ProblemList />} />
                <Route path="/problem/:slug" element={<Workspace />} />
            </Routes>
        </>
    )
}

export default App
