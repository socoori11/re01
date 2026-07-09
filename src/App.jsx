import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import AuthForm from './components/AuthForm'
import Board from './pages/Board'
import Detail from './pages/Detail'
import useAuthStore from './store/authStore'

const App = () => {
  const user = useAuthStore((state) => state.user)
  const initialized = useAuthStore((state) => state.initialized)
  const listenAuthState = useAuthStore((state) => state.listenAuthState)
  const signOut = useAuthStore((state) => state.signOut)

  useEffect(() => {
    // Firebase 로그인 상태 감지 시작
    // 실제 Firebase 명령어는 onAuthStateChanged입니다.
    const unsubscribe = listenAuthState()

    // 컴포넌트가 사라질 때 Firebase 감지를 정리합니다.
    return unsubscribe
  }, [listenAuthState])

  return (
    <div>
      <header>
        {user ? (
          <>
            <p>{user.email}</p>
            <button type="button" onClick={signOut}>
              로그아웃
            </button>
          </>
        ) : initialized ? (
          <AuthForm />
        ) : (
          <p>로그인 상태 확인 중...</p>
        )}
      </header>

      {/* 게시판 목록은 로그인 여부와 관계없이 항상 보여줍니다. */}
      <Routes>
        <Route path="/" element={<Board />} />
        <Route path="/detail/:id" element={<Detail />} />
      </Routes>
    </div>
  )
}

export default App
