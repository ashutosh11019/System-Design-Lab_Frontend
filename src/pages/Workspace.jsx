import { useState, useEffect, useRef, useCallback } from 'react'
import { useParams } from 'react-router-dom'
import Editor from '@monaco-editor/react'
import { getProblemBySlug, runCode, submitCode } from '../api'
import DifficultyBadge from '../components/DifficultyBadge'
import OutputPanel from '../components/OutputPanel'

function Workspace() {
    const { slug } = useParams()
    const [problem, setProblem] = useState(null)
    const [loading, setLoading] = useState(true)
    const [files, setFiles] = useState({})
    const [activeFile, setActiveFile] = useState(null)
    const [starterCode, setStarterCode] = useState({})
    const [outputContent, setOutputContent] = useState('')
    const [aiRating, setAiRating] = useState(null)
    const [aiFeedback, setAiFeedback] = useState(null)
    const [isRunning, setIsRunning] = useState(false)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [showNewFileModal, setShowNewFileModal] = useState(false)
    const [newFileName, setNewFileName] = useState('')

    const editorRef = useRef(null)
    const resizerRef = useRef(null)
    const descPanelRef = useRef(null)

    // Load problem data
    useEffect(() => {
        getProblemBySlug(slug)
            .then((res) => {
                const p = res.data
                setProblem(p)

                let parsed = {}
                try {
                    parsed = JSON.parse(p.starterCode || '{}')
                } catch {
                    parsed = {}
                }

                setStarterCode(parsed)
                setFiles({ ...parsed })
                const firstFile = parsed['Main.java'] !== undefined ? 'Main.java' : Object.keys(parsed)[0]
                setActiveFile(firstFile || null)
                setLoading(false)
            })
            .catch((err) => {
                console.error('Failed to load problem:', err)
                setLoading(false)
            })
    }, [slug])

    const handleEditorMount = (editor) => {
        editorRef.current = editor
    }

    const switchFile = useCallback(
        (name) => {
            if (activeFile && editorRef.current) {
                setFiles((prev) => ({ ...prev, [activeFile]: editorRef.current.getValue() }))
            }
            setActiveFile(name)
        },
        [activeFile]
    )

    const deleteFile = (name, e) => {
        e.stopPropagation()
        if (Object.keys(files).length <= 1) return
        if (name === 'Main.java') {
            setOutputContent('<span class="error">Cannot delete Main.java — it is the entry point.</span>')
            return
        }
        const updated = { ...files }
        delete updated[name]
        setFiles(updated)
        if (activeFile === name) setActiveFile(Object.keys(updated)[0])
    }

    const createNewFile = () => {
        let name = newFileName.trim()
        if (!name) return
        if (!name.endsWith('.java')) name += '.java'
        if (files[name]) {
            setOutputContent(`<span class="error">File "${name}" already exists.</span>`)
            setShowNewFileModal(false)
            return
        }
        const className = name.replace('.java', '')
        setFiles((prev) => ({
            ...prev,
            [name]: `public class ${className} {\n    // TODO: Implement ${className}\n}\n`,
        }))
        setActiveFile(name)
        setShowNewFileModal(false)
        setNewFileName('')
    }

    const getLatestFiles = () => {
        const current = { ...files }
        if (activeFile && editorRef.current) {
            current[activeFile] = editorRef.current.getValue()
        }
        return current
    }

    const escapeHtml = (str) => {
        if (!str) return ''
        const div = document.createElement('div')
        div.textContent = str
        return div.innerHTML
    }

    // Run Code
    const handleRun = async () => {
        setIsRunning(true)
        setOutputContent('<span style="color: var(--text-muted);">⏳ Compiling and running your code...</span>')
        try {
            const res = await runCode(problem.id, getLatestFiles())
            const r = res.data
            let output = ''
            if (r.compiled) {
                output += '<span class="success">✓ Compilation successful!</span>\n\n'
                output += `<strong>Output:</strong>\n${escapeHtml(r.runtimeOutput || '(no output)')}\n`
            } else {
                output += '<span class="error">✗ Compilation Error</span>\n\n'
                output += escapeHtml(r.compilationOutput || 'Unknown error')
            }
            setOutputContent(output)
        } catch (err) {
            setOutputContent(`<span class="error">Error: ${escapeHtml(err.message)}</span>`)
        } finally {
            setIsRunning(false)
        }
    }

    // Submit Code
    const handleSubmit = async () => {
        setIsSubmitting(true)
        setOutputContent('<span style="color: var(--text-muted);">⏳ Compiling, running, and requesting AI review...</span>')
        try {
            const res = await submitCode(problem.id, getLatestFiles())
            const r = res.data
            let output = ''
            if (r.compiled) {
                output += '<span class="success">✓ Compilation successful!</span>\n\n'
                output += `<strong>Output:</strong>\n${escapeHtml(r.runtimeOutput || '(no output)')}\n`
            } else {
                output += '<span class="error">✗ Compilation Error</span>\n\n'
                output += escapeHtml(r.compilationOutput || 'Unknown error')
            }
            setOutputContent(output)
            setAiRating(r.aiRating)
            setAiFeedback(r.aiFeedback)
        } catch (err) {
            setOutputContent(`<span class="error">Error: ${escapeHtml(err.message)}</span>`)
        } finally {
            setIsSubmitting(false)
        }
    }

    // Reset Code
    const handleReset = () => {
        if (window.confirm('Reset all files to starter code? Your changes will be lost.')) {
            setFiles({ ...starterCode })
            const firstFile = starterCode['Main.java'] !== undefined ? 'Main.java' : Object.keys(starterCode)[0]
            setActiveFile(firstFile || null)
            setOutputContent('Files reset to starter code.')
            setAiRating(null)
            setAiFeedback(null)
        }
    }

    // Resizer drag
    useEffect(() => {
        const resizer = resizerRef.current
        const descPanel = descPanelRef.current
        if (!resizer || !descPanel) return

        let isResizing = false

        const onMouseDown = (e) => {
            isResizing = true
            resizer.classList.add('active')
            document.body.style.cursor = 'col-resize'
            document.body.style.userSelect = 'none'
            e.preventDefault()
        }

        const onMouseMove = (e) => {
            if (!isResizing) return
            const container = descPanel.parentElement
            const rect = container.getBoundingClientRect()
            let w = e.clientX - rect.left
            w = Math.max(250, Math.min(w, rect.width - 450))
            descPanel.style.width = w + 'px'
        }

        const onMouseUp = () => {
            if (isResizing) {
                isResizing = false
                resizer.classList.remove('active')
                document.body.style.cursor = ''
                document.body.style.userSelect = ''
            }
        }

        resizer.addEventListener('mousedown', onMouseDown)
        document.addEventListener('mousemove', onMouseMove)
        document.addEventListener('mouseup', onMouseUp)
        return () => {
            resizer.removeEventListener('mousedown', onMouseDown)
            document.removeEventListener('mousemove', onMouseMove)
            document.removeEventListener('mouseup', onMouseUp)
        }
    }, [loading])

    if (loading) {
        return (
            <div className="workspace-loading">
                <div className="spinner-large"></div>
                <span>Loading problem...</span>
            </div>
        )
    }

    if (!problem) {
        return (
            <div className="workspace-loading">
                <span className="error">Problem not found</span>
            </div>
        )
    }

    return (
        <>
            <div className="workspace-container">
                {/* Description Panel */}
                <div className="description-panel" ref={descPanelRef}>
                    <div className="description-header">
                        <DifficultyBadge difficulty={problem.difficulty} />
                        <h2>{problem.title}</h2>
                    </div>
                    <div
                        className="description-body"
                        dangerouslySetInnerHTML={{ __html: problem.description }}
                    />
                </div>

                {/* Resizer */}
                <div className="resizer" ref={resizerRef}></div>

                {/* Editor Panel */}
                <div className="editor-panel">
                    {/* File Tabs */}
                    <div className="file-tabs-bar">
                        {Object.keys(files).map((name) => (
                            <button
                                key={name}
                                className={`file-tab ${name === activeFile ? 'active' : ''}`}
                                onClick={() => switchFile(name)}
                            >
                                <span className="tab-name">{name}</span>
                                <span className="close-btn" onClick={(e) => deleteFile(name, e)}>×</span>
                            </button>
                        ))}
                        <button
                            className="add-file-btn"
                            title="New File"
                            onClick={() => { setShowNewFileModal(true); setNewFileName('') }}
                        >
                            +
                        </button>
                    </div>

                    {/* Monaco Editor */}
                    <div className="editor-area">
                        {activeFile && (
                            <Editor
                                height="100%"
                                language="java"
                                theme="vs-dark"
                                value={files[activeFile] || ''}
                                onMount={handleEditorMount}
                                onChange={(value) => setFiles((prev) => ({ ...prev, [activeFile]: value || '' }))}
                                options={{
                                    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                                    fontSize: 14,
                                    lineHeight: 22,
                                    minimap: { enabled: false },
                                    scrollBeyondLastLine: false,
                                    padding: { top: 12 },
                                    automaticLayout: true,
                                    wordWrap: 'off',
                                    tabSize: 4,
                                    renderLineHighlight: 'line',
                                    suggestOnTriggerCharacters: true,
                                    quickSuggestions: true,
                                    folding: true,
                                    bracketPairColorization: { enabled: true },
                                }}
                            />
                        )}
                    </div>

                    {/* Action Bar */}
                    <div className="action-bar">
                        <div className="action-bar-left">
                            <button className="btn btn-run" disabled={isRunning} onClick={handleRun}>
                                {isRunning ? (<><span className="spinner"></span> Running...</>) : (<><span>▶</span> Run Code</>)}
                            </button>
                            <button className="btn btn-submit" disabled={isSubmitting} onClick={handleSubmit}>
                                {isSubmitting ? (<><span className="spinner"></span> Submitting...</>) : (<><span>🚀</span> Submit</>)}
                            </button>
                        </div>
                        <div className="action-bar-right">
                            <button className="btn btn-icon" onClick={handleReset} title="Reset to starter code">↺ Reset</button>
                        </div>
                    </div>

                    {/* Output */}
                    <OutputPanel outputContent={outputContent} aiRating={aiRating} aiFeedback={aiFeedback} />
                </div>
            </div>

            {/* New File Modal */}
            {showNewFileModal && (
                <div className="modal-overlay" onClick={(e) => { if (e.target.className.includes('modal-overlay')) setShowNewFileModal(false) }}>
                    <div className="modal">
                        <h3>Create New File</h3>
                        <input
                            type="text"
                            placeholder="ClassName.java"
                            value={newFileName}
                            onChange={(e) => setNewFileName(e.target.value)}
                            onKeyDown={(e) => { if (e.key === 'Enter') createNewFile() }}
                            autoFocus
                        />
                        <div className="modal-actions">
                            <button className="btn btn-secondary" onClick={() => setShowNewFileModal(false)}>Cancel</button>
                            <button className="btn btn-primary" onClick={createNewFile}>Create</button>
                        </div>
                    </div>
                </div>
            )}
        </>
    )
}

export default Workspace
