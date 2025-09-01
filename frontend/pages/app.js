// frontend/pages/_app.js
import '../styles/globals.css'  // impor CSS global (Tailwind)

export default function App({ Component, pageProps }) {
  return <Component {...pageProps} />  // render halaman yang dipanggil
}
