import PostForm from '../components/PostForm'
import PostList from '../components/PostList'

const Board = () => {
  return (
    <main className='wrap'>
      <h1>React CRUD 게시판</h1>

      {/* Zustand 변경: addPost props를 전달하지 않고 PostForm 내부에서 store를 사용합니다. */}
      <PostForm />

      {/* Zustand 변경: posts/deletePost props를 전달하지 않고 PostList 내부에서 store를 사용합니다. */}
      <PostList />
    </main>
  )
}

export default Board
