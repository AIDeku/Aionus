import React from 'react';
import { ApiIcon, AutomationIcon, CustomModelIcon, IntegrationIcon } from './Icons';
import Tooltip from './Tooltip';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  tooltipText: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description, tooltipText }) => (
  <div className="group bg-gray-800/50 p-6 rounded-lg border border-gray-700 hover:border-indigo-500 hover:bg-gray-800 transition-all duration-300 transform hover:-translate-y-1">
    <Tooltip text={tooltipText}>
      <div className="flex items-center justify-center h-12 w-12 rounded-md bg-indigo-600 text-white mb-4">
        {icon}
      </div>
    </Tooltip>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-400">{description}</p>
  </div>
);

const Services: React.FC = () => {
  const servicesData = [
    {
      icon: <ApiIcon className="h-6 w-6" />,
      title: 'AI APIs & SDKs',
      description: 'Access state-of-the-art models for text, vision, and analytics through our unified and developer-friendly API.',
      tooltipText: 'Integrate our AI APIs',
    },
    {
      icon: <AutomationIcon className="h-6 w-6" />,
      title: 'Automation Tools',
      description: 'Orchestrate complex workflows, connect disparate systems, and automate repetitive tasks with our powerful visual builder.',
      tooltipText: 'Automate your workflows',
    },
    {
      icon: <CustomModelIcon className="h-6 w-6" />,
      title: 'Custom AI Models',
      description: 'Train, deploy, and manage bespoke AI models securely in your own environment, tailored to your unique data and use case.',
      tooltipText: 'Build custom models',
    },
    {
      icon: <IntegrationIcon className="h-6 w-6" />,
      title: 'Enterprise Integrations',
      description: 'Seamlessly connect AIONUS with your existing stack, including CRMs, ERPs, and HRMS, to unlock value across your organization.',
      tooltipText: 'Connect your existing tools',
    },
  ];

  return (
    <section id="services" className="py-20 bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">The Complete AI Platform for Builders</h2>
          <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">Everything you need to build and scale production-grade AI applications.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {servicesData.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;