import { ChatInterface } from '../ChatInterface';
import { useState } from 'react';

export default function ChatInterfaceExample() {
  const [showCrisis, setShowCrisis] = useState(false);

  return (
    <div className="p-4 space-y-4">
      <ChatInterface
        onCrisisDetected={() => {
          console.log('Crisis detected - would show crisis modal');
          setShowCrisis(true);
        }}
        onBookCounseling={() => console.log('Book counseling clicked')}
      />
      {showCrisis && (
        <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 text-sm">
          Crisis intervention would be triggered here
        </div>
      )}
    </div>
  );
}