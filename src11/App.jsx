import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import Board from './pages/Board'
import Detail from './pages/Detail'

const App = () => {
  // 게시글 목록을 App에서 관리해서 목록, 상세, 등록, 수정, 삭제가 같은 데이터를 사용하게 한다.
  const [posts, setPosts] = useState([
    {
      id: 2,
      title: 'React 게시판 첫 글',
      writer: '관리자',
      content: 'React CRUD 게시판입니다.'
    },
    {
      id: 1,
      title: '두 번째 글',
      writer: '홍길동',
      content: '상세보기와 수정 기능을 연습합니다.'
    }
  ])

  // 현재 가장 큰 id보다 1 큰 값을 새 게시글 id로 사용한다.
  const addPost = (newPost) => {
    const nextId = posts.length === 0
      ? 1
      : Math.max(...posts.map((post) => post.id)) + 1

    // 새 글이 목록의 가장 위에 보이도록 배열 앞쪽에 추가한다.
    setPosts([
      {
        ...newPost,
        id: nextId
      },
      ...posts
    ])
  }

  // 전달받은 id와 다른 게시글만 남겨서 삭제 처리한다.
  const deletePost = (id) => {
    const newPosts = posts.filter((post) => {
      return post.id !== id
    })
    setPosts(newPosts)
  }

  // id가 같은 게시글을 수정된 게시글 객체로 교체한다.
  const updatePost = (updatedPost) => {
    const newPosts = posts.map((post) => {
      if (post.id === updatedPost.id) {
        return updatedPost
      }
      return post
    })
    setPosts(newPosts)
  }

  return (
    <Routes>
      {/* 메인 게시판 목록 화면 */}
      <Route
        path='/'
        element={
          <Board
            posts={posts}
            addPost={addPost}
            deletePost={deletePost}
          />
        }
      />

      {/* 게시글 상세보기와 수정 화면 */}
      <Route
        path='/detail/:id'
        element={
          <Detail
            posts={posts}
            updatePost={updatePost}
            deletePost={deletePost}
          />
        }
      />

      {/* 등록되지 않은 주소로 접근했을 때 보여줄 화면 */}
      <Route
        path='*'
        element={<div>페이지를 찾을 수 없습니다.</div>}
      />
    </Routes>
  )
}

export default App
