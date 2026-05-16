import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyD0D3cVVhCLT2oSCffmXUX0o1X-90OrB9w",
  authDomain: "mern-auth-app-c61f9.firebaseapp.com",
  projectId: "mern-auth-app-c61f9",
  appId: "1:570025142466:web:4e827a5046f77ac3a3f35b",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
