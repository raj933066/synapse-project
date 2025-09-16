import { CrisisModal } from '../CrisisModal';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function CrisisModalExample() {
  const [open, setOpen] = useState(false);

  return (
    <div className="p-4">
      <Button 
        onClick={() => setOpen(true)} 
        variant="destructive"
        data-testid="button-show-crisis"
      >
        Show Crisis Modal
      </Button>
      <CrisisModal open={open} onOpenChange={setOpen} />
    </div>
  );
}