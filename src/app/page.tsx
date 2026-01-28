"use client";

import { useState, useMemo } from "react";
import { tutors } from "@/lib/data";
import type { Tutor } from "@/lib/data";
import TutorCard from "@/components/tutor-card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Search } from "lucide-react";

const allSubjects = Array.from(new Set(tutors.map((t) => t.subject)));
const availabilityOptions = ["Weekdays", "Weekends"];

export default function Home() {
  const [searchTerm, setSearchTerm] = useState("");
  const [subject, setSubject] = useState("all");
  const [priceRange, setPriceRange] = useState([100]);
  const [availability, setAvailability] = useState<string[]>([]);

  const filteredTutors = useMemo(() => {
    return tutors.filter((tutor) => {
      const matchesSearch = tutor.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());
      const matchesSubject = subject === "all" || tutor.subject === subject;
      const matchesPrice = tutor.price <= priceRange[0];
      const matchesAvailability =
        availability.length === 0 ||
        availability.some((avail) => tutor.availability.includes(avail));

      return (
        matchesSearch && matchesSubject && matchesPrice && matchesAvailability
      );
    });
  }, [searchTerm, subject, priceRange, availability]);

  const handleAvailabilityChange = (option: string) => {
    setAvailability((prev) =>
      prev.includes(option)
        ? prev.filter((item) => item !== option)
        : [...prev, option]
    );
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <section className="text-center py-12 md:py-20">
        <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight text-primary">
          Find Your Perfect Tutor
        </h1>
        <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
          Connect with expert educators in any subject, ready to help you
          achieve your learning goals.
        </p>
      </section>

      <div className="sticky top-[65px] bg-background/95 backdrop-blur-sm z-10 py-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end p-6 bg-card rounded-lg shadow-sm border">
          <div className="space-y-2">
            <Label htmlFor="search">Tutor Name</Label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                id="search"
                placeholder="Search by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="subject">Subject</Label>
            <Select value={subject} onValueChange={setSubject}>
              <SelectTrigger id="subject" className="w-full">
                <SelectValue placeholder="Select a subject" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                {allSubjects.map((s) => (
                  <SelectItem key={s} value={s}>
                    {s}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="price">Max Price: ${priceRange[0]}/hr</Label>
            <Slider
              id="price"
              min={20}
              max={100}
              step={5}
              value={priceRange}
              onValueChange={setPriceRange}
            />
          </div>
          <div className="space-y-2">
            <Label>Availability</Label>
            <div className="flex items-center space-x-4">
              {availabilityOptions.map((option) => (
                <div key={option} className="flex items-center space-x-2">
                  <Checkbox
                    id={option}
                    checked={availability.includes(option)}
                    onCheckedChange={() => handleAvailabilityChange(option)}
                  />
                  <Label htmlFor={option} className="font-normal">
                    {option}
                  </Label>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {filteredTutors.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredTutors.map((tutor) => (
            <TutorCard key={tutor.id} tutor={tutor} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20">
          <h3 className="font-headline text-2xl font-semibold">No Tutors Found</h3>
          <p className="text-muted-foreground mt-2">
            Try adjusting your filters to find more tutors.
          </p>
        </div>
      )}
    </div>
  );
}
