import { useEffect } from 'react'
import PostForm from '../components/PostForm'
import PostList from '../components/PostList'
import useAuthStore from '../store/authStore'
import usePostStore from '../store/postStore'

const Board = () => {
  const user = useAuthStore((state) => state.user)
  const fetchPosts = usePostStore((state) => state.fetchPosts)

  useEffect(() => {
    // Firebase 게시글 목록 읽기
    // 실제 Firebase 명령어는 getDocs입니다.
    fetchPosts()
  }, [fetchPosts])

  return (
    <main>
      <h2>React Firebase 게시판</h2>
      {/* 로그인한 사용자만 글쓰기 가능 */}
      {user ? <PostForm /> : <p>로그인하면 글을 작성할 수 있습니다.</p>}
      {/* 게시글 목록은 로그인하지 않아도 볼 수 있음 */}
      <PostList />
    </main>
  )
}

export default Board
