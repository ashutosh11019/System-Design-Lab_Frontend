import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_URL || ''

const api = axios.create({
    baseURL: `${API_BASE}/api`,
    headers: {
        'Content-Type': 'application/json',
    },
})

export const getProblems = () => api.get('/problems')

export const getProblemBySlug = (slug) => api.get(`/problems/${slug}`)

export const runCode = (problemId, codeFiles) =>
    api.post(`/problems/${problemId}/run`, codeFiles)

export const submitCode = (problemId, codeFiles) =>
    api.post(`/problems/${problemId}/submit`, codeFiles)

export const getSubmissions = (problemId) =>
    api.get(`/problems/${problemId}/submissions`)

export default api
