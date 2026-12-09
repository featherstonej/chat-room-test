import { useState } from 'react'
import { useAuth } from '../../auth/AuthContext'
import PasswordInput from './password-input'

export default function RegisterForm() {
    const { register } = useAuth()
    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPass, setConfirmPassword] = useState('')
    const [error, setError] = useState('')
    const [submitting, setSubmitting] = useState(false)
    
    async function handleSubmit(e) {
        e.preventDefault()
        setError('')
        if (password !== confirmPass) {
            setError('Passwords do not match')
            return
        }
        setSubmitting(true)
        try {
            await register(userName.trim(), password)
        } catch (err) {
            setError(err.status === 401 ? 'Invalid username or password' : err.message)
        } finally {
            setSubmitting(false)
        }
    }
    
    return (
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
            <label htmlFor="username">Username</label>
            <input id="username" autoComplete="username" autoFocus required
                value={userName} onChange={(e) => setUserName(e.target.value)} />
            <label htmlFor="password">Password</label>
            <PasswordInput id="password" autoComplete="new-password"
                value={password} onChange={setPassword} />
            <label htmlFor="confirm-password">Confirm password</label>
            <PasswordInput id="confirm-password" autoComplete="new-password"
                value={confirmPass} onChange={setConfirmPassword} />
            {error && <div className="auth-error" role="alert">{error}</div>}
            <button className="auth-submit" type="submit"
                disabled={submitting || !userName || !password || !confirmPass}>
                {submitting ? 'Registering…' : 'Register'}
            </button>
        </form>
    )
}