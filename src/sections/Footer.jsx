import React, { useState } from 'react'
import { socialImgs } from '../constants'
import AnimatedSignature from '../components/AnimatedSignature'

const policies = {
  terms: {
    title: 'Terms & Conditions',
    body: 'This portfolio is provided for information only. All project details, logos and case studies are shown to present the work of Saqlain Supariwala. You may not copy or reuse the content, code or 3D assets without written permission.',
  },
  privacy: {
    title: 'Privacy Policy',
    body: 'This site does not use analytics or tracking cookies. If you send a message through the contact form, your name, email and message are used only to reply to you. They are not sold or shared with anyone else.',
  },
  cookies: {
    title: 'Cookie Policy',
    body: 'This site does not set its own cookies. Third-party services used for fonts and the 3D viewer may load assets from their own servers, but no personal data is stored by this site.',
  },
}

const Footer = () => {
  const [openPolicy, setOpenPolicy] = useState(null);

  return (
    <footer className='footer'>
      <div className='footer-container'>
        {/* Left Section - Policies */}
        <div className='flex flex-col gap-2'>
          <button type='button' onClick={() => setOpenPolicy('terms')} className='text-white-50 text-center md:text-start hover:text-cyan-300 transition-colors cursor-pointer'>Terms & Conditions</button>
          <button type='button' onClick={() => setOpenPolicy('privacy')} className='text-blue-50 text-sm text-center md:text-start hover:text-cyan-300 transition-colors cursor-pointer'>Privacy Policy</button>
          <button type='button' onClick={() => setOpenPolicy('cookies')} className='text-blue-50 text-sm text-center md:text-start hover:text-cyan-300 transition-colors cursor-pointer'>Cookie Policy</button>
        </div>

        {/* Center Section - Social Media Links */}
        <div className='socials'>
          {socialImgs.map((social) => (
            <a 
              key={social.name} 
              href={social.url} 
              target="_blank" 
              rel="noopener noreferrer"
              aria-label={social.name}
              className='icon'
            >
              <img src={social.imgPath} alt={social.name} className='size-5 object-contain' />
            </a>
          ))}
        </div>

        {/* Right Section - Signature & Copyright */}
        <div className='flex flex-col gap-2 items-center md:items-end'>
          <AnimatedSignature className="w-44 sm:w-52 md:w-56 h-12 md:h-14 mb-0.5" />
          <p className='text-white-50 flex items-center gap-1.5 flex-wrap justify-center md:justify-end text-sm'>
            © {new Date().getFullYear()} <span className="font-display font-bold text-white">Saqlain</span> <span className="text-cyan-400">·</span> <span className="font-calligraphy text-base text-cyan-300">handcrafted with passion</span>
          </p>
          <p className='text-blue-50 text-xs font-tech tracking-wider uppercase'>All rights reserved</p>
        </div>
      </div>

      {openPolicy && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
          onClick={() => setOpenPolicy(null)}
        >
          <div
            className="w-full max-w-md bg-zinc-950 border border-cyan-500/30 rounded-xl p-6 shadow-[0_0_30px_rgba(6,182,212,0.2)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-display text-lg font-bold text-white">{policies[openPolicy].title}</h3>
              <button
                type="button"
                onClick={() => setOpenPolicy(null)}
                aria-label="Close"
                className="text-zinc-400 hover:text-white text-xl leading-none cursor-pointer"
              >
                ×
              </button>
            </div>
            <p className="text-blue-50 text-sm leading-relaxed">{policies[openPolicy].body}</p>
          </div>
        </div>
      )}
    </footer>
  )
}

export default Footer
