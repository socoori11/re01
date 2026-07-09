import { create } from 'zustand'
import {
  addPostToFirestore,
  deletePostFromFirestore,
  fetchPostsFromFirestore,
  updatePostInFirestore,
} from '../services/firestorePosts'

const getPostErrorMessage = (error) => {
  if (error.code === 'permission-denied') {
    return '게시글 목록을 읽을 권한이 없습니다. Firebase Firestore Rules에서 posts read를 공개로 설정해 주세요.'
  }

  return error.message
}

const usePostStore = create((set) => ({
  posts: [],
  loading: false,
  error: '',

  // Firebase 게시글 목록 읽기
  // 실제 Firebase 명령어는 services/firestorePosts.js의 getDocs입니다.
  fetchPosts: async () => {
    set({ loading: true, error: '' })

    try {
      const posts = await fetchPostsFromFirestore()
      set({ posts, loading: false })
    } catch (error) {
      set({ error: getPostErrorMessage(error), loading: false })
    }
  },

  // Firebase 게시글 등록
  // 실제 Firebase 명령어는 services/firestorePosts.js의 addDoc입니다.
  addPost: async (newPost) => {
    set({ loading: true, error: '' })

    try {
      const savedPost = await addPostToFirestore(newPost)
      set((state) => ({
        posts: [savedPost, ...state.posts],
        loading: false,
      }))
    } catch (error) {
      set({ error: getPostErrorMessage(error), loading: false })
      throw error
    }
  },

  // Firebase 게시글 삭제
  // 실제 Firebase 명령어는 services/firestorePosts.js의 deleteDoc입니다.
  deletePost: async (id) => {
    set({ loading: true, error: '' })

    try {
      await deletePostFromFirestore(id)
      set((state) => ({
        posts: state.posts.filter((item) => item.id !== id),
        loading: false,
      }))
    } catch (error) {
      set({ error: getPostErrorMessage(error), loading: false })
      throw error
    }
  },

  // Firebase 게시글 수정
  // 실제 Firebase 명령어는 services/firestorePosts.js의 updateDoc입니다.
  updatePost: async (updatedPost) => {
    set({ loading: true, error: '' })

    try {
      const savedPost = await updatePostInFirestore(updatedPost)
      set((state) => ({
        posts: state.posts.map((item) => (item.id === savedPost.id ? savedPost : item)),
        loading: false,
      }))
    } catch (error) {
      set({ error: getPostErrorMessage(error), loading: false })
      throw error
    }
  },
}))

export default usePostStore
