import { Link } from 'react-router-dom'
import useAuthStore from '../store/authStore'
import usePostStore from '../store/postStore'

const PostList = () => {
  const user = useAuthStore((state) => state.user)
  const posts = usePostStore((state) => state.posts)
  const loading = usePostStore((state) => state.loading)
  const error = usePostStore((state) => state.error)

  // Firebase 게시글 삭제 함수는 postStore를 통해 사용합니다.
  const deletePost = usePostStore((state) => state.deletePost)

  const removePost = async (id) => {
    if (!confirm('게시글을 삭제할까요?')) {
      return
    }

    try {
      // Firebase 게시글 삭제 실행
      // 실제 Firebase 명령어는 deleteDoc입니다.
      await deletePost(id)
    } catch (error) {
      alert(error.message)
    }
  }

  return (
    <section>
      <h3>게시글 목록</h3>
      {error && <p role="alert">{error}</p>}
      {loading && <p>불러오는 중...</p>}

      {posts.length === 0 && !loading ? (
        <h3>등록된 게시글이 없습니다.</h3>
      ) : (
        <table>
          <thead>
            <tr>
              <th>번호</th>
              <th>제목</th>
              <th>작성자</th>
              <th>비고</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((item, index) => {
              // 로그인한 사용자 uid와 게시글 uid가 같으면 작성자입니다.
              const isOwner = user?.uid === item.uid

              return (
                <tr key={item.id}>
                  <td>{posts.length - index}</td>
                  <td>
                    <Link to={`/detail/${item.id}`}>{item.title}</Link>
                  </td>
                  <td>{item.writer}</td>
                  <td>
                    {/* 작성자만 수정/삭제 가능 */}
                    {isOwner ? (
                      <>
                        <Link to={`/detail/${item.id}`}>수정</Link>
                        <button type="button" onClick={() => removePost(item.id)} disabled={loading}>
                          삭제
                        </button>
                      </>
                    ) : (
                      <span>읽기</span>
                    )}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      )}
    </section>
  )
}

export default PostList
