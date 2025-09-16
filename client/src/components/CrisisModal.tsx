import { AlertTriangle, Phone, MessageCircle, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface CrisisModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CrisisModal({ open, onOpenChange }: CrisisModalProps) {
  const emergencyContacts = [
    { name: "National Suicide Prevention Lifeline", number: "988", type: "call" },
    { name: "Crisis Text Line", number: "741741", type: "text", prefix: "Text HOME to" },
    { name: "Campus Crisis Line", number: "1-800-273-8255", type: "call" },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <div className="flex items-center gap-2 text-destructive">
            <AlertTriangle className="h-5 w-5" />
            <DialogTitle className="text-destructive">Crisis Support Available</DialogTitle>
          </div>
          <DialogDescription>
            You're not alone. Professional help is available 24/7. Please reach out immediately.
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4">
          <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4">
            <p className="text-sm font-medium text-destructive mb-2">
              If you are in immediate danger, please call 911
            </p>
          </div>

          <div className="space-y-3">
            {emergencyContacts.map((contact, index) => (
              <Card key={index} className="hover-elevate">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{contact.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {contact.prefix ? `${contact.prefix} ` : 'Call '}{contact.number}
                      </p>
                    </div>
                    <Button
                      size="sm"
                      data-testid={`button-contact-${index}`}
                      className="gap-1"
                      onClick={() => {
                        if (contact.type === 'call') {
                          window.location.href = `tel:${contact.number}`;
                        } else {
                          window.location.href = `sms:${contact.number}?body=HOME`;
                        }
                      }}
                    >
                      {contact.type === 'call' ? <Phone className="h-3 w-3" /> : <MessageCircle className="h-3 w-3" />}
                      {contact.type === 'call' ? 'Call' : 'Text'}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="pt-4 border-t">
            <Button
              variant="outline"
              className="w-full"
              onClick={() => onOpenChange(false)}
              data-testid="button-close-crisis"
            >
              I'm Safe - Close This Window
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}