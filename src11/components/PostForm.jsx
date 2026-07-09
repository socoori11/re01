import React, { useState } from 'react'

const PostForm = (props) => {
  // 입력 폼의 제목, 작성자, 내용을 각각 상태로 관리한다.
  const [title, setTitle] = useState('')
  const [writer, setWriter] = useState('')
  const [content, setContent] = useState('')

  // 입력값을 확인한 뒤 새 게시글 데이터를 App으로 전달한다.
  const handleSubmit = () => {
    if (
      title.trim() === '' ||
      writer.trim() === '' ||
      content.trim() === ''
    ) {
      alert('모든 내용을 입력하세요.')
      return
    }

    const newPost = {
      title: title,
      writer: writer,
      content: content
    }

    props.addPost(newPost)

    // 등록 후 입력칸을 비운다.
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

      <button
        onClick={handleSubmit}
      >
        등록
      </button>
    </section>
  )
}

export default PostForm
