import { useState } from 'react'

import usePostStore from '../store/postStore'

const PostForm = () => {
  const [title, setTitle] = useState('')
  const [writer, setWriter] = useState('')
  const [content, setContent] = useState('')

  // Zustand 변경: 부모 props 대신 store의 addPost 함수를 직접 사용합니다.
  const addPost = usePostStore((state) => state.addPost)

  const handleSubmit = () => {
    if (
      title.trim() === '' ||
      writer.trim() === '' ||
      content.trim() === ''
    ) {
      alert('모든 내용을 입력하세요.')
      return
    }

    addPost({
      title: title,
      writer: writer,
      content: content
    })

    setTitle('')
    setWriter('')
    setContent('')
  }

  return (
    <section className='formBox'>
      <h2>글쓰기</h2>

      <input
        type='text'
        placeholder='제목'
        value={title}
        onChange={(e) => {
          setTitle(e.target.value)
        }}
      />

      <input
        type='text'
        placeholder='작성자'
        value={writer}
        onChange={(e) => {
          setWriter(e.target.value)
        }}
      />

      <textarea
        placeholder='내용'
        value={content}
        onChange={(e) => {
          setContent(e.target.value)
        }}
      />

      <button onClick={handleSubmit}>
        등록
      </button>
    </section>
  )
}

export default PostForm
