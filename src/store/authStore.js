import { create } from 'zustand'
import {
  signInWithEmail,
  signOutWithFirebase,
  signUpWithEmail,
  subscribeAuthState,
} from '../services/firebaseAuth'

// Firebase User 객체는 정보가 많아서 화면에 필요한 값만 추려서 저장합니다.
const mapUser = (user) => {
  if (!user) {
    return null
  }

  return {
    uid: user.uid,
    email: user.email,
  }
}

const useAuthStore = create((set) => ({
  user: null,
  initialized: false,
  loading: false,
  error: '',

  // Firebase 로그인 상태 감지 시작
  // 실제 Firebase 명령어는 services/firebaseAuth.js의 onAuthStateChanged입니다.
  listenAuthState: () => {
    return subscribeAuthState((user) => {
      set({
        user: mapUser(user),
        initialized: true,
      })
    })
  },

  // Firebase 회원가입 요청
  // 실제 Firebase 명령어는 createUserWithEmailAndPassword입니다.
  signUp: async ({ email, password }) => {
    set({ loading: true, error: '' })

    try {
      const user = await signUpWithEmail({ email, password })
      set({ user: mapUser(user), loading: false })
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  // Firebase 로그인 요청
  // 실제 Firebase 명령어는 signInWithEmailAndPassword입니다.
  signIn: async ({ email, password }) => {
    set({ loading: true, error: '' })

    try {
      const user = await signInWithEmail({ email, password })
      set({ user: mapUser(user), loading: false })
    } catch (error) {
      set({ error: error.message, loading: false })
      throw error
    }
  },

  // Firebase 로그아웃 요청
  // 실제 Firebase 명령어는 signOut입니다.
  signOut: async () => {
    await signOutWithFirebase()
    set({ user: null, error: '' })
  },
}))

export default useAuthStore
