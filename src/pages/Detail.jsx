import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import usePostStore from '../store/postStore'

const Detail = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const user = useAuthStore((state) => state.user)
  const posts = usePostStore((state) => state.posts)
  const loading = usePostStore((state) => state.loading)
  const error = usePostStore((state) => state.error)
  const fetchPosts = usePostStore((state) => state.fetchPosts)

  // Firebase 게시글 수정 함수는 postStore를 통해 사용합니다.
  const updatePost = usePostStore((state) => state.updatePost)

  const post = posts.find((item) => item.id === id)

  // 로그인한 사용자 uid와 게시글 uid가 같으면 작성자입니다.
  const isOwner = Boolean(user && post && post.uid === user.uid)

  const [isEdit, setIsEdit] = useState(false)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  useEffect(() => {
    if (posts.length === 0) {
      // Firebase 게시글 목록 읽기
      // 새로고침으로 상세 페이지에 바로 들어온 경우 목록을 다시 가져옵니다.
      // 실제 Firebase 명령어는 getDocs입니다.
      fetchPosts()
    }
  }, [fetchPosts, posts.length])

  useEffect(() => {
    if (post) {
      setTitle(post.title)
      setContent(post.content)
    }
  }, [post])

  const savePost = async () => {
    if (!isOwner) {
      alert('작성자만 수정할 수 있습니다.')
      return
    }

    if (title.trim() === '' || content.trim() === '') {
      alert('제목과 내용을 입력해 주세요.')
      return
    }

    try {
      // Firebase 게시글 수정 실행
      // 실제 Firebase 명령어는 updateDoc입니다.
      await updatePost({
        ...post,
        title,
        content,
      })
      setIsEdit(false)
    } catch (error) {
      alert(error.message)
    }
  }

  if (loading && !post) {
    return <p>불러오는 중...</p>
  }

  if (!post) {
    return (
      <div>
        <h2>게시글이 없습니다.</h2>
        {error && <p role="alert">{error}</p>}
        <Link to="/">목록으로</Link>
      </div>
    )
  }

  return (
    <div>
      <h2>게시글 상세보기</h2>
      <hr />
      {isEdit ? (
        <>
          <p>
            <strong>작성자</strong> : {post.writer}
          </p>
          <input type="text" value={title} onChange={(event) => setTitle(event.target.value)} />
          <textarea value={content} onChange={(event) => setContent(event.target.value)} />

          <br />
          <br />
          <button type="button" onClick={savePost} disabled={loading}>
            {loading ? '저장 중...' : '저장'}
          </button>
          <button
            type="button"
            onClick={() => {
              setTitle(post.title)
              setContent(post.content)
              setIsEdit(false)
            }}
          >
            취소
          </button>
        </>
      ) : (
        <>
          <p>
            <strong>제목</strong> : {post.title}
          </p>
          <p>
            <strong>작성자</strong> : {post.writer}
          </p>
          <p>
            <strong>내용</strong>
          </p>
          <div>{post.content}</div>

          <br />
          <br />
          {/* 작성자만 수정 버튼을 볼 수 있음 */}
          {isOwner && (
            <button type="button" onClick={() => setIsEdit(true)}>
              수정
            </button>
          )}
          <button type="button" onClick={() => navigate('/')}>
            목록으로
          </button>
        </>
      )}
    </div>
  )
}

export default Detail
