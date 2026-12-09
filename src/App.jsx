import './app.css'
import Header from "../Components/header.jsx";
import Main from "../Components/maincontent.jsx";
import Footer from "../Components/footer.jsx";

export default function App() {
  return (
    <>
    <div className="container">
      <Header />
      <Main />
      <Footer />
    </div>
    </>
  )
}

