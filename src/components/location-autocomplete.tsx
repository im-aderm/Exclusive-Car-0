
"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Loader } from 'lucide-react';
import { MapPin } from 'lucide-react';
import { Input } from './ui/input';
import { cn } from '@/lib/utils';
import { useOnClickOutside } from '@/hooks/use-on-click-outside';

interface LocationAutocompleteProps {
  onLocationSelect: (location: any) => void;
  placeholder?: string;
}

let autocomplete: google.maps.places.Autocomplete | null = null;
let scriptLoaded = false;

const loadScript = (url: string, callback: () => void) => {
  if (scriptLoaded) {
    callback();
    return;
  }
  const script = document.createElement('script');
  script.type = 'text/javascript';
  script.src = url;
  script.onload = () => {
    scriptLoaded = true;
    callback();
  };
  document.head.appendChild(script);
};

export function LocationAutocomplete({ onLocationSelect, placeholder }: LocationAutocompleteProps) {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<google.maps.places.AutocompletePrediction[]>([]);
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  
  useOnClickOutside(ref, () => setShowSuggestions(false));

  const autocompleteService = useRef<google.maps.places.AutocompleteService | null>(null);
  const geocoder = useRef<google.maps.Geocoder | null>(null);

  useEffect(() => {
    const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
    if (!apiKey) {
      console.error("Google Maps API key is missing.");
      return;
    }
    const url = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
    loadScript(url, () => {
      autocompleteService.current = new window.google.maps.places.AutocompleteService();
      geocoder.current = new window.google.maps.Geocoder();
    });
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length > 2 && autocompleteService.current) {
      setLoading(true);
      setShowSuggestions(true);
      autocompleteService.current.getPlacePredictions({ input: value }, (predictions, status) => {
        setLoading(false);
        if (status === window.google.maps.places.PlacesServiceStatus.OK && predictions) {
          setSuggestions(predictions);
        } else {
          setSuggestions([]);
        }
      });
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSelectSuggestion = (suggestion: google.maps.places.AutocompletePrediction) => {
    setQuery(suggestion.description);
    setSuggestions([]);
    setShowSuggestions(false);

    if (geocoder.current) {
      geocoder.current.geocode({ placeId: suggestion.place_id }, (results, status) => {
        if (status === 'OK' && results && results[0]) {
          const location = results[0].geometry.location;
          onLocationSelect({
            address: suggestion.description,
            lat: location.lat(),
            lng: location.lng(),
            placeId: suggestion.place_id,
          });
        }
      });
    }
  };

  return (
    <div className="relative" ref={ref}>
      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />
      <Input
        type="text"
        value={query}
        onChange={handleInputChange}
        onFocus={() => query.length > 2 && setShowSuggestions(true)}
        placeholder={placeholder || "Enter a location"}
        className="pl-10 transition-all focus:scale-[1.02] hover:scale-[1.01]"
      />
      {showSuggestions && (
        <div className="absolute z-10 w-full mt-1 bg-background border border-border rounded-md shadow-lg">
          {loading && <div className="p-2 text-center text-muted-foreground">Loading...</div>}
          {!loading && suggestions.length > 0 && (
            <ul className="py-1">
              {suggestions.map((suggestion) => (
                <li
                  key={suggestion.place_id}
                  className="px-3 py-2 cursor-pointer hover:bg-accent"
                  onClick={() => handleSelectSuggestion(suggestion)}
                >
                  {suggestion.description}
                </li>
              ))}
            </ul>
          )}
           {!loading && query.length > 2 && suggestions.length === 0 && (
            <div className="p-2 text-center text-muted-foreground">No results found.</div>
           )}
        </div>
      )}
    </div>
  );
}
