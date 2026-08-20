// firebase-comment.js
// Use your main Firebase app

import { db, storage, collection, addDoc, getDocs } from './firebase';

// Reference to the comments collection
const commentsCollection = collection(db, "comments");

// Function to add a comment
export const addComment = async (data) => {
  try {
    await addDoc(commentsCollection, data);
  } catch (error) {
    console.error("Error adding comment:", error);
  }
};

// Function to get all comments
export const getAllComments = async () => {
  try {
    const snapshot = await getDocs(commentsCollection);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    console.error("Error fetching comments:", error);
    return [];
  }
};