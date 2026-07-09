import { useState } from 'react'
import useAuthStore from '../store/authStore'

const AuthForm = () => {
  const [mode, setMode] = useState('signIn')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  // Firebase 로그인/회원가입 함수는 authStore를 통해 사용합니다.
  const signIn = useAuthStore((state) => state.signIn)
  const signUp = useAuthStore((state) => state.signUp)
  const loading = useAuthStore((state) => state.loading)
  const error = useAuthStore((state) => state.error)

  const isSignIn = mode === 'signIn'

  const submitAuth = async (event) => {
    event.preventDefault()

    if (email.trim() === '' || password.trim() === '') {
      alert('이메일과 비밀번호를 입력해 주세요.')
      return
    }

    try {
      if (isSignIn) {
        // Firebase 로그인 실행
        await signIn({ email, password })
      } else {
        // Firebase 회원가입 실행
        await signUp({ email, password })
      }
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <section>
      <h2>{isSignIn ? '로그인' : '회원가입'}</h2>
      <form onSubmit={submitAuth}>
        <input
          type="email"
          placeholder="이메일"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />
        <input
          type="password"
          placeholder="비밀번호"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
        />
        <button type="submit" disabled={loading}>
          {loading ? '처리 중...' : isSignIn ? '로그인' : '회원가입'}
        </button>
      </form>
      {error && <p role="alert">{error}</p>}
      <button type="button" onClick={() => setMode(isSignIn ? 'signUp' : 'signIn')}>
        {isSignIn ? '회원가입하기' : '로그인하기'}
      </button>
    </section>
  )
}

export default AuthForm
