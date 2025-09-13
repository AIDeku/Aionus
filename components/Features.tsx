
import React from 'react';
import { CheckIcon } from './Icons';
import ShinyText from './ShinyText';
import Tooltip from './Tooltip';

const FeatureItem: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <li className="flex items-start">
    <div className="flex-shrink-0">
      <Tooltip text="Feature Included">
        <CheckIcon className="h-6 w-6 text-indigo-400" />
      </Tooltip>
    </div>
    <p className="ml-3 text-gray-300">{children}</p>
  </li>
);

const Features: React.FC = () => {
  return (
    <section id="features" className="py-20 bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <span className="text-indigo-400 font-semibold tracking-wider uppercase">Powerful Dashboard</span>
            <h2 className="mt-2 mb-6">
              <ShinyText 
                text="Manage Your AI Operations with Ease"
                className="text-3xl md:text-4xl font-bold"
              />
            </h2>
            <p className="text-lg text-gray-400 mb-8">
              Our intuitive dashboard provides a centralized hub to monitor usage, manage services, and control your billing, giving you full visibility and control.
            </p>
            <ul className="space-y-4 text-lg">
              <FeatureItem>Real-time usage analytics and cost tracking.</FeatureItem>
              <FeatureItem>Secure API key management and service configuration.</FeatureItem>
              <FeatureItem>Detailed billing history and easy subscription management.</FeatureItem>
              <FeatureItem>Multiple authentication methods including OAuth and Magic Link.</FeatureItem>
            </ul>
          </div>
          <div className="order-1 lg:order-2">
            <img 
              src="https://picsum.photos/id/42/1200/900" 
              alt="AIONUS Dashboard" 
              className="rounded-lg shadow-2xl shadow-indigo-900/30 object-cover w-full h-full" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;