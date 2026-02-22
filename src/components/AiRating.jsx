import { useEffect, useRef } from 'react'

function AiRating({ rating, feedback }) {
    const circleRef = useRef(null)
    const circumference = 97.4

    useEffect(() => {
        if (circleRef.current && rating != null) {
            const offset = circumference - (rating / 10) * circumference
            circleRef.current.style.strokeDashoffset = offset
        }
    }, [rating])

    const getColor = () => {
        if (rating >= 8) return 'var(--success)'
        if (rating >= 5) return 'var(--warning)'
        return 'var(--error)'
    }

    const formatFeedback = (text) => {
        if (!text) return ''
        return text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/## (.*)/g, '<h2>$1</h2>')
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/✅/g, '<span style="color: var(--success)">✅</span>')
            .replace(/⚠️/g, '<span style="color: var(--warning)">⚠️</span>')
            .replace(/❌/g, '<span style="color: var(--error)">❌</span>')
            .replace(/\n/g, '<br/>')
    }

    return (
        <div className="ai-rating-panel visible">
            <div className="rating-header">
                <div className="rating-circle">
                    <svg viewBox="0 0 36 36">
                        <circle className="bg" cx="18" cy="18" r="15.5" />
                        <circle
                            ref={circleRef}
                            className="progress"
                            cx="18"
                            cy="18"
                            r="15.5"
                            strokeDasharray={circumference}
                            strokeDashoffset={circumference}
                            stroke={getColor()}
                        />
                    </svg>
                    <span className="value" style={{ color: getColor() }}>
                        {rating != null ? rating : '-'}
                    </span>
                </div>
                <div className="rating-label">
                    <strong>AI Code Review</strong>
                    <span>Based on design patterns, SOLID principles, and code quality</span>
                </div>
            </div>
            <div
                className="ai-feedback"
                dangerouslySetInnerHTML={{
                    __html: feedback
                        ? formatFeedback(feedback)
                        : 'Submit your code to receive AI-powered feedback...',
                }}
            />
        </div>
    )
}

export default AiRating
