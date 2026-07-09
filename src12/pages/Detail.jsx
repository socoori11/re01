import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import usePostStore from '../store/postStore'

const Detail = () => {
  const { id } = useParams()

  // Zustand 변경: posts와 updatePost를 props가 아니라 store에서 가져옵니다.
  const posts = usePostStore((state) => state.posts)
  const updatePost = usePostStore((state) => state.updatePost)

  const post = posts.find((item) => {
    return item.id === Number(id)
  })

  const [isEdit, setIsEdit] = useState(false)
  const [title, setTitle] = useState('')
  const [writer, setWriter] = useState('')
  const [content, setContent] = useState('')

  if (!post) {
    return (
      <div>
        <h2>게시글이 없습니다.</h2>

        <Link to='/'>
          목록으로
        </Link>
      </div>
    )
  }

  const handleUpdate = () => {
    if (
      title.trim() === '' ||
      writer.trim() === '' ||
      content.trim() === ''
    ) {
      alert('모든 내용을 입력하세요.')
      return
    }

    updatePost({
      id: post.id,
      title: title,
      writer: writer,
      content: content
    })
    setIsEdit(false)
  }

  // Zustand 변경: 수정 모드에 들어갈 때 store의 최신 게시글 값으로 폼을 채웁니다.
  const handleEditStart = () => {
    setTitle(post.title)
    setWriter(post.writer)
    setContent(post.content)
    setIsEdit(true)
  }

  return (
    <div className='detailBox'>
      <h1>게시글 상세보기</h1>

      <hr />

      {
        isEdit
          ? (
            <>
              <p>
                <strong>번호</strong> : {post.id}
              </p>

              <input
                type='text'
                value={title}
                onChange={(e) => {
                  setTitle(e.target.value)
                }}
              />

              <input
                type='text'
                value={writer}
                onChange={(e) => {
                  setWriter(e.target.value)
                }}
              />

              <textarea
                value={content}
                onChange={(e) => {
                  setContent(e.target.value)
                }}
              />

              <br />

              <button onClick={handleUpdate}>
                저장
              </button>

              <button
                onClick={() => {
                  setTitle(post.title)
                  setWriter(post.writer)
                  setContent(post.content)
                  setIsEdit(false)
                }}
              >
                취소
              </button>
            </>
            )
          : (
            <>
              <p>
                <strong>번호</strong> : {post.id}
              </p>

              <p>
                <strong>제목</strong> : {post.title}
              </p>

              <p>
                <strong>작성자</strong> : {post.writer}
              </p>

              <p>
                <strong>내용</strong>
              </p>

              <div>
                {post.content}
              </div>

              <br />

              <button
                onClick={handleEditStart}
              >
                수정
              </button>
            </>
            )
      }

      <Link to='/'>
        목록으로
      </Link>
    </div>
  )
}

export default Detail
