
import React from 'react';
import { HeroContent } from './components/HeroContent';
import { ExtensionPreview } from './components/ExtensionPreview';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8 lg:p-12 overflow-x-hidden">
      <main className="max-w-6xl w-full flex flex-col lg:flex-row items-center justify-between gap-16 lg:gap-8">
        {/* Left Column: Hero Content */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
          <HeroContent />
        </div>

        {/* Right Column: Interactive Card Preview */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-end">
          <ExtensionPreview />
        </div>
      </main>
    </div>
  );
};

export default App;
