import twitterImage from "../src/twitter2.png"
import githubImage from "../src/github2.png";
import facebookImage from "../src/facebook2.png";
import instagramImage from "../src/instagram2.png";

export default function Footer() {
  return (
    <>
    <footer className="footer">
      <img className="footer-img" src={twitterImage} />
      <img className="footer-img" src={githubImage} />
      <img className="footer-img" src={facebookImage} />
      <img className="footer-img" src={instagramImage} />
      </footer>
    </>
  )
}

