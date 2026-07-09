import React from 'react'

import PostForm from '../components/PostForm'
import PostList from '../components/PostList'

const Board = (props) => {
  return (
    <main className='wrap'>
      <h1>React CRUD 게시판</h1>

      {/* 새 게시글을 입력하는 영역 */}
      <PostForm
        addPost={props.addPost}
      />

      {/* 등록된 게시글 목록을 보여주는 영역 */}
      <PostList
        posts={props.posts}
        deletePost={props.deletePost}
      />
    </main>
  )
}

export default Board
