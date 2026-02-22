function DifficultyBadge({ difficulty }) {
    const label = difficulty || 'MEDIUM'
    const cls = label.toLowerCase()

    return (
        <span className={`difficulty-badge ${cls}`}>
            {label}
        </span>
    )
}

export default DifficultyBadge
