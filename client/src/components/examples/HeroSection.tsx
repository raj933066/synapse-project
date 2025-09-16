import { HeroSection } from '../HeroSection';

export default function HeroSectionExample() {
  return (
    <div className="w-full">
      <HeroSection
        onStartChat={() => console.log('Start chat clicked')}
        onBookAppointment={() => console.log('Book appointment clicked')}
        onJoinCommunity={() => console.log('Join community clicked')}
        onTakeScreening={() => console.log('Take screening clicked')}
      />
    </div>
  );
}