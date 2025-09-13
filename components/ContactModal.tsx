import React, { useState, useRef, useEffect, useCallback } from 'react';
import { gsap } from 'gsap';
import { SpinnerIcon, XIcon } from './Icons';
import Tooltip from './Tooltip';

interface ContactModalProps {
    onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ onClose }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const formRef = useRef<HTMLFormElement>(null);
    const modalRef = useRef<HTMLDivElement>(null);
    const backdropRef = useRef<HTMLDivElement>(null);

    const handleClose = useCallback(() => {
        if (isSubmitting) return;
        const modal = modalRef.current;
        const backdrop = backdropRef.current;
        if (modal && backdrop) {
            gsap.to(modal, { y: 20, scale: 0.95, opacity: 0, duration: 0.2, ease: 'power2.in' });
            gsap.to(backdrop, { opacity: 0, duration: 0.2, ease: 'power2.in', onComplete: onClose });
        } else {
            onClose();
        }
    }, [onClose, isSubmitting]);

    useEffect(() => {
        const modal = modalRef.current;
        const backdrop = backdropRef.current;
        if (modal && backdrop) {
            document.body.style.overflow = 'hidden';
            gsap.set(modal, { y: 20, scale: 0.95, opacity: 0 });
            gsap.set(backdrop, { opacity: 0 });

            gsap.to(backdrop, { opacity: 1, duration: 0.3, ease: 'power2.out' });
            gsap.to(modal, { y: 0, scale: 1, opacity: 1, duration: 0.3, ease: 'power2.out' });
        }
        
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') handleClose();
        };
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = 'auto';
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [handleClose]);

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsSubmitting(false);
        alert('Thank you for your message. We will get back to you shortly!');
        formRef.current?.reset();
        handleClose();
    };

    return (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4" role="dialog" aria-modal="true">
            <div ref={backdropRef} onClick={handleClose} className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
            <div ref={modalRef} className="relative bg-gray-800 border border-gray-700 w-full max-w-4xl rounded-lg shadow-2xl text-white overflow-hidden">
                <div className="absolute top-4 right-4 z-20">
                    <Tooltip text="Close">
                        <button onClick={handleClose} className="text-gray-400 hover:text-white" aria-label="Close" disabled={isSubmitting}>
                            <XIcon className="w-6 h-6" />
                        </button>
                    </Tooltip>
                </div>
                
                <div className="p-8 max-h-[90vh] overflow-y-auto">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-white">Get in Touch</h2>
                        <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">Have questions or an idea? We'd love to hear from you. Fill out the form below or email us.</p>
                    </div>
                    <form ref={formRef} onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                                <input type="text" id="name" name="name" required className="w-full bg-gray-700/50 border border-gray-600 rounded-md py-2.5 px-4 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none disabled:opacity-50" placeholder="Your Name" disabled={isSubmitting} />
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                                <input type="email" id="email" name="email" required className="w-full bg-gray-700/50 border border-gray-600 rounded-md py-2.5 px-4 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none disabled:opacity-50" placeholder="you@example.com" disabled={isSubmitting} />
                            </div>
                            <div>
                                <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">Company <span className="text-gray-500">(Optional)</span></label>
                                <input type="text" id="company" name="company" className="w-full bg-gray-700/50 border border-gray-600 rounded-md py-2.5 px-4 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none disabled:opacity-50" placeholder="Your Company" disabled={isSubmitting} />
                            </div>
                            <div>
                                <label htmlFor="address" className="block text-sm font-medium text-gray-300 mb-2">Address <span className="text-gray-500">(Optional)</span></label>
                                <input type="text" id="address" name="address" className="w-full bg-gray-700/50 border border-gray-600 rounded-md py-2.5 px-4 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none disabled:opacity-50" placeholder="123 Main St, City, Country" disabled={isSubmitting} />
                            </div>
                        </div>
                        <div className="mt-6">
                            <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Your Idea or Reason for Contact</label>
                            <textarea id="message" name="message" rows={5} required className="w-full bg-gray-700/50 border border-gray-600 rounded-md py-2.5 px-4 text-white focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none disabled:opacity-50" placeholder="Describe your idea or how we can help..." disabled={isSubmitting}></textarea>
                        </div>
                        <div className="mt-8 text-center">
                            <button type="submit" data-magnetic="true" disabled={isSubmitting} className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 inline-block hover:shadow-lg hover:shadow-indigo-500/40 disabled:bg-indigo-800 disabled:cursor-not-allowed disabled:transform-none disabled:shadow-none">
                                {isSubmitting ? (
                                    <div className="flex items-center justify-center">
                                        <SpinnerIcon className="w-6 h-6 mr-3" />
                                        <span>Sending...</span>
                                    </div>
                                ) : (
                                    'Send Message'
                                )}
                            </button>
                        </div>
                    </form>
                    <div className="text-center mt-12 text-gray-400">
                        <p>You can also reach us at:</p>
                        <a href="mailto:support@aionus.com" className="text-indigo-400 hover:text-indigo-300 font-semibold transition-colors">support@aionus.com</a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactModal;
