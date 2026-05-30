import { useState } from 'react'
import LandingPage from './components/LandingPage'
import Verifier from './components/Verifier'
import { 
  ShieldCheck,
  Volume2, 
  Video, 
  FileText, 
  CheckCircle2, 
  Plus, 
  Minus,
  Shield,
  ArrowRight,
} from 'lucide-react'

// Define explicit interfaces/types for our verification item
interface MockMediaItem {
  id: string;
  title: string;
  type: 'audio' | 'video' | 'text';
  sender: string;
  timestamp: string;
  status: 'authentic' | 'suspicious';
  confidence: number;
  description: string;
  fileName: string;
}

export default function App() {
  // Base text sizing state for senior accessibility
  const [textSizeModifier, setTextSizeModifier] = useState<number>(0) // -1, 0, +1, +2

  // Interactive items list
  const mockDatabase: MockMediaItem[] = [
    {
      id: '1',
      title: "Voice Mail from 'Grandson Jimmy'",
      type: 'audio',
      sender: "+1 (555) 321-9876",
      timestamp: "Today, 2:14 PM",
      status: 'suspicious',
      confidence: 97,
      description: "Urgent call requesting wire transfer. Spectral analysis indicates synthetic voice cloning (AI voice replica matching 97%).",
      fileName: "jimmy_voice_request.mp3"
    },
    {
      id: '2',
      title: "Video Call Recording: 'Bank Manager'",
      type: 'video',
      sender: "No Caller ID",
      timestamp: "Yesterday, 10:45 AM",
      status: 'suspicious',
      confidence: 89,
      description: "Lip-sync mismatch and artificial illumination patterns detected around chin and eyes. Likely real-time deepfake injection.",
      fileName: "bank_verification_clip.mp4"
    },
    {
      id: '3',
      title: "Retirement Benefit Notice",
      type: 'text',
      sender: "benefits@internalrevenue-gov.org",
      timestamp: "May 28, 2026",
      status: 'authentic',
      confidence: 99,
      description: "Cryptographically signed by Federal Benefit Division. Secure keys verified. Safe to open and interact with.",
      fileName: "benefits_statement.pdf"
    }
  ]

  // Accessibility size class resolver
  const getTextSizeClass = (base: string) => {
    if (textSizeModifier === -1) {
      if (base === 'text-xs') return 'text-[10px]'
      if (base === 'text-sm') return 'text-xs'
      if (base === 'text-base') return 'text-sm'
      if (base === 'text-lg') return 'text-base'
      if (base === 'text-xl') return 'text-lg'
      if (base === 'text-2xl') return 'text-xl'
      if (base === 'text-3xl') return 'text-2xl'
      if (base === 'text-4xl') return 'text-3xl'
      if (base === 'text-5xl') return 'text-4xl'
    }
    if (textSizeModifier === 1) {
      if (base === 'text-xs') return 'text-sm'
      if (base === 'text-sm') return 'text-base'
      if (base === 'text-base') return 'text-lg'
      if (base === 'text-lg') return 'text-xl'
      if (base === 'text-xl') return 'text-2xl'
      if (base === 'text-2xl') return 'text-3xl'
      if (base === 'text-3xl') return 'text-4xl'
      if (base === 'text-4xl') return 'text-5xl'
      if (base === 'text-5xl') return 'text-6xl'
    }
    if (textSizeModifier === 2) {
      if (base === 'text-xs') return 'text-base'
      if (base === 'text-sm') return 'text-lg'
      if (base === 'text-base') return 'text-xl'
      if (base === 'text-lg') return 'text-2xl'
      if (base === 'text-xl') return 'text-3xl'
      if (base === 'text-2xl') return 'text-4xl'
      if (base === 'text-3xl') return 'text-5xl'
      if (base === 'text-4xl') return 'text-6xl'
      if (base === 'text-5xl') return 'text-7xl'
    }
    return base // Default 0
  }

  return (
    <div className="min-h-screen bg-aura-surface-base text-white flex flex-col font-basel selection:bg-aura-authentic selection:text-black">
      
      {/* Sticky Header with Accessible Navigation Block */}
      <header className="sticky top-0 z-50 w-full bg-[#000000]/80 backdrop-blur-md border-b border-[#161616] transition-colors duration-normal">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Branding / Logo */}
          <a 
            href="#" 
            className="flex items-center gap-3 focus-visible:outline-none group"
            aria-label="Aura Verify Home"
          >
            <div className="w-10 h-10 rounded-aura-xs bg-white text-black flex items-center justify-center transition-transform duration-fast group-hover:scale-105 active:scale-95">
              <Shield className="w-5.5 h-5.5" />
            </div>
            <span className={`font-bold tracking-tight ${getTextSizeClass('text-2xl')} transition-colors duration-fast group-hover:text-aura-authentic`}>
              AURA <span className="text-aura-authentic font-light">Verify</span>
            </span>
          </a>

          {/* Accessible Navigation Block */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8">
              <li>
                <a 
                  href="#verifier" 
                  className={`font-semibold ${getTextSizeClass('text-lg')} text-aura-text-tertiary hover:text-white focus-visible:outline-none transition-colors duration-fast`}
                >
                  Verify Media
                </a>
              </li>
              <li>
                <a 
                  href="#database" 
                  className={`font-semibold ${getTextSizeClass('text-lg')} text-aura-text-tertiary hover:text-white focus-visible:outline-none transition-colors duration-fast`}
                >
                  Recent Scams
                </a>
              </li>
              <li>
                <a 
                  href="#protection" 
                  className={`font-semibold ${getTextSizeClass('text-lg')} text-aura-text-tertiary hover:text-white focus-visible:outline-none transition-colors duration-fast`}
                >
                  Family Guard
                </a>
              </li>
              <li>
                <a 
                  href="#support" 
                  className={`font-semibold ${getTextSizeClass('text-lg')} text-aura-text-tertiary hover:text-white focus-visible:outline-none transition-colors duration-fast`}
                >
                  Help Desk
                </a>
              </li>
            </ul>
          </nav>

          {/* Header Action Elements */}
          <div className="flex items-center gap-4">
            {/* Senior Text Resize Widget */}
            <div 
              className="flex items-center bg-[#161616] rounded-aura-xs p-1 gap-1 border border-neutral-800"
              aria-label="Text Size Controls"
              role="group"
            >
              <button 
                onClick={() => setTextSizeModifier(prev => Math.max(-1, prev - 1))}
                disabled={textSizeModifier === -1}
                className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-400 hover:text-white hover:bg-neutral-800 active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all focus-visible:outline-none"
                title="Decrease Text Size"
                aria-label="Decrease text size"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="text-xs px-1 text-neutral-400 font-bold" aria-live="polite">
                A
              </span>
              <button 
                onClick={() => setTextSizeModifier(prev => Math.min(2, prev + 1))}
                disabled={textSizeModifier === 2}
                className="w-8 h-8 rounded-full flex items-center justify-center text-neutral-400 hover:text-white hover:bg-neutral-800 active:scale-95 disabled:opacity-30 disabled:pointer-events-none transition-all focus-visible:outline-none"
                title="Increase Text Size"
                aria-label="Increase text size"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            {/* Large, high-visibility 'Get Protected' button */}
            <button 
              type="button"
              className="bg-white text-aura-text-secondary font-bold rounded-aura-md px-6 py-3 shadow-lg hover:bg-neutral-200 active:scale-95 active:bg-neutral-300 focus-visible:outline-none transition-all duration-fast"
              style={{ fontSize: textSizeModifier > 0 ? '20px' : '16px' }}
              onClick={() => alert("Aura Family Shield is now protecting your calls and messages. Thank you for staying safe!")}
            >
              Get Protected
            </button>
          </div>
        </div>
      </header>

      {/* Landing Page: Hero + Companion Showcase */}
      <LandingPage />

      {/* Main Layout Wrapper */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-12 flex flex-col gap-16">

        {/* Verifier Interactive Tool */}
        <section id="verifier" aria-labelledby="verifier-heading" className="w-full">
          <h2 id="verifier-heading" className="sr-only">AI Media Verification Scanner</h2>
          <Verifier />
        </section>

        {/* Database Grid of Recent AI Scams */}
        <section id="database" aria-labelledby="database-heading" className="flex flex-col gap-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <h2 id="database-heading" className={`font-extrabold text-white ${getTextSizeClass('text-3xl')}`}>
                Recent Alert Center
              </h2>
              <p className={`text-neutral-400 mt-1 ${getTextSizeClass('text-lg')}`}>
                Examples of active voice clone and deepfake call formats targeting families.
              </p>
            </div>
            <a 
              href="#protection"
              className="inline-flex items-center gap-2 text-aura-authentic font-bold hover:underline focus-visible:outline-none"
            >
              Learn security tips <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mockDatabase.map((item) => (
              <div 
                key={item.id}
                className="bg-[#161616] rounded-aura-sm p-6 border border-neutral-800 flex flex-col justify-between h-full hover:border-neutral-700 transition-colors duration-normal"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs text-neutral-500 font-bold">{item.timestamp}</span>
                    {item.status === 'suspicious' ? (
                      <span className="text-xs font-bold text-aura-suspicious bg-amber-500/10 px-2.5 py-1 rounded-full border border-aura-suspicious/20">
                        AI CLONE
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-aura-authentic bg-emerald-500/10 px-2.5 py-1 rounded-full border border-aura-authentic/20">
                        AUTHENTIC
                      </span>
                    )}
                  </div>
                  
                  <h3 className={`font-bold text-white mb-2 ${getTextSizeClass('text-xl')}`}>
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-2 text-neutral-400 text-sm mb-4">
                    {item.type === 'audio' && <Volume2 className="w-4 h-4 text-neutral-500" />}
                    {item.type === 'video' && <Video className="w-4 h-4 text-neutral-500" />}
                    {item.type === 'text' && <FileText className="w-4 h-4 text-neutral-500" />}
                    <span>Sender: {item.sender}</span>
                  </div>
                  <p className={`text-neutral-400 mb-6 ${getTextSizeClass('text-base')}`}>
                    {item.description}
                  </p>
                </div>

                <button 
                  onClick={() => document.getElementById('verifier')?.scrollIntoView({ behavior: 'smooth' })}
                  className="w-full py-2.5 bg-neutral-950 hover:bg-neutral-900 border border-neutral-800 text-sm font-semibold rounded-aura-xs text-neutral-300 hover:text-white active:scale-95 focus-visible:outline-none transition-all"
                >
                  Load to Scanner
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Protection / Education Section */}
        <section id="protection" aria-labelledby="protection-heading" className="bg-[#161616] rounded-aura-md p-8 md:p-12 border border-neutral-800 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <div className="flex flex-col gap-6">
            <div className="w-12 h-12 rounded-full bg-emerald-500/10 border border-aura-authentic/30 flex items-center justify-center text-aura-authentic">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h2 id="protection-heading" className={`font-extrabold text-white mb-4 ${getTextSizeClass('text-3xl')}`}>
                Activate Family Voice Protection
              </h2>
              <p className={`text-neutral-400 mb-4 leading-relaxed ${getTextSizeClass('text-lg')}`}>
                Get instant verification on calls to your cell phone. Aura blocks spoofed phone numbers and plays a safety warning if a voice cloned scammer tries to target you.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3 text-neutral-300 text-base">
                  <CheckCircle2 className="w-5 h-5 text-aura-authentic flex-shrink-0" />
                  <span>Real-time voice verification on incoming calls</span>
                </li>
                <li className="flex items-center gap-3 text-neutral-300 text-base">
                  <CheckCircle2 className="w-5 h-5 text-aura-authentic flex-shrink-0" />
                  <span>Simple dashboard tailored for older adults</span>
                </li>
                <li className="flex items-center gap-3 text-neutral-300 text-base">
                  <CheckCircle2 className="w-5 h-5 text-aura-authentic flex-shrink-0" />
                  <span>Free technical support via phone call anytime</span>
                </li>
              </ul>
            </div>
            <div className="pt-2">
              <button 
                onClick={() => alert("Connecting you with our support staff to help set up your Family Voice Shield...")}
                className="bg-white hover:bg-neutral-200 text-black font-extrabold px-8 py-3.5 rounded-aura-xs active:scale-95 focus-visible:outline-none transition-all"
                style={{ fontSize: textSizeModifier > 0 ? '20px' : '16px' }}
              >
                Set Up Protection Call
              </button>
            </div>
          </div>

          <div className="flex flex-col bg-neutral-950 p-6 md:p-8 rounded-aura-sm border border-neutral-850 gap-6">
            <h3 className={`font-bold text-white ${getTextSizeClass('text-xl')}`}>
              Why Seniors Choose Aura
            </h3>
            
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="text-2xl font-black text-neutral-600 flex-shrink-0">01</div>
                <div>
                  <h4 className="font-bold text-white mb-1 text-base">No Technical Setup</h4>
                  <p className="text-neutral-400 text-sm">We handle all technical aspects. You just answer calls normally.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="text-2xl font-black text-neutral-600 flex-shrink-0">02</div>
                <div>
                  <h4 className="font-bold text-white mb-1 text-base">Large Legible Text</h4>
                  <p className="text-neutral-400 text-sm">Easily adjust page sizes with one-click buttons designed for absolute readability.</p>
                </div>
              </div>
              
              <div className="flex gap-4">
                <div className="text-2xl font-black text-neutral-600 flex-shrink-0">03</div>
                <div>
                  <h4 className="font-bold text-white mb-1 text-base">Safe & Private</h4>
                  <p className="text-neutral-400 text-sm">Your calls and voice recordings are cryptographically encrypted. No data is ever sold.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      {/* Footer Support section */}
      <footer id="support" className="bg-[#161616]/40 border-t border-[#161616] mt-auto">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-aura-authentic" />
              <span className="font-bold text-white">AURA Family Safety</span>
            </div>
            <p className="text-neutral-400 text-sm">
              Protecting seniors against digital manipulation and synthetic identity scams.
            </p>
          </div>

          <div className="flex flex-wrap gap-8">
            <div className="flex flex-col gap-2 text-sm">
              <span className="font-bold text-white">Direct Support Helpline</span>
              <span className="text-aura-authentic font-bold text-lg"> 01977-336930</span>
            </div>
            <div className="flex flex-col gap-2 text-sm">
              <span className="font-bold text-white">Resources</span>
              <a href="#" className="text-neutral-400 hover:text-white">Fraud Prevention Center</a>
            </div>
          </div>
        </div>
        <div className="border-t border-[#161616] py-6 text-center text-xs text-neutral-500">
          &copy; 2026 Aura Security. Verified compliant under WCAG 2.2 AA Contrast Standards.
        </div>
      </footer>

    </div>
  )
}
