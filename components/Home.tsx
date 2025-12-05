import React from 'react';
import Hero from './Hero';
import Features from './Features';
import StoryList from './StoryList';
import { ArrowRight } from 'lucide-react';

const Home: React.FC = () => {
    return (
        <main className="relative z-10 pt-32 pb-20">
            <Hero />

            <Features />
            <StoryList />

            {/* CTA Section */}
            <div className="max-w-4xl mx-auto px-6 py-24 text-center">
                <h2 className="text-4xl sm:text-5xl font-medium text-white tracking-tight mb-6">
                    Start listening for free.
                </h2>
                <p className="text-lg text-zinc-400 mb-10">
                    Join thousands of users discovering the joy of Hindi audio stories. <br className="hidden md:block" />Available on all Android devices.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="bg-white text-black hover:bg-zinc-200 px-8 py-3 rounded-full text-sm font-semibold transition-all w-full sm:w-auto">
                        Download App
                    </button>
                    <button className="text-zinc-400 hover:text-white px-8 py-3 rounded-full text-sm font-medium transition-all flex items-center gap-2">
                        Browse Web Player <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </main>
    );
};

export default Home;
