'use client';

import React, { useState, useRef } from 'react';
import * as htmlToImage from 'html-to-image';

// 1. Strict TypeScript Interfaces for Configuration Elements
interface GradientOption {
  name: string;
  class: string;
}

interface FontOption {
  name: string;
  class: string;
}

interface PaddingOption {
  name: string;
  class: string;
}

// 2. Strongly Typed Datasets
const gradients: GradientOption[] = [
  { name: 'Aurora', class: 'bg-gradient-to-tr from-[#FF9D72] via-[#FFD700] to-[#CCFFD9]' },
  { name: 'Midnight Ocean', class: 'bg-gradient-to-tl from-[#1A2980] via-[#2193b0] to-[#1A2980]' },
  { name: 'Retro Sunset', class: 'bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-200 via-violet-600 to-sky-900' },
];

const fonts: FontOption[] = [
  { name: 'Default Mono', class: 'font-mono' },
  { name: 'Modern Sans', class: 'font-sans' },
  { name: 'Classic Serif', class: 'font-serif' },
];

const paddings: PaddingOption[] = [
  { name: 'Compact', class: 'p-6 md:p-8' },
  { name: 'Standard', class: 'p-12 md:p-16' },
  { name: 'Cinematic', class: 'p-16 md:p-24' },
];

export default function SnapText() {
  const [text, setText] = useState<string>('// Paste your beautiful code, logs, \n// or thoughts here...\n\nconst greet = () => "Hello Week 4!";');
  const [activeGradient, setActiveGradient] = useState<string>(gradients[0].class);
  const [activeFont, setActiveFont] = useState<string>(fonts[0].class);
  const [activePadding, setActivePadding] = useState<string>(paddings[1].class);
  
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [statusText, setStatusText] = useState<string>('');

  // Explicit HTML Div Element reference typing
  const previewRef = useRef<HTMLDivElement>(null);

  const exportImage = async (): Promise<void> => {
    if (previewRef.current === null || isExporting) return;
    
    setIsExporting(true);
    setStatusText('Generating pristine PNG...');

    try {
      await new Promise((res) => setTimeout(res, 50));
      
      const dataUrl = await htmlToImage.toPng(previewRef.current, { 
        pixelRatio: 2,
        style: {
          transform: 'scale(1)',
        }
      });
      
      const link = document.createElement('a');
      link.download = `snaptext-${Date.now()}.png`;
      link.href = dataUrl;
      // Some browsers (notably Safari/iOS) only honor a synthetic click on a
      // download link if it's actually attached to the document.
      document.body.appendChild(link);
      link.click();
      link.remove();
      setStatusText('Success! Ready for social media.');
    } catch (err) {
      console.error('Export error encountered:', err);
      setStatusText('Export failed. Try again.');
    } finally {
      setTimeout(() => setStatusText(''), 3000);
      setIsExporting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] text-[#eee] p-6 md:p-10 font-sans">
      
      {/* HEADER SECTION */}
      <header className="flex flex-col md:flex-row items-start md:items-center justify-between pb-8 border-b border-[#333] mb-10 gap-4">
        <div>
          <h1 className="mb-1 text-3xl font-bold text-white">SnapText 📸</h1>
          <p className="text-[#aaa]">6in6 Challenge Week 4 Clutch Release</p>
        </div>
        <div className="flex items-center justify-end w-full gap-4 md:w-auto">
          {statusText && <span className="text-sm italic text-amber-300">{statusText}</span>}
          <button 
            onClick={exportImage}
            disabled={isExporting}
            className="px-6 py-3 bg-[#eee] text-[#121212] font-bold rounded-lg hover:bg-white transition-all disabled:opacity-50 whitespace-nowrap"
          >
            {isExporting ? 'Processing...' : 'Download PNG'}
          </button>
        </div>
      </header>

      {/* TWO-COLUMN LAYOUT */}
      <main className="grid grid-cols-1 lg:grid-cols-[380px_1fr] gap-10">
        
        {/* LEFT COLUMN: CONTROLS */}
        <section className="space-y-6">
          <div className="space-y-2">
            <label htmlFor="snaptext-input" className="text-xs font-semibold text-[#aaa] uppercase tracking-wide">Input Text / Code</label>
            <textarea
              id="snaptext-input"
              value={text}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setText(e.target.value)}
              className="w-full h-64 p-4 bg-[#1E1E1E] text-[#ccc] rounded-lg border border-[#333] font-mono text-sm focus:border-amber-400 focus:ring-1 focus:ring-amber-400 focus:outline-none resize-none"
              placeholder="Start typing or paste..."
            />
          </div>

          {/* COMBINED FEATURE 2: TYPE-SAFE FONT SELECTOR */}
          <div className="space-y-2">
            <label htmlFor="snaptext-font" className="text-xs font-semibold text-[#aaa] uppercase tracking-wide">Font Style</label>
            <select
              id="snaptext-font"
              value={activeFont}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setActiveFont(e.target.value)}
              className="w-full p-3 bg-[#1E1E1E] text-[#ccc] rounded-lg border border-[#333] text-sm focus:outline-none focus:border-amber-400"
            >
              {fonts.map((font) => (
                <option key={font.name} value={font.class}>
                  {font.name}
                </option>
              ))}
            </select>
          </div>

          {/* COMBINED FEATURE 3: DYNAMIC PADDING SELECTOR */}
          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#aaa] uppercase tracking-wide">Canvas Padding</label>
            <div className="grid grid-cols-3 gap-2">
              {paddings.map((pad) => (
                <button
                  key={pad.name}
                  onClick={() => setActivePadding(pad.class)}
                  className={`py-2 px-3 text-xs font-medium rounded-lg border transition-all ${
                    activePadding === pad.class 
                      ? 'border-amber-400 bg-amber-400/10 text-white' 
                      : 'border-[#333] bg-[#1E1E1E] text-[#aaa] hover:border-[#555]'
                  }`}
                >
                  {pad.name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-semibold text-[#aaa] uppercase tracking-wide">Background Gradient</label>
            <div className="grid grid-cols-3 gap-3">
              {gradients.map((grad) => (
                <button 
                  key={grad.name}
                  onClick={() => setActiveGradient(grad.class)}
                  className={`w-full h-16 rounded-lg border-2 transition-all ${grad.class} ${activeGradient === grad.class ? 'border-amber-400 scale-105' : 'border-transparent hover:border-amber-400/50'}`}
                  title={grad.name}
                  aria-label={`${grad.name} background gradient`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* RIGHT COLUMN: LIVE PREVIEW & EXPORT TARGET */}
        <section className="space-y-2 h-max">
          <label className="text-xs font-semibold text-[#aaa] uppercase tracking-wide px-2">Live Canvas Preview</label>
          
          {/* EXPORT TARGET CONTAINER (Dynamic Padding Applied Instantly Here) */}
          <div 
            ref={previewRef}
            className={`w-full h-max rounded-xl flex items-center justify-center transition-all shadow-inner overflow-hidden ${activeGradient} ${activePadding}`}
          >
            
            {/* THE CODE WINDOW */}
            <div className="w-full h-max bg-[#1E1E1E]/95 backdrop-blur-sm shadow-2xl rounded-lg overflow-hidden border border-[#333]">
              
              {/* macOS Style Window Controls */}
              <div className="h-8 bg-[#181818] px-4 flex items-center gap-2 border-b border-[#333]">
                <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
                <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
                <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
              </div>

              {/* Text Area Canvas (Dynamic Typography Applied Instantly Here) */}
              <pre className={`p-6 text-sm leading-relaxed wrap-break-words whitespace-pre-wrap text-[#ccc] ${activeFont}`}>
                {text || "// Your canvas is empty..."}
              </pre>

            </div>
          </div>
        </section>
      </main>

    </div>
  );
}