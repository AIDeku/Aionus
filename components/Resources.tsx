

import React from 'react';

interface ResourceCardProps {
  title: string;
  description: string;
  linkText: string;
}

const ResourceCard: React.FC<ResourceCardProps> = ({ title, description, linkText }) => (
  <div className="group bg-gray-800/50 p-6 rounded-lg border border-gray-700 hover:border-indigo-500 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl hover:shadow-indigo-500/20">
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-gray-400 mb-4">{description}</p>
    <a href="#" className="font-semibold text-indigo-400 group-hover:text-indigo-300 transition-colors duration-300">
      {linkText} <span className="inline-block transition-transform duration-300 ease-in-out group-hover:translate-x-1">&rarr;</span>
    </a>
  </div>
);

const Resources: React.FC = () => {
  return (
    <section id="resources" className="py-20 bg-gray-900 border-t border-gray-800">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-white">Learn and Grow with AIONUS</h2>
          <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">Dive into our resources to get started quickly and stay updated on the latest in AI.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <ResourceCard 
            title="Developer Docs"
            description="Explore our comprehensive documentation with guides, tutorials, and code snippets."
            linkText="Read the docs"
          />
          <ResourceCard 
            title="Knowledge Base"
            description="Find answers to common questions and best practices for building with AIONUS."
            linkText="Visit knowledge base"
          />
          <ResourceCard 
            title="AI Insights Blog"
            description="Stay ahead of the curve with our articles on AI trends, product updates, and case studies."
            linkText="Explore the blog"
          />
        </div>
      </div>
    </section>
  );
};

export default Resources;