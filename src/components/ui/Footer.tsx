'use client';

import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#0D1230] border-t border-white/10">
      {/* Tricolor accent */}
      <div className="h-1 bg-gradient-to-r from-[#FF6B35] via-white to-[#138808]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8">

          {/* About */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">About</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">About JanMitra</Link></li>
              <li><Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">Our Mission</Link></li>
              <li><Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">Sources</Link></li>
              <li><Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">Disclaimer</Link></li>
            </ul>
          </div>

          {/* Citizen Services */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Citizen Services</h3>
            <ul className="space-y-2">
              <li><Link href="/schemes" className="text-sm text-gray-400 hover:text-white transition-colors">Scheme Directory</Link></li>
              <li><Link href="/eligibility" className="text-sm text-gray-400 hover:text-white transition-colors">Eligibility Checker</Link></li>
              <li><Link href="/scam-detector" className="text-sm text-gray-400 hover:text-white transition-colors">Scam Detection</Link></li>
              <li><Link href="/ask" className="text-sm text-gray-400 hover:text-white transition-colors">Citizen Assistance</Link></li>
            </ul>
          </div>

          {/* Official Resources */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Official Resources</h3>
            <ul className="space-y-2">
              <li><a href="https://www.india.gov.in" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors inline-flex items-center gap-1">India.gov.in <span className="text-[10px]">↗</span></a></li>
              <li><a href="https://www.myscheme.gov.in" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors inline-flex items-center gap-1">MyScheme.gov.in <span className="text-[10px]">↗</span></a></li>
              <li><a href="https://www.digitalindia.gov.in" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors inline-flex items-center gap-1">Digital India <span className="text-[10px]">↗</span></a></li>
              <li><a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors inline-flex items-center gap-1">Cyber Crime Portal <span className="text-[10px]">↗</span></a></li>
            </ul>
          </div>

          {/* Help & Support */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Help</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">FAQ</Link></li>
              <li><Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">Citizen Help</Link></li>
              <li><Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">Contact</Link></li>
              <li><Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">Feedback</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">Legal</h3>
            <ul className="space-y-2">
              <li><Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">Terms of Use</Link></li>
              <li><Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">Accessibility</Link></li>
              <li><Link href="/" className="text-sm text-gray-400 hover:text-white transition-colors">Disclaimer</Link></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold text-white">JanMitra</span>
            <span className="text-xs text-gray-500">Citizen Services Platform</span>
          </div>
          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} JanMitra. Information sourced from official government portals. Not affiliated with the Government of India.
          </p>
        </div>
      </div>
    </footer>
  );
}
