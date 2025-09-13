import React, { useState } from 'react';
import ProfileModal from './ProfileModal';

// Team member data
const teamData = [
  {
    id: 1,
    name: 'Dr. Anya Sharma',
    title: 'Co-Founder & Chief AI Officer',
    handle: '@anyasharmaai',
    tagline: 'Pushing Boundaries',
    avatar: 'https://i.pravatar.cc/80?u=anya',
    bgImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=1470',
    bio: 'Dr. Sharma is a pioneer in large-scale AI systems and deep learning. Her research has been published in numerous top-tier journals, and she leads our R&D efforts to create the next generation of intelligent infrastructure.',
    email: 'anya.sharma@aionus.ai',
    phone: '+1-202-555-0171',
  },
  {
    id: 2,
    name: 'Ben Carter',
    title: 'Co-Founder & CEO',
    handle: '@bencarterceo',
    tagline: 'Driving Vision',
    avatar: 'https://i.pravatar.cc/80?u=ben',
    bgImage: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?q=80&w=1470',
    bio: 'With over 15 years of experience in scaling enterprise SaaS companies, Ben sets the strategic direction for AIONUS. He is passionate about empowering developers and businesses with transformative AI technology.',
    email: 'ben.carter@aionus.ai',
    phone: '+1-202-555-0182',
  },
  {
    id: 3,
    name: 'Maria Rodriguez',
    title: 'VP of Engineering',
    handle: '@mariacodes',
    tagline: 'Building the Future',
    avatar: 'https://i.pravatar.cc/80?u=maria',
    bgImage: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1470',
    bio: 'Maria has scaled engineering teams at multiple Fortune 500 companies. She architects our robust, secure, and infinitely scalable AI infrastructure, delivering enterprise-grade reliability.',
    email: 'maria.rodriguez@aionus.ai',
    phone: '+1-202-555-0191',
  },
  {
    id: 4,
    name: 'Dr. Kenji Tanaka',
    title: 'Head of AI Ethics & Safety',
    handle: '@kenji_ethics',
    tagline: 'Ensuring Trust',
    avatar: 'https://i.pravatar.cc/80?u=kenji',
    bgImage: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1632',
    bio: 'Dr. Tanaka is a leading voice in AI ethics. He ensures our models are developed and deployed responsibly, establishing frameworks for fairness, transparency, and accountability in all AIONUS products.',
    email: 'kenji.tanaka@aionus.ai',
    phone: '+1-202-555-0143',
  },
];

const ProfileCard: React.FC<{ person: any; onContactClick: (person: any) => void }> = ({ person, onContactClick }) => (
    <div className="group relative h-full rounded-2xl overflow-hidden shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-2 hover:shadow-2xl hover:shadow-indigo-500/30 bg-gray-900">
        <div className="absolute top-0 left-0 right-0 p-5 bg-gradient-to-b from-black/70 via-black/40 to-transparent z-10">
            <h3 className="text-2xl font-bold text-white">{person.name}</h3>
            <p className="text-indigo-300 text-sm font-medium">{person.title}</p>
        </div>

        <img src={person.bgImage} alt={`${person.name} background`} className="absolute inset-0 w-full h-full object-cover transition-all duration-500 ease-in-out group-hover:scale-110 opacity-60 group-hover:opacity-80" />
        
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/20 backdrop-blur-lg border-t border-white/10 z-10">
             <div className="flex items-center justify-between">
                <div className="flex items-center gap-3 overflow-hidden">
                    <img src={person.avatar} alt={person.name} className="w-10 h-10 rounded-full border-2 border-gray-500 flex-shrink-0" />
                    <div className="truncate text-white">
                        <p className="font-semibold text-sm truncate">{person.handle}</p>
                        <p className="text-xs text-gray-400 truncate">{person.tagline}</p>
                    </div>
                </div>
                <button 
                    onClick={() => onContactClick(person)}
                    className="bg-gray-200/20 hover:bg-gray-200/40 text-white text-sm font-semibold py-2 px-4 rounded-full border border-white/20 transition-colors flex-shrink-0"
                >
                    Contact
                </button>
            </div>
        </div>
    </div>
);


const Team: React.FC = () => {
    const [selectedPerson, setSelectedPerson] = useState(null);

    const openModal = (person: any) => {
        setSelectedPerson(person);
    };

    const closeModal = () => {
        setSelectedPerson(null);
    };

    return (
        <>
            <section id="team" className="py-20 bg-gray-900 border-t border-gray-800">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-bold text-white">Meet the Innovators</h2>
                        <p className="text-lg text-gray-400 mt-4 max-w-2xl mx-auto">The brilliant minds behind the AIONUS AI platform.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8" style={{ gridAutoRows: '24rem' }}>
                        {teamData.map(person => (
                            <ProfileCard key={person.id} person={person} onContactClick={openModal} />
                        ))}
                    </div>
                </div>
            </section>
            {selectedPerson && <ProfileModal person={selectedPerson} onClose={closeModal} />}
        </>
    );
};

export default Team;