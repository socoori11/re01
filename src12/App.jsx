import { Routes, Route } from 'react-router-dom'

import Board from './pages/Board'
import Detail from './pages/Detail'

const App = () => {
  return (
    <Routes>
      {/* Zustand 변경: 게시글 상태는 store에서 관리하고 App은 라우팅만 담당합니다. */}
      <Route path='/' element={<Board />} />

      {/* Zustand 변경: Detail도 props 없이 store에서 필요한 데이터를 가져옵니다. */}
      <Route path='/detail/:id' element={<Detail />} />

      <Route path='*' element={<div>페이지를 찾을 수 없습니다.</div>} />
    </Routes>
  )
}

export default App
