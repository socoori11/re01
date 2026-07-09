// Firebase Firestore 게시글 명령어를 모아둔 파일입니다.
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
} from 'firebase/firestore'
import { db } from '../firebase'

// Firebase 명령어: collection(db, 'posts')
// Firestore의 posts 컬렉션을 가리킵니다.
const postsRef = collection(db, 'posts')

// Firestore 문서 데이터를 React에서 쓰기 쉬운 일반 객체로 바꿉니다.
const mapDocumentToPost = (document) => {
  const data = document.data()

  return {
    id: document.id,
    title: data.title || '',
    writer: data.writer || '',
    content: data.content || '',
    uid: data.uid || '',
    createdAt: data.createdAt?.toDate?.().toISOString?.() || '',
    updatedAt: data.updatedAt?.toDate?.().toISOString?.() || '',
  }
}

// Firebase 명령어: getDocs(query(...))
// posts 컬렉션의 게시글 목록을 createdAt 최신순으로 가져옵니다.
export const fetchPostsFromFirestore = async () => {
  const postsQuery = query(postsRef, orderBy('createdAt', 'desc'))
  const snapshot = await getDocs(postsQuery)

  return snapshot.docs.map(mapDocumentToPost)
}

// Firebase 명령어: addDoc(collectionRef, data)
// posts 컬렉션에 새 게시글 문서를 추가합니다.
export const addPostToFirestore = async (post) => {
  const document = await addDoc(postsRef, {
    title: post.title,
    writer: post.writer,
    content: post.content,
    uid: post.uid,
    // Firebase 명령어: serverTimestamp()
    // 서버 시간을 저장합니다. 사용자의 컴퓨터 시간이 아니라 Firebase 서버 시간입니다.
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })

  return {
    id: document.id,
    ...post,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }
}

// Firebase 명령어: updateDoc(docRef, data)
// 선택한 게시글 문서를 수정합니다.
export const updatePostInFirestore = async (post) => {
  // Firebase 명령어: doc(db, 'posts', post.id)
  // posts 컬렉션 안의 특정 게시글 문서를 가리킵니다.
  const postRef = doc(db, 'posts', post.id)

  await updateDoc(postRef, {
    title: post.title,
    content: post.content,
    updatedAt: serverTimestamp(),
  })

  return {
    ...post,
    updatedAt: new Date().toISOString(),
  }
}

// Firebase 명령어: deleteDoc(docRef)
// 선택한 게시글 문서를 삭제합니다.
export const deletePostFromFirestore = async (id) => {
  await deleteDoc(doc(db, 'posts', id))
}
