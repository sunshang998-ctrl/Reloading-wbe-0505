import { Link } from 'react-router-dom';
import { PROJECTS } from '../data';

export default function Gallery() {
  return (
    <div className="min-h-screen bg-white">
      {/* Top Navigation */}
      <header className="px-6 py-6 relative flex items-center h-20">
        <Link to="/" className="text-xl font-medium tracking-widest text-brand-dark absolute left-6">
          RELOADING SPACE
        </Link>
        
        <nav className="hidden md:flex items-center gap-12 mx-auto">
          {[
            { en: 'ARCHITECTURE', zh: '建筑设计' },
            { en: 'INTERIORS', zh: '室内设计' },
            { en: 'PRODUCT', zh: '产品设计' }
          ].map((item) => (
            <button 
              key={item.en}
              className="group relative flex items-center justify-center text-[11px] uppercase tracking-[0.2em] text-brand-dark"
            >
              {/* 默认显示的英文，它用来撑开原本的空间，保持间距正常。悬停时仅变透明 */}
              <span className="transition-opacity duration-300 ease-out group-hover:opacity-0">
                {item.en}
              </span>
              
              {/* 悬停时显示的中文，绝对定位叠加在英文正上方，悬停时淡入并停在原处 */}
              <span className="absolute transition-all duration-300 ease-out opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 tracking-widest">
                {item.zh}
              </span>
            </button>
          ))}
        </nav>
      </header>

      {/* Main Grid Content */}
      <main className="px-6 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 mt-8">
          {PROJECTS.map((project) => {
            const content = (
              <>
                <div className="w-full aspect-[3/4] overflow-hidden mb-6">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <h2 className="text-[15px] font-medium text-brand-dark mb-3 leading-snug">
                  {project.title}
                </h2>
                <p className="text-[12px] text-gray-500 leading-relaxed mb-6 line-clamp-3">
                  {project.description}
                </p>
                <div className="mt-auto">
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                    {project.author} <span className="mx-1">|</span> {project.category}
                  </p>
                </div>
              </>
            );

            return project.link ? (
              <a key={project.id} href={project.link} target="_blank" rel="noopener noreferrer" className="group cursor-pointer flex flex-col h-full">
                {content}
              </a>
            ) : (
              <article key={project.id} className="group cursor-pointer flex flex-col h-full">
                {content}
              </article>
            );
          })}
        </div>
      </main>
    </div>
  );
}