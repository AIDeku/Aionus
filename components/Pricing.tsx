import React, { useState } from 'react';
import { CheckIcon } from './Icons';
import Tooltip from './Tooltip';


interface Tier {
    name: string;
    price: { monthly: string; yearly: string };
    description: string;
    features: string[];
    isPopular?: boolean;
    cta: string;
    href: string;
}

interface PricingTierProps extends Omit<Tier, 'href'> {
  isYearly: boolean;
  cta: string;
  href: string;
}

const PricingTier: React.FC<PricingTierProps> = ({ name, price, description, features, isPopular, isYearly, cta, href }) => {
  const popularClasses = isPopular
    ? 'border-indigo-500 border-2 relative'
    : 'border-gray-700 border';

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (href === '#contact') {
      e.preventDefault();
      window.dispatchEvent(new CustomEvent('open-contact-modal'));
    }
    // Allow default browser action for other links (e.g., mailto:)
  };

  return (
    <div className={`bg-gray-800/50 p-8 rounded-lg ${popularClasses} flex flex-col`}>
      {isPopular && (
        <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Most Popular</div>
      )}
      <h3 className="text-2xl font-bold text-white">{name}</h3>
      <p className="text-gray-400 mt-2">{description}</p>
      <div className="mt-6">
        <span className="text-4xl font-extrabold text-white">${isYearly ? price.yearly : price.monthly}</span>
        <span className="text-gray-400 ml-2">/ month</span>
      </div>
      <ul className="space-y-4 mt-8 flex-grow">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <Tooltip text="Feature included">
              <CheckIcon className="h-6 w-6 text-indigo-400 flex-shrink-0" />
            </Tooltip>
            <span className="ml-3 text-gray-300">{feature}</span>
          </li>
        ))}
      </ul>
      <a href={href} data-magnetic="true" onClick={handleClick} className={`block w-full text-center mt-8 py-3 px-6 rounded-lg font-semibold transition-colors duration-300 ${isPopular ? 'bg-indigo-600 hover:bg-indigo-500 text-white' : 'bg-gray-700 hover:bg-gray-600 text-white'}`}>
        {cta}
      </a>
    </div>
  );
};

const Pricing: React.FC = () => {
  const [isYearly, setIsYearly] = useState(false);

  const tiers: Tier[] = [
    {
      name: 'Free',
      price: { monthly: '0', yearly: '0' },
      description: 'For individuals and hobby projects.',
      features: ['10,000 API calls/month', '1 Project', 'Community support'],
      cta: 'Get Started',
      href: '#contact',
    },
    {
      name: 'Growth',
      price: { monthly: '49', yearly: '40' },
      description: 'For startups and growing businesses.',
      features: ['1,000,000 API calls/month', '10 Projects', 'Email support', 'Custom model access'],
      isPopular: true,
      cta: 'Choose Plan',
      href: '#contact',
    },
    {
      name: 'Enterprise',
      price: { monthly: 'Custom', yearly: 'Custom' },
      description: 'For large organizations with custom needs.',
      features: ['Unlimited API calls', 'Unlimited Projects', 'Dedicated support', 'On-premise deployment'],
      cta: 'Contact Sales',
      href: 'mailto:sales@aionus.com',
    },
  ];
  
  return (
    <>
      <section id="pricing" className="py-20 bg-gray-900 border-t border-gray-800">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white">Flexible Pricing for Teams of Any Size</h2>
            <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">Choose a plan that scales with your needs. No hidden fees.</p>
          </div>
          <div className="flex justify-center items-center space-x-4 mb-10">
            <span className={`font-medium ${!isYearly ? 'text-white' : 'text-gray-400'}`}>Monthly</span>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" checked={isYearly} onChange={() => setIsYearly(!isYearly)} className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-700 rounded-full peer peer-focus:ring-4 peer-focus:ring-indigo-800 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
            <span className={`font-medium ${isYearly ? 'text-white' : 'text-gray-400'}`}>Yearly</span>
            <span className="bg-green-500/20 text-green-300 text-xs font-semibold ml-2 px-2.5 py-0.5 rounded-full">Save 20%</span>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {tiers.map((tier) => (
              <PricingTier key={tier.name} {...tier} isYearly={isYearly} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Pricing;