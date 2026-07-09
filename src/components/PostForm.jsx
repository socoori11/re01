import { useState } from 'react'
import useAuthStore from '../store/authStore'
import usePostStore from '../store/postStore'

const PostForm = () => {
  const user = useAuthStore((state) => state.user)
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  // Firebase 게시글 등록 함수는 postStore를 통해 사용합니다.
  const addPost = usePostStore((state) => state.addPost)
  const loading = usePostStore((state) => state.loading)

  const submitPost = async () => {
    if (!user) {
      alert('로그인 후 글을 작성할 수 있습니다.')
      return
    }

    if (title.trim() === '' || content.trim() === '') {
      alert('제목과 내용을 입력해 주세요.')
      return
    }

    try {
      // Firebase 게시글 등록 실행
      // 실제 Firebase 명령어는 addDoc입니다.
      await addPost({
        title,
        writer: user.email,
        uid: user.uid,
        content,
      })
      setTitle('')
      setContent('')
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <div>
      <h3>글쓰기</h3>
      <input
        type="text"
        placeholder="제목 입력"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />
      <input type="text" value={user.email} readOnly />
      <textarea
        placeholder="글 내용 입력"
        value={content}
        onChange={(event) => setContent(event.target.value)}
      />
      <button type="button" onClick={submitPost} disabled={loading}>
        {loading ? '등록 중...' : '등록'}
      </button>
    </div>
  )
}

export default PostForm
