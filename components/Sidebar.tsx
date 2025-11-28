import React from 'react';
import { DocSection, Language } from '../types';
import { Terminal, BookOpen, MonitorCog, Import, Gamepad2, Radar, Axis3d } from 'lucide-react';

interface SidebarProps {
  sections: DocSection[];
  activeSection: string;
  onSelectSection: (id: string) => void;
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  sections, 
  activeSection, 
  onSelectSection, 
  isOpen, 
  onClose,
  language,
  setLanguage
}) => {
  
  const getIcon = (id: string) => {
    switch(id) {
      case 'intro': return <BookOpen size={20} />;
      case 'env-setup': return <MonitorCog size={20} />;
      case 'import-process': return <Import size={20} />;
      case 'robot-movement': return <Gamepad2 size={20} />;
      case 'sensors': return <Radar size={20} />;
      case 'arm-control': return <Axis3d size={20} />;
      default: return <BookOpen size={20} />;
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-20 md:hidden transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Sidebar Content */}
      <aside 
        className={`fixed top-0 left-0 h-full w-80 bg-isaac-card border-r border-slate-700 transform transition-transform duration-300 ease-in-out z-30 md:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="p-6 border-b border-slate-700">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded bg-neon-green flex items-center justify-center text-isaac-dark font-bold">
              <Terminal size={24} />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">Lime<span className="text-neon-green">Sim</span></h1>
          </div>
          
          {/* Language Toggle */}
          <div className="flex bg-slate-800 rounded-lg p-1 border border-slate-600">
            <button
              onClick={() => setLanguage('jp')}
              className={`flex-1 text-sm font-bold py-2 rounded transition-all ${
                language === 'jp' 
                  ? 'bg-slate-600 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              日本語
            </button>
            <button
              onClick={() => setLanguage('en')}
              className={`flex-1 text-sm font-bold py-2 rounded transition-all ${
                language === 'en' 
                  ? 'bg-slate-600 text-white shadow-sm' 
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              English
            </button>
          </div>
        </div>

        <nav className="p-4 space-y-2 overflow-y-auto h-[calc(100%-160px)]">
          {sections.map((section) => (
            <button
              key={section.id}
              onClick={() => {
                onSelectSection(section.id);
                if (window.innerWidth < 768) onClose();
              }}
              className={`w-full flex items-center gap-3 px-4 py-4 text-base font-medium rounded-xl transition-all duration-200 group text-left
                ${activeSection === section.id 
                  ? 'bg-neon-green/10 text-neon-green border border-neon-green/20' 
                  : 'text-slate-400 hover:text-white hover:bg-slate-800'
                }`}
            >
              <span className={`shrink-0 ${activeSection === section.id ? 'text-neon-green' : 'text-slate-500 group-hover:text-slate-300'}`}>
                {getIcon(section.id)}
              </span>
              <span className="truncate leading-tight">
                {language === 'jp' ? section.titleJp : section.titleEn}
              </span>
            </button>
          ))}
          
          <div className="mt-8 pt-6 border-t border-slate-700 px-4">
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Resources</p>
            <a href="https://github.com/ROBOTIS-JAPAN-GIT/turtlebot3_lime" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-400 hover:text-neon-green text-sm py-2 transition-colors">
               <span>TurtleBot3 Lime (Robotis)</span>
            </a>
            <a href="https://docs.omniverse.nvidia.com/isaacsim/latest/index.html" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-400 hover:text-neon-green text-sm py-2 transition-colors">
               <span>NVIDIA Isaac Sim Docs</span>
            </a>
            <a href="https://docs.ros.org/en/humble/index.html" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-slate-400 hover:text-neon-green text-sm py-2 transition-colors">
               <span>ROS2 Humble Docs</span>
            </a>
          </div>
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;