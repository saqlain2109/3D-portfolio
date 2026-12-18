import React, { useEffect, useRef, useState } from 'react'
import TitleHeader from "../components/TitleHeader";
import Reveal from '../components/Reveal';
import emailjs from '@emailjs/browser';
import confetti from 'canvas-confetti';
import useLazyComponent from '../hooks/useLazyComponent';

// Load the 3D contact scene only when the visitor scrolls near it
const loadContactExperience = () => import('../components/ContactExperience');

const Contact = () => {
    const formRef = useRef(null);
    const sceneRef = useRef(null);
    const [showScene, setShowScene] = useState(false);
    const ContactExperience = useLazyComponent(loadContactExperience, showScene);
    const [loading, setLoading] = useState(false);
    const [status, setStatus] = useState({ message: '', type: '' });
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      message: "",
    });
  
    useEffect(() => {
      const el = sceneRef.current;
      if (!el) return;
      if (!('IntersectionObserver' in window)) {
        setShowScene(true);
        return;
      }
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setShowScene(true);
            observer.disconnect();
          }
        },
        { rootMargin: '300px 0px' }
      );
      observer.observe(el);
      return () => observer.disconnect();
    }, []);

    const handleChange = (e) => {
      const { name, value } = e.target;
      setFormData({ ...formData, [name]: value });
    };
  
    const handleSubmit = async (e) => {
      e.preventDefault();
      setLoading(true);
      setStatus({ message: '', type: '' });

      try {
        const serviceId = import.meta.env.VITE_APP_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_APP_EMAILJS_TEMPLET_ID || import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY;

        if (serviceId && templateId && publicKey) {
          await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
        }
        
        setStatus({ message: 'Thank you! Your message has been sent successfully.', type: 'success' });
        setFormData({ name: '', email: '', message: '' });

        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
          confetti({
            particleCount: 60,
            spread: 65,
            origin: { y: 0.7 },
            colors: ['#38bdf8', '#818cf8', '#22d3ee'],
          });
        }
      } catch (error) {
        console.error('EmailJs Error:', error);
        setStatus({ message: 'Something went wrong. Please try again or reach out directly via LinkedIn/Email.', type: 'error' });
      } finally {
        setLoading(false);
      }
    };

  return (
    <section id='contact' className='flex-center section-padding'>
        <div className='w-full h-full md:px-10 px-5'>
            <TitleHeader 
              title='Get In Touch With Me'
              sub='📧 Contact Information'
            /> 
            <p className="font-calligraphy text-center text-xl md:text-2xl text-purple-300/90 mt-3 -rotate-1">
              ~ let's collaborate & build something remarkable together ~
            </p>

            <div className="mt-16 grid-12-cols">
                <Reveal className='xl:col-span-7'>
                    <div className='flex-center card-border rounded-xl p-6 md:p-10 hover:border-cyan-500/30 transition-colors duration-500'>
                    <form onSubmit={handleSubmit} ref={formRef} className='w-full flex flex-col gap-6'>
                        <div>
                            <label htmlFor="name" className="font-tech text-xs tracking-wider uppercase text-cyan-300/80 mb-1 block">Name</label>
                            <input 
                              type="text" 
                              id='name' 
                              name='name' 
                              placeholder='Your Name' 
                              value={formData.name} 
                              onChange={handleChange} 
                              required 
                            />
                        </div>
                        <div>
                            <label htmlFor="email" className="font-tech text-xs tracking-wider uppercase text-cyan-300/80 mb-1 block">Email</label>
                            <input 
                              type="email" 
                              id='email' 
                              name='email' 
                              placeholder='Your Email' 
                              value={formData.email} 
                              onChange={handleChange} 
                              required 
                            />
                        </div>
                        <div>
                            <label htmlFor="message" className="font-tech text-xs tracking-wider uppercase text-cyan-300/80 mb-1 block">Message</label>
                            <textarea 
                              id='message' 
                              name='message' 
                              placeholder='Your Message' 
                              value={formData.message} 
                              onChange={handleChange} 
                              required 
                              rows={6} 
                              style={{resize: 'none'}} 
                            />
                        </div>

                        {status.message && (
                          <div className={`p-4 rounded-lg text-sm font-medium ${status.type === 'success' ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-500/30' : 'bg-rose-950/80 text-rose-300 border border-rose-500/30'}`}>
                            {status.message}
                          </div>
                        )}

                        <div>
                            <button type='submit' disabled={loading} className='w-full cursor-pointer h-14'>
                                <div className='cta-button group'>
                                    <p className='text'>{loading ? 'Sending...' : status.type === 'success' ? 'Message Sent ✓' : 'Send Message'}</p>
                                    <div className='arrow-wrapper'>
                                        {loading ? (
                                          <span className='size-4 rounded-full border-2 border-black/30 border-t-black animate-spin' aria-hidden="true" />
                                        ) : (
                                          <img src="/images/arrow-down.svg" alt="arrow" />
                                        )}
                                    </div>
                                </div>
                            </button>
                        </div>
                    </form>
                    </div>
                </Reveal>

                <Reveal delay={0.15} className='xl:col-span-5 min-h-96'>
                    <div ref={sceneRef} className='w-full h-full min-h-[400px] hover:cursor-grab rounded-3xl overflow-hidden card-border' >
                        {ContactExperience ? (
                          <ContactExperience />
                        ) : (
                          <div className='w-full h-full min-h-[400px] flex items-center justify-center text-xs font-tech tracking-wider uppercase text-cyan-300/60'>Loading 3D scene…</div>
                        )}
                    </div>
                </Reveal>
            </div>

        </div>
    </section>
  )
}

export default Contact
