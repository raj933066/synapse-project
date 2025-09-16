import { Header } from '../Header';
import { useState } from 'react';

export default function HeaderExample() {
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [language, setLanguage] = useState('EN');

  return (
    <div className="w-full">
      <Header 
        isAnonymous={isAnonymous}
        currentLanguage={language}
        onMenuClick={() => console.log('Menu clicked')}
        onLanguageClick={() => setLanguage(lang => lang === 'EN' ? 'HI' : 'EN')}
      />
      <div className="p-4 space-y-2">
        <button 
          onClick={() => setIsAnonymous(!isAnonymous)}
          className="text-sm text-muted-foreground hover:text-foreground"
        >
          Toggle Anonymous: {isAnonymous ? 'ON' : 'OFF'}
        </button>
      </div>
    </div>
  );
}