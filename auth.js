import { 
    GoogleAuthProvider, 
    GithubAuthProvider, 
    OAuthProvider,
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signInWithPopup 
  } from "firebase/auth";
  import { auth } from "./firebase";
  
  // Google Login
  const googleProvider = new GoogleAuthProvider();
  export const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      console.log("Google User:", result.user);
    } catch (error) {
      console.error("Google sign-in error:", error);
    }
  };
  
  // GitHub Login
  const githubProvider = new GithubAuthProvider();
  export const signInWithGithub = async () => {
    try {
      const result = await signInWithPopup(auth, githubProvider);
      console.log("GitHub User:", result.user);
    } catch (error) {
      console.error("GitHub sign-in error:", error);
    }
  };
  
  // Apple Login
  const appleProvider = new OAuthProvider("apple.com");
  export const signInWithApple = async () => {
    try {
      const result = await signInWithPopup(auth, appleProvider);
      console.log("Apple User:", result.user);
    } catch (error) {
      console.error("Apple sign-in error:", error);
    }
  };
  
  // Email/Password Sign Up
  export const signUpWithEmail = async (email, password) => {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      console.log("Signed Up User:", userCredential.user);
    } catch (error) {
      console.error("Email sign-up error:", error);
    }
  };
  
  // Email/Password Sign In
  export const signInWithEmail = async (email, password) => {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      console.log("Signed In User:", userCredential.user);
    } catch (error) {
      console.error("Email sign-in error:", error);
    }
  };
  