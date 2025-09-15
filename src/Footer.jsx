import {FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import {CiMail} from 'react-icons/ci'
import Container from './Container';
import resumeDoc from './assets/resume.docx?url';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    
    return (
        <footer className="border-t border-slate-800/80 py-10 text-sm text-slate-400">
            <Container className="flex flex-col items-center gap-2 md:flex-row md:justify-between">
            <div>© {currentYear} Justin Care</div>
            <div className="flex items-center gap-4">
                <a className="inline-flex items-center gap-1 hover:opacity-80" href="https://github.com/justin-care"><FaGithub className="h-4 w-4"/> GitHub</a>
                <a className="inline-flex items-center gap-1 hover:opacity-80" href="mailto:care.justin@gmail.com"><CiMail className="h-4 w-4"/> Email</a>
                <a className="inline-flex items-center gap-1 hover:opacity-80" href={resumeDoc}><FaExternalLinkAlt className="h-4 w-4"/> Resume</a>
            </div>
            </Container>
        </footer>
    )
}

export default Footer;
