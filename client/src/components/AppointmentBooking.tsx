import { useState } from "react";
import { Calendar, Clock, User, Video, MapPin, Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";

interface Counselor {
  id: string;
  name: string;
  title: string;
  specialties: string[];
  rating: number;
  avatar?: string;
  nextAvailable: string;
}

interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
}

interface AppointmentBookingProps {
  onBookingComplete?: (bookingDetails: any) => void;
}

export function AppointmentBooking({ onBookingComplete }: AppointmentBookingProps) {
  const [step, setStep] = useState<'type' | 'counselor' | 'datetime' | 'details' | 'confirmation'>('type');
  const [bookingType, setBookingType] = useState<'anonymous' | 'identified' | ''>('');
  const [selectedCounselor, setSelectedCounselor] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [mode, setMode] = useState<'online' | 'campus' | ''>('');
  const [notes, setNotes] = useState('');

  const counselors: Counselor[] = [
    {
      id: '1',
      name: 'Dr. Sarah Johnson',
      title: 'Licensed Clinical Psychologist',
      specialties: ['Anxiety', 'Depression', 'Student Life'],
      rating: 4.9,
      nextAvailable: 'Tomorrow at 2:00 PM'
    },
    {
      id: '2',
      name: 'Dr. Michael Chen',
      title: 'Licensed Counselor',
      specialties: ['Stress Management', 'Academic Pressure', 'Relationships'],
      rating: 4.8,
      nextAvailable: 'Today at 4:30 PM'
    },
    {
      id: '3',
      name: 'Dr. Priya Sharma',
      title: 'Clinical Psychologist',
      specialties: ['Cultural Issues', 'Identity', 'Family Dynamics'],
      rating: 4.9,
      nextAvailable: 'Wednesday at 10:00 AM'
    }
  ];

  const availableDates = [
    '2024-03-15', '2024-03-16', '2024-03-17', '2024-03-18', '2024-03-19'
  ];

  const timeSlots: TimeSlot[] = [
    { id: '1', time: '9:00 AM', available: true },
    { id: '2', time: '10:00 AM', available: false },
    { id: '3', time: '11:00 AM', available: true },
    { id: '4', time: '2:00 PM', available: true },
    { id: '5', time: '3:00 PM', available: true },
    { id: '6', time: '4:00 PM', available: false },
    { id: '7', time: '5:00 PM', available: true }
  ];

  const handleNext = () => {
    const steps: Array<typeof step> = ['type', 'counselor', 'datetime', 'details', 'confirmation'];
    const currentIndex = steps.indexOf(step);
    if (currentIndex < steps.length - 1) {
      setStep(steps[currentIndex + 1]);
    }
  };

  const handleBack = () => {
    const steps: Array<typeof step> = ['type', 'counselor', 'datetime', 'details', 'confirmation'];
    const currentIndex = steps.indexOf(step);
    if (currentIndex > 0) {
      setStep(steps[currentIndex - 1]);
    }
  };

  const completeBooking = () => {
    const bookingDetails = {
      type: bookingType,
      counselorId: selectedCounselor,
      date: selectedDate,
      time: selectedTime,
      mode,
      notes,
      bookingId: `BK${Date.now()}`
    };
    onBookingComplete?.(bookingDetails);
    console.log('Booking completed:', bookingDetails);
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-between mb-6">
      {['Type', 'Counselor', 'Date & Time', 'Details', 'Confirmation'].map((label, index) => {
        const steps = ['type', 'counselor', 'datetime', 'details', 'confirmation'];
        const currentIndex = steps.indexOf(step);
        const isActive = index === currentIndex;
        const isCompleted = index < currentIndex;
        
        return (
          <div key={label} className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              isCompleted ? 'bg-primary text-primary-foreground' :
              isActive ? 'bg-primary/20 text-primary border-2 border-primary' :
              'bg-muted text-muted-foreground'
            }`}>
              {isCompleted ? <Check className="h-4 w-4" /> : index + 1}
            </div>
            {index < 4 && (
              <div className={`w-12 h-0.5 mx-2 ${
                index < currentIndex ? 'bg-primary' : 'bg-muted'
              }`} />
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Calendar className="h-5 w-5" />
          Book Counseling Session
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {renderStepIndicator()}

        {step === 'type' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">How would you like to book?</h3>
            <RadioGroup value={bookingType} onValueChange={(value: 'anonymous' | 'identified') => setBookingType(value)}>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 p-4 border rounded-lg hover-elevate">
                  <RadioGroupItem value="anonymous" id="anonymous" data-testid="radio-anonymous" />
                  <Label htmlFor="anonymous" className="flex-1 cursor-pointer">
                    <div className="font-medium">Anonymous Booking</div>
                    <div className="text-sm text-muted-foreground">Complete privacy - no personal information required</div>
                  </Label>
                </div>
                <div className="flex items-center space-x-3 p-4 border rounded-lg hover-elevate">
                  <RadioGroupItem value="identified" id="identified" data-testid="radio-identified" />
                  <Label htmlFor="identified" className="flex-1 cursor-pointer">
                    <div className="font-medium">Identified Booking</div>
                    <div className="text-sm text-muted-foreground">Better continuity of care and follow-up support</div>
                  </Label>
                </div>
              </div>
            </RadioGroup>
          </div>
        )}

        {step === 'counselor' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Choose Your Counselor</h3>
            <div className="space-y-3">
              {counselors.map((counselor) => (
                <Card 
                  key={counselor.id} 
                  className={`cursor-pointer hover-elevate ${selectedCounselor === counselor.id ? 'ring-2 ring-primary' : ''}`}
                  onClick={() => setSelectedCounselor(counselor.id)}
                  data-testid={`counselor-${counselor.id}`}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <User className="h-6 w-6 text-primary" />
                      </div>
                      <div className="flex-1 space-y-2">
                        <div>
                          <h4 className="font-semibold">{counselor.name}</h4>
                          <p className="text-sm text-muted-foreground">{counselor.title}</p>
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {counselor.specialties.map((specialty, index) => (
                            <Badge key={index} variant="secondary" className="text-xs">
                              {specialty}
                            </Badge>
                          ))}
                        </div>
                        <div className="flex items-center justify-between">
                          <p className="text-sm text-muted-foreground">Next available: {counselor.nextAvailable}</p>
                          <Badge variant="outline" className="text-xs">
                            ⭐ {counselor.rating}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {step === 'datetime' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold mb-3">Select Date</h3>
              <div className="grid grid-cols-5 gap-2">
                {availableDates.map((date) => (
                  <Button
                    key={date}
                    variant={selectedDate === date ? "default" : "outline"}
                    className="p-2 h-auto flex flex-col"
                    onClick={() => setSelectedDate(date)}
                    data-testid={`date-${date}`}
                  >
                    <div className="text-xs">
                      {new Date(date).toLocaleDateString('en', { weekday: 'short' })}
                    </div>
                    <div className="font-medium">
                      {new Date(date).getDate()}
                    </div>
                  </Button>
                ))}
              </div>
            </div>

            {selectedDate && (
              <div>
                <h3 className="text-lg font-semibold mb-3">Select Time</h3>
                <div className="grid grid-cols-3 gap-2">
                  {timeSlots.map((slot) => (
                    <Button
                      key={slot.id}
                      variant={selectedTime === slot.time ? "default" : "outline"}
                      disabled={!slot.available}
                      onClick={() => setSelectedTime(slot.time)}
                      data-testid={`time-${slot.id}`}
                      className="hover-elevate"
                    >
                      <Clock className="h-3 w-3 mr-1" />
                      {slot.time}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {step === 'details' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Session Details</h3>
            
            <div>
              <Label className="text-sm font-medium mb-3 block">Session Mode</Label>
              <RadioGroup value={mode} onValueChange={(value: 'online' | 'campus') => setMode(value)}>
                <div className="space-y-2">
                  <div className="flex items-center space-x-3 p-3 border rounded-lg hover-elevate">
                    <RadioGroupItem value="online" id="online" data-testid="radio-online" />
                    <Label htmlFor="online" className="flex items-center gap-2 cursor-pointer flex-1">
                      <Video className="h-4 w-4" />
                      <div>
                        <div className="font-medium">Online Session</div>
                        <div className="text-xs text-muted-foreground">Secure video call</div>
                      </div>
                    </Label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 border rounded-lg hover-elevate">
                    <RadioGroupItem value="campus" id="campus" data-testid="radio-campus" />
                    <Label htmlFor="campus" className="flex items-center gap-2 cursor-pointer flex-1">
                      <MapPin className="h-4 w-4" />
                      <div>
                        <div className="font-medium">On-Campus</div>
                        <div className="text-xs text-muted-foreground">In-person meeting</div>
                      </div>
                    </Label>
                  </div>
                </div>
              </RadioGroup>
            </div>

            <div>
              <Label className="text-sm font-medium mb-2 block">
                Additional Notes (Optional)
              </Label>
              <Textarea
                placeholder="Share any specific concerns or topics you'd like to discuss..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                data-testid="textarea-notes"
                className="resize-none"
                rows={3}
              />
            </div>
          </div>
        )}

        {step === 'confirmation' && (
          <div className="space-y-6">
            <div className="text-center">
              <Check className="h-12 w-12 text-green-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-green-700 dark:text-green-400">
                Booking Confirmed!
              </h3>
              <p className="text-muted-foreground mt-2">
                Your counseling session has been scheduled successfully.
              </p>
            </div>

            <Card className="bg-muted/50">
              <CardContent className="p-4 space-y-3">
                <h4 className="font-semibold">Session Details:</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Booking Type:</span>
                    <Badge variant="outline">{bookingType}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Counselor:</span>
                    <span>{counselors.find(c => c.id === selectedCounselor)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Date & Time:</span>
                    <span>{selectedDate} at {selectedTime}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Mode:</span>
                    <span className="flex items-center gap-1">
                      {mode === 'online' ? <Video className="h-3 w-3" /> : <MapPin className="h-3 w-3" />}
                      {mode}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
              <div className="flex items-start gap-2">
                <Clock className="h-4 w-4 text-blue-600 dark:text-blue-400 mt-0.5" />
                <div className="text-sm">
                  <p className="font-medium text-blue-800 dark:text-blue-200">What happens next?</p>
                  <ul className="mt-1 space-y-1 text-blue-700 dark:text-blue-300 text-xs">
                    <li>• You'll receive a confirmation email (if not anonymous)</li>
                    <li>• Your counselor will send session details 24hrs before</li>
                    <li>• Crisis support is available 24/7 if needed</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}

        <Separator />

        <div className="flex justify-between">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={step === 'type'}
            data-testid="button-back"
          >
            Back
          </Button>
          
          {step !== 'confirmation' ? (
            <Button
              onClick={step === 'details' ? completeBooking : handleNext}
              disabled={
                (step === 'type' && !bookingType) ||
                (step === 'counselor' && !selectedCounselor) ||
                (step === 'datetime' && (!selectedDate || !selectedTime)) ||
                (step === 'details' && !mode)
              }
              data-testid="button-next"
            >
              {step === 'details' ? 'Confirm Booking' : 'Next'}
            </Button>
          ) : (
            <Button
              onClick={() => setStep('type')}
              data-testid="button-book-another"
            >
              Book Another Session
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );
}