
import {FaBriefcase , FaGithub} from 'react-icons/fa'
import {FaArrowUpRightDots} from 'react-icons/fa6'

const ProjectCard = ({ name, description, liveUrl, tags, githubUrl, caseStudyUrl }) => {

  return (
    <div className={`rounded-2xl border border-slate-800 bg-white/5 backdrop-blur-sm shadow-sm p-5 transition hover:-translate-y-0.5 hover:shadow-md`}>
        <div className="flex items-center gap-2 text-xs text-slate-400">
            <FaBriefcase className="h-4 w-4"/> Case Study
        </div>
        <h3 className="mt-2 text-lg font-semibold text-white">{name}</h3>
        <p className="mt-1 text-sm text-slate-300">{description}</p>
        <div className="mt-3 flex flex-wrap gap-2">
            {tags.map((t) => (
                <Tag key={t}>{t}</Tag>
            ))}
        </div>
        <div className="mt-4 flex items-center gap-4 text-sm">
            <a className={`inline-flex items-center gap-1 font-medium hover:opacity-80 ${liveUrl === null ? 'anchor-disabled' : ''}`} target="_blank" rel="noopener noreferrer" disabled={liveUrl === null} href={liveUrl}>View <FaArrowUpRightDots  className="h-4 w-4"/></a>
            <a className="inline-flex items-center gap-1 font-medium hover:opacity-80" href={githubUrl} target="_blank" rel="noopener noreferrer">GitHub <FaGithub className="h-4 w-4"/></a>
        </div>
    </div>
  );
};

const Tag = ({ children }) => {
    return (
        <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-200">
          {children}
        </span>
    );
}

export default ProjectCard;
