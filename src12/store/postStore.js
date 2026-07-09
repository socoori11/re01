import { create } from 'zustand'

// Zustand 변경: 게시글 목록과 CRUD 함수를 전역 store에서 관리합니다.
const usePostStore = create((set) => ({
  posts: [
    {
      id: 1,
      title: 'React 게시판 첫 글',
      writer: '관리자',
      content: 'React CRUD 게시판입니다.'
    },
    {
      id: 2,
      title: '두 번째 글',
      writer: '홍길동',
      content: '상세보기와 수정 기능을 연습합니다.'
    }
  ],
  /*
  const [posts, setPosts] = useState([
  {
    id: 1,
    title: "첫 글"
  },
  {
    id: 2,
    title: "두 번째 글"
  }
]);
  와 거의 동일
  */
  addPost: (newPost) => {
    set((state) => { // set()은 수정하는 함수이고 state는 수정하기 전의 상태
      const nextId = state.posts.length === 0
        ? 1
        : Math.max(...state.posts.map((post) => post.id)) + 1

      return {
        posts: [
          {
            ...newPost,
            id: nextId
          },
          ...state.posts
        ]
      }
    })
  },

  deletePost: (id) => {
    set((state) => ({
      posts: state.posts.filter((post) => post.id !== id)
    }))
  },

  updatePost: (updatedPost) => {
    set((state) => ({
      posts: state.posts.map((post) => {
        if (post.id === updatedPost.id) {
          return updatedPost
        }

        return post
      })
    }))
  }
}))

export default usePostStore

/*

Zustand(주스탠드, /ˈzuːstænd/) :: 
전역 상태(State)를 관리하기 위한 라이브러리( 유사 라이브러리 
  Redux Tookit(RTK) 중대형 프로젝트에서 쓰임, Context API 소형프로젝트에서 쓰임
  도 많이 사용되지만, 가장 배우기 쉬운 주스텐드 사용함 )
한 컴포넌트에서는 useState
전체 컴포넌트에서는 Zustand

한 컴포넌트 
const [count, setCount] = useState(0);
setCount(10);

<h1>{count}</h1>

전체 컴포넌트
const useStore = create((set) => ({
  count: 0
}));

set({
  count: 10
});

const count = useStore((state) => state.count);

<h1>{count}</h1>
*/