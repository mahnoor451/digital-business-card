import womanImage from "../src/woman.avif";
import emailImage from "../src/email.png";
import linkedinImage from "../src/linkedin.png"

export default function Header() {
    return (
        <>
        <header className="header">
            <div className="header-img">
                <img src={womanImage} alt="woman" />
            </div>
            <h1 className="header-title">Mahnoor Ishaq</h1>
            <p className="header-para">Front-End Developer</p>
            <a href="https://www.linkedin.com/in/mahnoor-ishaq-2b0a4b1b3/" target="_blank" rel="noopener noreferrer" className="header-link">
               mahnoorIshaq.website
            </a>
            <div>
            <span className="header-span email"><img className="email-img" src={emailImage}/>Email</span><span className="header-span linkedin"><img className="linkedIn-img" src={linkedinImage}/>Linkedin</span>
            </div>
        </header>
        </>
    )
}



