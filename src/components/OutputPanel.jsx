import { useState } from 'react'
import AiRating from './AiRating'

function OutputPanel({ outputContent, aiRating, aiFeedback }) {
    const [activeTab, setActiveTab] = useState('output')

    return (
        <div className="output-panel">
            <div className="output-header">
                <button
                    className={`output-tab ${activeTab === 'output' ? 'active' : ''}`}
                    onClick={() => setActiveTab('output')}
                >
                    Console
                </button>
                <button
                    className={`output-tab ${activeTab === 'rating' ? 'active' : ''}`}
                    onClick={() => setActiveTab('rating')}
                >
                    AI Rating
                </button>
            </div>

            {activeTab === 'output' ? (
                <div
                    className="output-body"
                    dangerouslySetInnerHTML={{
                        __html: outputContent || '<span style="color: var(--text-muted);">Click "Run Code" to compile and execute your solution...</span>',
                    }}
                />
            ) : (
                <AiRating rating={aiRating} feedback={aiFeedback} />
            )}
        </div>
    )
}

export default OutputPanel
