import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import DocContent from './components/DocContent';
import ChatInterface from './components/ChatInterface';
import { DOC_SECTIONS } from './constants';
import { Menu } from 'lucide-react';
import { Language } from './types';

const App: React.FC = () => {
  const [activeSectionId, setActiveSectionId] = useState(DOC_SECTIONS[0].id);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [language, setLanguage] = useState<Language>('jp'); // Default to Japanese based on the ToC request

  const activeSection = DOC_SECTIONS.find(s => s.id === activeSectionId) || DOC_SECTIONS[0];

  return (
    <div className="min-h-screen bg-isaac-dark text-slate-200 font-sans selection:bg-neon-green selection:text-isaac-dark">
      
      {/* Mobile Header */}
      <header className="md:hidden h-16 bg-isaac-card border-b border-slate-700 flex items-center px-4 sticky top-0 z-10">
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 text-slate-400 hover:text-white"
        >
          <Menu size={24} />
        </button>
        <span className="ml-3 font-bold text-white text-lg">Lime<span className="text-neon-green">Sim</span></span>
      </header>

      <div className="flex">
        {/* Navigation Sidebar */}
        <Sidebar 
          sections={DOC_SECTIONS}
          activeSection={activeSectionId}
          onSelectSection={setActiveSectionId}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          language={language}
          setLanguage={setLanguage}
        />

        {/* Main Content Area - Increased margin-left to match new sidebar width (w-80 = 20rem) */}
        <main className="flex-1 md:ml-80 min-h-screen bg-gradient-to-br from-isaac-dark to-slate-900">
          <DocContent section={activeSection} language={language} />
          
          <footer className="py-8 text-center text-slate-600 text-sm">
            <p>Based on <a href="https://github.com/momoiorg-repository/Turtlebot3_Lime_IsaacSim_Humble" target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-neon-green underline decoration-dotted">momoiorg-repository/Turtlebot3_Lime_IsaacSim_Humble</a></p>
          </footer>
        </main>
      </div>

      {/* AI Assistant Widget */}
      <ChatInterface />

    </div>
  );
};

export default App;