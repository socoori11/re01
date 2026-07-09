import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

const Detail = ({ posts, updatePost }) => {
  // 주소의 :id 값을 가져와서 어떤 게시글을 볼지 결정한다.
  const { id } = useParams()

  const post = posts.find((item) => {
    return item.id === Number(id)
  })

  // 수정 모드 여부와 수정 폼에 입력될 값을 관리한다.
  const [isEdit, setIsEdit] = useState(false)
  const [title, setTitle] = useState(post ? post.title : '')
  const [writer, setWriter] = useState(post ? post.writer : '')
  const [content, setContent] = useState(post ? post.content : '')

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

  // 입력값을 검사한 뒤 App의 updatePost 함수로 수정 내용을 전달한다.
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

  return (
    <div className='detailBox'>
      <h1>게시글 상세보기</h1>

      <hr />

      {
        isEdit
          ? (
            // 수정 모드일 때는 입력 폼을 보여준다.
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
            // 일반 모드일 때는 게시글 내용을 읽기 전용으로 보여준다.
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
                onClick={() => {
                  setIsEdit(true)
                }}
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
