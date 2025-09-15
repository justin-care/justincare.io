import { useEffect, useState } from "react"
import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import {FaChevronDown} from 'react-icons/fa'
import {FaArrowUpRightDots} from 'react-icons/fa6'
import {LiaChevronDownSolid} from 'react-icons/lia'
import {CiMail} from 'react-icons/ci'
import Container from "./Container";
import Button from "./Button";
import ProjectCard from "./ProjectCard";
import axios from "axios";
import ResumeItems from "./ResumeItems";
import portfolioData from './assets/portfolio.json';
import resumeDoc from './assets/resume.docx?url';
import meImg from './assets/me.jpg?url';
const MainContent = () => {
    const reposURL = 'https://api.github.com/users/justin-care/repos?sort=updated';
    const [repoData, setRepoData] = useState([]);
    const urls = {
        github: 'https://github.com/justin-care',
        ghPages: 'https://justin-care.github.io/',
        linkedin: 'https://www.linkedin.com/in/justin-care/',
        personal: 'http://justincare.com'
    }

    useEffect(() => {
        const fetchRepos = async () => {
          const response = await axios.get(reposURL);
          const enrichedRepos = await getUpdatedRepos(response.data);
          setRepoData(enrichedRepos);
        };
      
        fetchRepos();
      }, []);
      

    const getUpdatedRepos = async (repoData) => {
        const enrichedRepos = await Promise.all(
          repoData.map(async (repo) => {
            const details = portfolioData.find((item) => item.name === repo.name);
      
            // Construct the potential URL for the case study
            const testCaseStudyUrl = `https://raw.githubusercontent.com/justin-care/${repo.name}/master/docs/case-study.md`;
            const caseStudyUrl = `https://github.com/justin-care/${repo.name}/blob/master/docs/case-study.md`;
      
            // Validate if the file exists
            const isCaseStudyPresent = await fetch(testCaseStudyUrl, { method: "HEAD" })
              .then((response) => response.ok)
              .catch(() => false);
      
            let liveUrl = null;
            if(details && details.liveUrl){
                liveUrl = details.liveUrl;
            } 
            return {
              ...repo,
              ...details,
              caseStudyUrl: isCaseStudyPresent ? caseStudyUrl : null,
              liveUrl: liveUrl,
            };
          })
        );
      
        return enrichedRepos;
      };
      

    return (
        <main className="">
            <section id="home" className="relative">
                <Container className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
                <div>
                    <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight md:text-5xl text-white">
                    Building high-performance interfaces for complex ideas.
                    </h1>
                    <p className="mt-4 max-w-prose text-base text-slate-300">
                    13+ years building frontends for media, simulations, and XR—turning complex ideas into clear, scalable experiences.
                    </p>
                    <div className="mt-6 flex flex-wrap gap-3">
                    <Button href="#work">View GitHub <FaArrowUpRightDots className="h-4 w-4"/></Button>
                    <a href="mailto:care.justin@gmail.com" className="inline-flex items-center gap-2 rounded-2xl border border-slate-700 px-5 py-3 text-sm font-semibold hover:shadow-md">
                        Get in touch <CiMail className="h-4 w-4"/>
                    </a>
                    </div>
                </div>
                <div className="flex items-center justify-center">
                    <img src={meImg} alt="Justin Care" className="max-w-xs rounded-xl object-cover"/>
                </div>
                </Container>
            </section>
            
            <section id="work" className="scroll-mt-24 border-t border-slate-800/80 py-16 md:py-24">
                <Container>
                    <div className="flex items-end justify-between">
                        <div>
                        <h2 className="text-2xl font-bold tracking-tight md:text-3xl text-white">Selected Work</h2>
                        <p className="mt-2 text-sm text-slate-400">Production interfaces, prototypes, and experiments.</p>
                        </div>
                    </div>
                    <div id="work" className="mt-8 grid gap-6 md:grid-cols-3">
                        {repoData.map((repo, index) => (
                            <ProjectCard key={index} name={repo.name} description={repo.description} liveUrl={repo.liveUrl} tags={repo.tags || []} githubUrl={repo.html_url} caseStudyUrl={repo.caseStudyUrl} />
                        ))}
                    </div>
                </Container>
            </section>
            
            <section id="work-history" className="border-t border-slate-800/80 py-16 md:py-24">
                <Container>
                <h2 className="text-2xl font-bold tracking-tight md:text-3xl text-white">Career History</h2>
                <p className="mt-2 text-sm text-slate-400">A timeline of my professional roles and responsibilities.</p>
                <div className="mt-6 divide-y divide-slate-800">
                    {/* Imagine Learning first */}
                    <details className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold text-white">
                        Sr. Interactive Developer - Imagine Learning (Jan 2020 – Oct 2024)
                        <span className="transition group-open:rotate-180">▼</span>
                    </summary>
                    <div className="mt-2 text-sm text-slate-300 space-y-2">
                        <ul className="list-disc pl-5 space-y-1">
                        <li>Develop and maintain high-quality interactive content for K-12 eLearning curriculum, using Javascript, HTML, and CSS to create custom, engaging, rich media experiences.</li>
                        <li>Provide comprehensive bug-fixing and maintenance support for current and legacy interactive content.</li>
                        <li>Develop and maintain interactive content with a focus on reusability, leveraging JSON for dynamic interactives that can be easily updated and customized.</li>
                        <li>Adhere to design and development standards, ensuring a consistent and visually appealing user experience across various devices and browsers.</li>
                        <li>Ensure interactive content follows WCAG accessibility guidelines, including color contrast, keyboard navigation, and screen reader accessibility.</li>
                        <li>Collaborate with cross-functional teams, including design, development, and project management, to deliver high-quality interactive content that aligns with project objectives.</li>
                        <li>Oversee development of interactive content created by partnered vendors to ensure compliance with accessibility standards, best practices, and corporate technical requirements.</li>
                        </ul>
                        <p className="mt-3 font-semibold text-slate-200">Skills:</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                        {['Javascript','HTML','CSS','JSON','Accessibility','React','Node.js','Git','Github','Bash','Atlassian Jira'].map((skill) => (
                            <span key={skill} className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-200 border border-blue-500/20">
                            {skill}
                            </span>
                        ))}
                        </div>
                    </div>
                    </details>

                    {/* Glynlyon */}
                    <details className="group py-4">
                    <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-semibold text-white">
                        Sr. Media Technologist - Glynlyon (Nov 2011 – Oct 2020)
                        <span className="transition group-open:rotate-180">▼</span>
                    </summary>
                    <div className="mt-2 text-sm text-slate-300 space-y-2">
                        <ul className="list-disc pl-5 space-y-1">
                        <li>Developed and maintained high-quality interactive content for K-12 eLearning curriculum, creating custom, engaging, rich media experiences.</li>
                        <li>Early work focused on Adobe Flash and ActionScript, later transitioning to modern web technologies including JavaScript, HTML, CSS, and JSON.</li>
                        <li>Provided comprehensive bug-fixing and maintenance support for both legacy and current interactive content.</li>
                        <li>Built reusable and dynamic interactive components leveraging XML (in earlier projects) and JSON (in later projects) for easier updates and customization.</li>
                        <li>Adhered to design and development standards, ensuring a consistent, visually appealing, and accessible user experience across devices and browsers.</li>
                        <li>Implemented WCAG accessibility guidelines, including color contrast, keyboard navigation, and screen reader compatibility.</li>
                        <li>Collaborated with cross-functional teams—including design, development, and project management—to deliver interactive content that aligned with project objectives.</li>
                        </ul>
                        <p className="mt-3 font-semibold text-slate-200">Skills:</p>
                        <div className="mt-2 flex flex-wrap gap-2">
                        {['Adobe Flash','ActionScript','JavaScript','HTML','CSS','JSON','XML','Accessibility','Git','GitHub','Bash','Atlassian Jira'].map((skill) => (
                            <span key={skill} className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-200 border border-blue-500/20">
                            {skill}
                            </span>
                        ))}
                        </div>
                    </div>
                    </details>
                </div>
                </Container>
            </section>
        </main>
    )
}

export default MainContent;
