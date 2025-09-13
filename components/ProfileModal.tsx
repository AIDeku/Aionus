import React, { useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { XIcon, EnvelopeIcon, PhoneIcon } from './Icons';
import Tooltip from './Tooltip';

interface ProfileModalProps {
  person: {
    name: string;
    title: string;
    avatar: string;
    bio: string;
    email: string;
    phone: string;
  };
  onClose: () => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ person, onClose }) => {
    const modalRef = useRef<HTMLDivElement>(null);
    const backdropRef = useRef<HTMLDivElement>(null);

    const handleClose = useCallback(() => {
        const modal = modalRef.current;
        const backdrop = backdropRef.current;
        if (modal && backdrop) {
            gsap.to(modal, { y: 20, scale: 0.95, opacity: 0, duration: 0.2, ease: 'power2.in' });
            gsap.to(backdrop, { opacity: 0, duration: 0.2, ease: 'power2.in', onComplete: onClose });
        } else {
            onClose();
        }
    }, [onClose]);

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

    return (
        <div className="fixed inset-0 z-[2000] flex items-center justify-center" role="dialog" aria-modal="true">
            <div ref={backdropRef} onClick={handleClose} className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
            <div ref={modalRef} className="relative bg-gray-800 border border-gray-700 w-full max-w-lg rounded-lg shadow-2xl p-8 m-4 text-white">
                <div className="absolute top-4 right-4">
                    <Tooltip text="Close">
                        <button onClick={handleClose} className="text-gray-400 hover:text-white" aria-label="Close">
                            <XIcon className="w-6 h-6" />
                        </button>
                    </Tooltip>
                </div>

                <div className="flex flex-col items-center text-center">
                    <img src={person.avatar} alt={person.name} className="w-24 h-24 rounded-full border-4 border-indigo-500/50 mb-4" />
                    <h2 className="text-2xl font-bold">{person.name}</h2>
                    <p className="text-indigo-300 font-medium">{person.title}</p>
                    <p className="mt-6 text-gray-300 max-w-md">{person.bio}</p>
                </div>

                <div className="mt-8 border-t border-gray-700 pt-6 space-y-4">
                    <div className="flex items-center text-gray-300">
                        <EnvelopeIcon className="w-5 h-5 text-indigo-400 mr-3 flex-shrink-0" />
                        <a href={`mailto:${person.email}`} className="hover:text-indigo-300 break-all">{person.email}</a>
                    </div>
                    <div className="flex items-center text-gray-300">
                        <PhoneIcon className="w-5 h-5 text-indigo-400 mr-3 flex-shrink-0" />
                        <span>{person.phone}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfileModal;
