import React from 'react';

const cardData = [
    {
        name: 'Rajesh',
        username: '@rajesh',
        avatar: 'https://i.pravatar.cc/48?u=rajesh',
        quote: "AIONUS has completely transformed my development workflow. The powerful APIs and clean documentation are incredible!"
    },
    {
        name: 'Aishwarya',
        username: '@aishwarya',
        avatar: 'https://i.pravatar.cc/48?u=aishwarya',
        quote: "The user experience is top-notch. I love how everything feels so intuitive and responsive. Truly a game changer for our SaaS."
    },
    {
        name: 'Vikram',
        username: '@vikram',
        avatar: 'https://i.pravatar.cc/48?u=vikram',
        quote: "I’m blown away by the robust automation tools. AIONUS has set a new standard for AI platforms!"
    },
    {
        name: 'Priya',
        username: '@priya',
        avatar: 'https://i.pravatar.cc/48?u=priya',
        quote: "A beautiful and powerful platform. I can’t imagine building AI features without AIONUS now. It’s so fast and reliable."
    },
    {
        name: 'Amit',
        username: '@amit',
        avatar: 'https://i.pravatar.cc/48?u=amit',
        quote: "AIONUS has taken our products to the next level. The custom model training and deployment are unbeatable!"
    },
    {
        name: 'Neha',
        username: '@neha',
        avatar: 'https://i.pravatar.cc/48?u=neha',
        quote: "Such a simple yet powerful tool. The enterprise integrations made it seamless to adopt across our company."
    },
    {
        name: 'Suresh',
        username: '@suresh',
        avatar: 'https://i.pravatar.cc/48?u=suresh',
        quote: "I’m obsessed with how modern and clean the dashboard is. AIONUS makes it so easy to manage complex AI operations."
    }
];


const TestimonialCard: React.FC<{ name: string; username: string; avatar: string; quote: string; }> = ({ name, username, avatar, quote }) => (
    <figure className="flex-shrink-0 w-80 md:w-96 m-4 bg-gray-800/40 backdrop-blur-lg border border-gray-700 rounded-2xl p-6 shadow-lg hover:border-indigo-500/80 transition-all duration-300 transform hover:-translate-y-1">
        <div className="flex items-center gap-4">
            <img
                className="rounded-full border-2 border-gray-600 w-12 h-12"
                alt={name}
                src={avatar}
            />
            <div className="flex flex-col text-left">
                <figcaption className="text-md font-bold text-white">{name}</figcaption>
                <p className="text-sm font-medium text-gray-400">{username}</p>
            </div>
        </div>
        <blockquote className="mt-4 text-gray-300 text-left line-clamp-3 whitespace-normal italic">
            “{quote}”
        </blockquote>
    </figure>
);

const Testimonials: React.FC = () => {
    const duplicatedData = [...cardData, ...cardData, ...cardData]; // Duplicate for smooth looping

    return (
        <section id="testimonials" className="py-20 bg-gray-900 border-t border-gray-800 overflow-hidden relative">
             <div className="absolute inset-0 z-0 opacity-20">
                <div className="absolute -top-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-1000"></div>
                <div className="absolute -bottom-1/4 left-1/4 w-96 h-96 bg-indigo-600 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000"></div>
            </div>
            <div className="container mx-auto px-6 text-center mb-12 relative z-10">
                 <h2 className="text-3xl md:text-4xl font-bold text-white">Loved by Builders Worldwide</h2>
                 <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">Hear what our customers have to say about their experience with AIONUS.</p>
            </div>
            <div className="relative w-full max-w-screen-2xl mx-auto overflow-hidden group">
                 <div className="flex group-hover:[animation-play-state:paused] animate-marquee will-change-transform">
                    {duplicatedData.map((card, index) => (
                        <TestimonialCard key={index} {...card} />
                    ))}
                </div>
                <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
                    <div className="absolute left-0 top-0 w-1/5 h-full bg-gradient-to-r from-gray-900 to-transparent"></div>
                    <div className="absolute right-0 top-0 w-1/5 h-full bg-gradient-to-l from-gray-900 to-transparent"></div>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;