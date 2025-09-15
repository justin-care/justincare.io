import Container from './Container';
import {FaGithub, FaLinkedin} from 'react-icons/fa'

const Header = () => {
    return (
        <header className="sticky top-0 z-40 border-b border-slate-800 bg-[#0b1220]/80 backdrop-blur supports-[backdrop-filter]:bg-[#0b1220]/60">
            <Container className="flex items-center justify-between py-4">
            <a href="#home" className="flex items-center gap-2 font-semibold tracking-tight text-white">
                <JCLogo /> <span>Justin Care</span>
            </a>
            <nav className="hidden gap-6 text-sm font-medium md:flex">
                <a className="hover:opacity-80" href="#work">Work</a>
                <a className="hover:opacity-80" href="#work-history">Career History</a>
                <a className="hover:opacity-80" href="mailto:care.justin@gmail.com">Contact</a>
            </nav>
            <div className="flex items-center gap-3">
                <a className="rounded-full p-2 hover:bg-slate-800/60" href="https://github.com/justin-care" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub className="h-5 w-5"/></a>
                <a className="rounded-full p-2 hover:bg-slate-800/60" href="https://www.linkedin.com/in/justin-care/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin className="h-5 w-5"/></a>
            </div>
            </Container>
        </header>
    )
}

const JCLogo = () => {
    return (
        <div className="flex h-8 w-8 items-center justify-center rounded bg-blue-600 text-white font-bold text-xs">
            JC
        </div>
    )
}


export default Header;
