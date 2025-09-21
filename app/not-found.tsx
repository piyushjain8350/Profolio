import Link from 'next/link'
import { Terminal, Bug, AlertTriangle, Shield } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-black text-green-400 font-mono flex items-center justify-center">
      {/* Background effect */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-green-900/20 to-black"></div>
      </div>

      <div className="max-w-2xl mx-auto px-4 text-center relative z-10">
        <div className="mb-8">
          <div className="flex justify-center gap-4 mb-6">
            <Bug className="w-12 h-12 text-red-500 animate-pulse" />
            <AlertTriangle className="w-12 h-12 text-yellow-500 animate-pulse" />
            <Shield className="w-12 h-12 text-green-500 animate-pulse" />
          </div>
          <h1 className="text-6xl font-bold mb-4">
            <span className="text-green-400">404</span>
            <span className="text-cyan-400">_ERROR</span>
          </h1>
          <div className="bg-gray-900/50 border border-green-500/30 rounded-lg p-4 mb-8">
            <div className="text-green-400 mb-2">
              <span className="text-cyan-400">$</span> error_log.txt
            </div>
            <div className="text-green-300 text-sm">
              <p>ERROR: Page not found in system directory</p>
              <p className="text-cyan-400">STATUS: Access Denied</p>
              <p>REASON: Invalid path or corrupted link</p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <p className="text-xl text-green-300">
            The requested resource has been moved, deleted, or never existed.
          </p>
          <div className="flex justify-center gap-4">
            <Link 
              href="/"
              className="inline-flex items-center px-6 py-3 bg-green-600 hover:bg-green-700 text-black font-mono border border-green-400 transition-colors"
            >
              <Terminal className="mr-2 w-5 h-5" />
              Return to Home
            </Link>
          </div>
          <div className="mt-8 text-sm text-green-500">
            <p>System Status: <span className="text-cyan-400">SECURE</span></p>
            <p className="text-xs mt-2">All other systems operational</p>
          </div>
        </div>
      </div>
    </div>
  )
} 