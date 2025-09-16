import { MentalHealthScreening } from '../MentalHealthScreening';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function MentalHealthScreeningExample() {
  const [screeningType, setScreeningType] = useState<'PHQ-9' | 'GAD-7'>('PHQ-9');
  const [key, setKey] = useState(0);

  const resetScreening = () => {
    setKey(prev => prev + 1);
  };

  return (
    <div className="p-4 space-y-4">
      <div className="flex gap-2 justify-center">
        <Button 
          variant={screeningType === 'PHQ-9' ? 'default' : 'outline'}
          size="sm"
          onClick={() => {
            setScreeningType('PHQ-9');
            resetScreening();
          }}
        >
          PHQ-9 (Depression)
        </Button>
        <Button 
          variant={screeningType === 'GAD-7' ? 'default' : 'outline'}
          size="sm"
          onClick={() => {
            setScreeningType('GAD-7');
            resetScreening();
          }}
        >
          GAD-7 (Anxiety)
        </Button>
      </div>
      
      <MentalHealthScreening
        key={key}
        type={screeningType}
        onComplete={(score, riskLevel) => console.log(`Screening complete: ${score} (${riskLevel})`)}
      />
    </div>
  );
}