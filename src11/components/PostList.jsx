import React from 'react'
import { Link } from 'react-router-dom'

const PostList = ({ posts, deletePost }) => {
  return (
    <section className='listBox'>
      <h2>게시글 목록</h2>

      {
        posts.length === 0
          ? (
            <p>등록된 게시글이 없습니다.</p>
            )
          : (
            <table>
              <thead>
                <tr>
                  <th>번호</th>
                  <th>제목</th>
                  <th>작성자</th>
                  <th>관리</th>
                </tr>
              </thead>
              <tbody>
                {
                  // 게시글 배열을 표의 행으로 변환해서 출력한다.
                  posts.map((post) => {
                    return (
                      <tr key={post.id}>
                        <td>{post.id}</td>
                        <td>
                          <Link to={`/detail/${post.id}`}>
                            {post.title}
                          </Link>
                        </td>
                        <td>{post.writer}</td>
                        <td>
                          <Link to={`/detail/${post.id}`}>
                            수정
                          </Link>

                          <button
                            onClick={() => {
                              deletePost(post.id)
                            }}
                          >
                            삭제
                          </button>
                        </td>
                      </tr>
                    )
                  })
                }
              </tbody>
            </table>
            )
      }
    </section>
  )
}

export default PostList
