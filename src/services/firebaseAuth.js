// Firebase Authentication 명령어를 모아둔 파일입니다.
import {
  browserLocalPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  setPersistence,
  signInWithEmailAndPassword,
  signOut as firebaseSignOut,
} from 'firebase/auth'
import { auth } from '../firebase'

const getAuthMessage = (code) => {
  const messages = {
    'auth/email-already-in-use': '이미 가입된 이메일입니다.',
    'auth/invalid-email': '이메일 형식이 올바르지 않습니다.',
    'auth/invalid-credential': '이메일 또는 비밀번호가 올바르지 않습니다.',
    'auth/weak-password': '비밀번호는 6자 이상으로 입력해 주세요.',
    'auth/user-disabled': '비활성화된 계정입니다.',
  }

  return messages[code] || '인증 요청에 실패했습니다.'
}

const handleAuthError = (error) => {
  throw new Error(getAuthMessage(error.code))
}

// Firebase 명령어: setPersistence(auth, browserLocalPersistence)
// 새로고침해도 로그인 상태가 유지되게 Firebase에게 맡기는 설정입니다.
// 이전처럼 우리가 직접 localStorage.setItem()을 하지 않아도 됩니다.
setPersistence(auth, browserLocalPersistence)

// Firebase 명령어: onAuthStateChanged(auth, callback)
// 로그인, 로그아웃, 새로고침 후 로그인 복원 상태를 감지합니다.
export const subscribeAuthState = (callback) => {
  return onAuthStateChanged(auth, callback)
}

// Firebase 명령어: createUserWithEmailAndPassword(auth, email, password)
// 이메일/비밀번호로 회원가입합니다.
export const signUpWithEmail = async ({ email, password }) => {
  try {
    const credential = await createUserWithEmailAndPassword(auth, email, password)
    return credential.user
  } catch (error) {
    handleAuthError(error)
  }
}

// Firebase 명령어: signInWithEmailAndPassword(auth, email, password)
// 이메일/비밀번호로 로그인합니다.
export const signInWithEmail = async ({ email, password }) => {
  try {
    const credential = await signInWithEmailAndPassword(auth, email, password)
    return credential.user
  } catch (error) {
    handleAuthError(error)
  }
}

// Firebase 명령어: signOut(auth)
// 현재 로그인한 사용자를 로그아웃합니다.
export const signOutWithFirebase = () => {
  return firebaseSignOut(auth)
}
