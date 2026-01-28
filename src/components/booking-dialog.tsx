"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { PartyPopper } from "lucide-react";
import type { Tutor } from "@/lib/data";

interface BookingDialogProps {
  tutor: Tutor;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const timeSlots = [
  "09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"
];

export default function BookingDialog({ tutor, open, onOpenChange }: BookingDialogProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState<string | undefined>();
  const { toast } = useToast();

  const handleBooking = () => {
    if (!date || !time) {
      toast({
        variant: "destructive",
        title: "Incomplete Information",
        description: "Please select both a date and a time for your session.",
      });
      return;
    }

    onOpenChange(false);
    toast({
      title: "Session Booked!",
      description: `Your session with ${tutor.name} on ${date.toLocaleDateString()} at ${time} is confirmed.`,
      action: <PartyPopper className="text-accent-yellow" />,
    });
    setDate(new Date());
    setTime(undefined);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] md:max-w-2xl grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <DialogHeader>
            <DialogTitle className="font-headline text-2xl">Book a session with {tutor.name}</DialogTitle>
            <DialogDescription>Select a date and time that works for you.</DialogDescription>
          </DialogHeader>
          <div className="py-4">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="rounded-md border p-0"
              disabled={(day) => day < new Date(new Date().setDate(new Date().getDate() - 1))}
            />
          </div>
        </div>
        <div className="flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-medium mb-4">Available Times</h3>
            <Select onValueChange={setTime} value={time}>
              <SelectTrigger>
                <SelectValue placeholder="Select a time slot" />
              </SelectTrigger>
              <SelectContent>
                {timeSlots.map(slot => (
                  <SelectItem key={slot} value={slot}>{slot}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="mt-8 p-4 bg-secondary rounded-lg">
                <h4 className="font-semibold text-secondary-foreground">Session Summary</h4>
                <div className="mt-2 text-sm text-muted-foreground">
                    <p><strong>Tutor:</strong> {tutor.name}</p>
                    <p><strong>Subject:</strong> {tutor.subject}</p>
                    <p><strong>Date:</strong> {date ? date.toLocaleDateString() : 'Not selected'}</p>
                    <p><strong>Time:</strong> {time || 'Not selected'}</p>
                    <p className="mt-2 text-lg font-bold text-primary"><strong>Total:</strong> ${tutor.price}/hr</p>
                </div>
            </div>
          </div>
          <DialogFooter>
            <Button 
                variant="outline" 
                onClick={() => onOpenChange(false)}
            >
                Cancel
            </Button>
            <Button 
                onClick={handleBooking} 
                className="bg-accent-yellow text-accent-yellow-foreground hover:bg-accent-yellow/90"
            >
                Confirm & Book
            </Button>
          </DialogFooter>
        </div>
      </DialogContent>
    </Dialog>
  );
}
