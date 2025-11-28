import React from 'react';
import { DocSection, Language } from '../types';
import ReactMarkdown from 'react-markdown';

interface DocContentProps {
  section: DocSection;
  language: Language;
}

const DocContent: React.FC<DocContentProps> = ({ section, language }) => {
  const content = language === 'jp' ? section.contentJp : section.contentEn;

  return (
    <div className="max-w-6xl mx-auto py-16 px-8 md:px-16 animate-fade-in">
      <div className="prose prose-xl prose-invert prose-slate max-w-none 
        prose-headings:text-slate-100 
        prose-h1:text-5xl prose-h1:font-extrabold prose-h1:text-neon-green prose-h1:mb-12
        prose-h2:text-3xl prose-h2:border-b prose-h2:border-slate-700 prose-h2:pb-4 prose-h2:mt-16
        prose-h3:text-2xl prose-h3:text-slate-200 prose-h3:mt-10
        prose-p:text-xl prose-p:leading-loose prose-p:text-slate-300
        prose-a:text-neon-green prose-a:no-underline hover:prose-a:underline
        prose-code:text-neon-green prose-code:bg-slate-800 prose-code:px-2 prose-code:py-1 prose-code:rounded prose-code:before:content-none prose-code:after:content-none
        prose-pre:bg-slate-900 prose-pre:border prose-pre:border-slate-700 prose-pre:shadow-xl prose-pre:rounded-xl
        prose-li:text-xl prose-li:text-slate-300 prose-li:leading-relaxed
        prose-strong:text-white
      ">
        <ReactMarkdown
           components={{
            code({node, inline, className, children, ...props}: any) {
              const match = /language-(\w+)/.exec(className || '')
              return !inline && match ? (
                <div className="relative group my-8">
                   <div className="absolute top-0 right-0 px-3 py-1.5 text-xs text-slate-500 font-mono bg-slate-800/80 rounded-bl backdrop-blur-sm border-l border-b border-slate-700">{match[1]}</div>
                   <code className={`${className} block overflow-x-auto p-6 rounded-xl text-base leading-7`} {...props}>
                    {children}
                  </code>
                </div>
              ) : (
                <code className={className} {...props}>
                  {children}
                </code>
              )
            },
            img({node, ...props}) {
              return (
                <div className="my-10">
                  <img 
                    {...props} 
                    className="rounded-xl border border-slate-700 shadow-2xl mx-auto max-h-[600px] object-cover bg-slate-800"
                    alt={props.alt || "Documentation Image"}
                  />
                  {props.alt && (
                    <p className="text-center text-slate-500 text-base mt-3 italic">{props.alt}</p>
                  )}
                </div>
              );
            }
          }}
        >
          {content}
        </ReactMarkdown>
      </div>

      <div className="mt-24 pt-10 border-t border-slate-800 flex justify-between text-slate-500 text-base">
        <span>Last updated: October 2025</span>
        <a href="#" className="hover:text-neon-green transition-colors flex items-center gap-2">
          {language === 'jp' ? 'GitHubでこのページを編集' : 'Edit this page on GitHub'}
        </a>
      </div>
    </div>
  );
};

export default DocContent;