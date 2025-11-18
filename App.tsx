import React, { useState, useCallback, useRef, useEffect } from 'react';
import { 
  BookOpen, 
  Briefcase, 
  MessageCircle, 
  CheckCircle2, 
  Sparkles, 
  Copy, 
  RefreshCw, 
  ArrowRight, 
  Trash2,
  PenLine
} from 'lucide-react';
import { Tone, ToneOption } from './types';
import { rewriteText } from './services/gemini';
import { ToneButton } from './components/ToneButton';

const TONE_OPTIONS: ToneOption[] = [
  {
    id: Tone.STORY,
    label: "Story Format",
    description: "Narrative & engaging",
    icon: <BookOpen size={24} />,
    color: "purple"
  },
  {
    id: Tone.FORMAL,
    label: "Formal",
    description: "Professional & polite",
    icon: <Briefcase size={24} />,
    color: "blue"
  },
  {
    id: Tone.FRIEND,
    label: "To a Friend",
    description: "Casual & warm",
    icon: <MessageCircle size={24} />,
    color: "green"
  },
  {
    id: Tone.GRAMMAR,
    label: "Fix Grammar",
    description: "Precise & correct",
    icon: <CheckCircle2 size={24} />,
    color: "orange"
  }
];

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [selectedTone, setSelectedTone] = useState<Tone | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copySuccess, setCopySuccess] = useState(false);

  // Refs for auto-scrolling
  const resultRef = useRef<HTMLDivElement>(null);

  const handleRewrite = useCallback(async () => {
    if (!inputText.trim() || !selectedTone) return;

    setIsGenerating(true);
    setError(null);
    setResult(null);
    setCopySuccess(false);

    try {
      const rewritten = await rewriteText(inputText, selectedTone);
      setResult(rewritten);
    } catch (err) {
      setError("Something went wrong while rewriting. Please check your connection or API key.");
    } finally {
      setIsGenerating(false);
    }
  }, [inputText, selectedTone]);

  // Scroll to result when it appears
  useEffect(() => {
    if (result && resultRef.current) {
      resultRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [result]);

  const handleCopy = async () => {
    if (result) {
      await navigator.clipboard.writeText(result);
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  const handleClear = () => {
    setInputText('');
    setResult(null);
    setSelectedTone(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 text-slate-800 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <PenLine size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">HelpYouWrite</h1>
          </div>
          <a 
            href="https://github.com/google-gemini/generative-ai-js" 
            target="_blank" 
            rel="noreferrer"
            className="text-xs font-medium text-slate-500 hover:text-indigo-600 transition-colors"
          >
            Powered by Gemini 2.5 Flash
          </a>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-8 sm:py-12">
        
        {/* Hero Section */}
        <div className="text-center mb-10 max-w-2xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mb-4">
            Refine your writing with AI
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Draft your thoughts freely, then choose a tone to instantly transform your message into something perfect.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 lg:gap-10 items-start">
          
          {/* Left Column: Input */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden flex flex-col h-[500px]">
              <div className="p-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
                <span className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Original Text</span>
                {inputText.length > 0 && (
                  <button 
                    onClick={handleClear}
                    className="text-slate-400 hover:text-red-500 transition-colors p-1 rounded-md hover:bg-red-50"
                    title="Clear text"
                  >
                    <Trash2 size={16} />
                  </button>
                )}
              </div>
              <textarea
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Type or paste your draft here..."
                className="flex-1 w-full p-6 resize-none focus:outline-none text-lg leading-relaxed placeholder:text-slate-300 bg-transparent"
                spellCheck={false}
              />
              <div className="p-4 bg-slate-50 border-t border-slate-100 text-xs text-slate-400 flex justify-end">
                {inputText.length} characters
              </div>
            </div>
          </div>

          {/* Right Column: Controls & Output */}
          <div className="space-y-6 flex flex-col h-full">
            
            {/* Tone Selection */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Sparkles size={16} className="text-indigo-500" />
                Choose a Tone
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {TONE_OPTIONS.map((option) => (
                  <ToneButton
                    key={option.id}
                    option={option}
                    isSelected={selectedTone === option.id}
                    onClick={() => setSelectedTone(option.id)}
                    disabled={isGenerating}
                  />
                ))}
              </div>

              <button
                onClick={handleRewrite}
                disabled={!inputText.trim() || !selectedTone || isGenerating}
                className={`
                  mt-6 w-full py-4 px-6 rounded-xl font-bold text-white text-lg shadow-lg flex items-center justify-center gap-3 transition-all duration-300
                  ${!inputText.trim() || !selectedTone || isGenerating
                    ? 'bg-slate-300 shadow-none cursor-not-allowed'
                    : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-indigo-200 active:transform active:scale-[0.98]'}
                `}
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="animate-spin" size={24} />
                    Rewriting...
                  </>
                ) : (
                  <>
                    Rewrite Text <ArrowRight size={24} />
                  </>
                )}
              </button>
            </div>

            {/* Output Area */}
            {(result || error) && (
              <div 
                ref={resultRef}
                className="bg-white rounded-2xl shadow-xl border border-indigo-100 overflow-hidden flex flex-col flex-1 animate-fade-in"
              >
                <div className="p-4 border-b border-slate-100 bg-indigo-50/30 flex justify-between items-center">
                   <span className="text-sm font-semibold text-indigo-600 uppercase tracking-wider flex items-center gap-2">
                    <Sparkles size={14} />
                    AI Result
                  </span>
                  {result && (
                    <button
                      onClick={handleCopy}
                      className={`flex items-center gap-1 text-xs font-medium px-2 py-1 rounded transition-colors ${copySuccess ? 'text-green-600 bg-green-50' : 'text-slate-500 hover:text-indigo-600 hover:bg-indigo-50'}`}
                    >
                      {copySuccess ? <CheckCircle2 size={14} /> : <Copy size={14} />}
                      {copySuccess ? 'Copied!' : 'Copy'}
                    </button>
                  )}
                </div>
                
                <div className="p-6 flex-1 bg-indigo-50/10 min-h-[200px]">
                  {error ? (
                     <div className="h-full flex flex-col items-center justify-center text-red-500 text-center p-4">
                        <p className="font-medium">Oops!</p>
                        <p className="text-sm mt-1">{error}</p>
                     </div>
                  ) : (
                    <div className="prose prose-slate max-w-none text-lg text-slate-800 leading-relaxed whitespace-pre-wrap">
                      {result}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Empty State Placeholder for Right Column (when no result yet) */}
            {!result && !error && (
              <div className="hidden lg:flex flex-1 rounded-2xl border-2 border-dashed border-slate-200 items-center justify-center text-slate-400 p-8 text-center bg-slate-50/50">
                <div>
                  <div className="mx-auto w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                    <ArrowRight size={24} className="text-slate-300" />
                  </div>
                  <p className="font-medium">Your rewritten text will appear here</p>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>
    </div>
  );
};

export default App;