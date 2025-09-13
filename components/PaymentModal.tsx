import React, { useState, useEffect, useRef, useCallback } from 'react';
import { gsap } from 'gsap';
import { XIcon, CreditCardIcon, SpinnerIcon, CheckCircleIcon, ShieldCheckIcon, UserIcon } from './Icons';
import { cn } from '../lib/utils';
import Tooltip from './Tooltip';

interface PaymentModalProps {
  planName: string;
  price: string;
  isYearly: boolean;
  onClose: () => void;
  onPaymentSuccess: () => void;
}

const PaymentModal: React.FC<PaymentModalProps> = ({ planName, price, isYearly, onClose, onPaymentSuccess }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const modalRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  const handleClose = useCallback(() => {
    if (isProcessing) return;
    const modal = modalRef.current;
    const backdrop = backdropRef.current;
    if (modal && backdrop) {
      gsap.to(modal, { y: 20, scale: 0.95, opacity: 0, duration: 0.2, ease: 'power2.in' });
      gsap.to(backdrop, { opacity: 0, duration: 0.2, ease: 'power2.in', onComplete: onClose });
    } else {
      onClose();
    }
  }, [onClose, isProcessing]);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      setTimeout(() => {
        onPaymentSuccess();
        handleClose();
      }, 1500);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[2000] flex items-center justify-center" role="dialog" aria-modal="true">
      <div ref={backdropRef} onClick={handleClose} className="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>
      <div ref={modalRef} className="relative bg-gray-800 border border-gray-700 w-full max-w-md rounded-lg shadow-2xl p-8 m-4 text-white">
        <div className="absolute top-4 right-4">
          <Tooltip text="Close">
            <button onClick={handleClose} className="text-gray-400 hover:text-white" aria-label="Close" disabled={isProcessing}>
              <XIcon className="w-6 h-6" />
            </button>
          </Tooltip>
        </div>

        {isSuccess ? (
          <div className="text-center py-8 flex flex-col items-center justify-center">
            <CheckCircleIcon className="w-16 h-16 text-green-400 mb-4" />
            <h2 className="text-2xl font-bold">Payment Successful!</h2>
            <p className="text-gray-400 mt-2">Welcome to the {planName} plan.</p>
          </div>
        ) : (
          <>
            <div>
              <h2 className="text-2xl font-bold text-center">Complete Your Purchase</h2>
              <p className="text-center text-gray-400 mt-2">You are subscribing to the <span className="font-semibold text-indigo-400">{planName}</span> plan.</p>
            </div>
            
            <div className="mt-6 bg-gray-900/50 border border-gray-700 rounded-lg p-4 flex justify-between items-center">
              <div>
                  <p className="font-semibold">{planName} Plan ({isYearly ? 'Yearly' : 'Monthly'})</p>
                  <p className="text-sm text-gray-400">Billed {isYearly ? 'annually' : 'monthly'}.</p>
              </div>
              <p className="text-2xl font-bold">${price}<span className="text-base font-normal text-gray-400">/mo</span></p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
               <div className="relative">
                  <UserIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="text" name="name" placeholder="Cardholder Name" required className="w-full bg-gray-700/50 border border-gray-600 rounded-md py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" />
              </div>
              <div className="relative">
                  <CreditCardIcon className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input type="text" name="card-number" placeholder="Card Number" required pattern="[\d| ]{16,22}" title="Enter a valid card number" className="w-full bg-gray-700/50 border border-gray-600 rounded-md py-2.5 pl-10 pr-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                  <input type="text" name="expiry" placeholder="MM / YY" required pattern="\d{2}\s?/\s?\d{2}" title="Enter expiry date as MM / YY" className="w-full bg-gray-700/50 border border-gray-600 rounded-md py-2.5 px-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" />
                  <input type="text" name="cvc" placeholder="CVC" required pattern="\d{3,4}" title="Enter a 3 or 4 digit CVC" className="w-full bg-gray-700/50 border border-gray-600 rounded-md py-2.5 px-4 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none" />
              </div>
               <button type="submit" className={cn(
                  "w-full flex items-center justify-center bg-indigo-600 text-white font-semibold py-3 rounded-md transition-colors",
                  isProcessing ? "bg-indigo-800 cursor-not-allowed" : "hover:bg-indigo-500"
                )} disabled={isProcessing}>
                 {isProcessing ? <SpinnerIcon className="w-5 h-5" /> : `Pay $${price}`}
              </button>
            </form>
             <div className="mt-4 flex items-center justify-center text-xs text-gray-500">
                <ShieldCheckIcon className="w-4 h-4 mr-1.5" />
                <span>Secure payment processing by Stripe.</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default PaymentModal;