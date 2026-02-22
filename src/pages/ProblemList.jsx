import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getProblems } from '../api'
import DifficultyBadge from '../components/DifficultyBadge'

function ProblemList() {
    const [problems, setProblems] = useState([])
    const [search, setSearch] = useState('')
    const [filter, setFilter] = useState('all')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getProblems()
            .then((res) => {
                setProblems(res.data)
                setLoading(false)
            })
            .catch((err) => {
                console.error('Failed to load problems:', err)
                setLoading(false)
            })
    }, [])

    const easyCount = problems.filter((p) => p.difficulty === 'EASY').length
    const mediumCount = problems.filter((p) => p.difficulty === 'MEDIUM').length
    const hardCount = problems.filter((p) => p.difficulty === 'HARD').length

    const filtered = problems.filter((p) => {
        const matchesSearch = !search || p.title.toLowerCase().includes(search.toLowerCase())
        const matchesFilter = filter === 'all' || p.difficulty === filter
        return matchesSearch && matchesFilter
    })

    const filterOptions = ['all', 'EASY', 'MEDIUM', 'HARD']

    return (
        <main className="page-container">
            {/* Header */}
            <div className="page-header">
                <h1>Low-Level Design Problems</h1>
                <p>Practice designing real-world systems. Write code, run it, and get AI-powered feedback.</p>
            </div>

            {/* Stats */}
            <div className="stats-bar">
                <div className="stat-card">
                    <span className="stat-value">{problems.length}</span>
                    <span className="stat-label">Total Problems</span>
                </div>
                <div className="stat-card">
                    <span className="stat-value">{easyCount}</span>
                    <span className="stat-label">Easy</span>
                </div>
                <div className="stat-card">
                    <span className="stat-value">{mediumCount}</span>
                    <span className="stat-label">Medium</span>
                </div>
                <div className="stat-card">
                    <span className="stat-value">{hardCount}</span>
                    <span className="stat-label">Hard</span>
                </div>
            </div>

            {/* Filters */}
            <div className="filter-bar">
                <div className="search-wrapper">
                    <span className="search-icon">🔍</span>
                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search problems..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                {filterOptions.map((f) => (
                    <button
                        key={f}
                        className={`filter-btn ${filter === f ? 'active' : ''}`}
                        onClick={() => setFilter(f)}
                    >
                        {f === 'all' ? 'All' : f.charAt(0) + f.slice(1).toLowerCase()}
                    </button>
                ))}
            </div>

            {/* Problem Table */}
            <div className="problem-table">
                <div className="problem-table-header">
                    <span>#</span>
                    <span>Title</span>
                    <span>Difficulty</span>
                    <span>Tags</span>
                </div>
                <div id="problem-list">
                    {loading ? (
                        <div className="loading-state">
                            <div className="spinner-large"></div>
                            <span>Loading problems...</span>
                        </div>
                    ) : filtered.length === 0 ? (
                        <div className="empty-state">
                            <span>No problems found.</span>
                        </div>
                    ) : (
                        filtered.map((problem, index) => (
                            <Link
                                key={problem.id}
                                to={`/problem/${problem.slug}`}
                                className="problem-row"
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                <span className="problem-number">{index + 1}</span>
                                <span className="problem-title">{problem.title}</span>
                                <span>
                                    <DifficultyBadge difficulty={problem.difficulty} />
                                </span>
                                <span className="problem-tags">
                                    {problem.tags &&
                                        problem.tags.split(',').map((tag, i) => (
                                            <span key={i} className="tag">
                                                {tag.trim()}
                                            </span>
                                        ))}
                                </span>
                            </Link>
                        ))
                    )}
                </div>
            </div>
        </main>
    )
}

export default ProblemList
