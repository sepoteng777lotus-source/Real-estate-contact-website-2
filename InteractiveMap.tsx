import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { MapPin, Navigation, Home } from 'lucide-react';

export function InteractiveMap() {
  const [selectedLocation, setSelectedLocation] = useState<'benoni' | 'boksburg' | null>(null);

  const locations = {
    benoni: {
      name: 'Benoni',
      coordinates: { lat: -26.1886, lng: 28.3209 },
      keyAreas: ['Rynfield', 'Northmead', 'Lakefield', 'Crystal Park']
    },
    boksburg: {
      name: 'Boksburg',
      coordinates: { lat: -26.2122, lng: 28.2622 },
      keyAreas: ['Sunward Park', 'Bartlett', 'Bentel', 'Atlasville']
    }
  };

  const openGoogleMaps = (location: 'benoni' | 'boksburg') => {
    const coords = locations[location].coordinates;
    window.open(`https://www.google.com/maps/@${coords.lat},${coords.lng},13z`, '_blank');
  };

  return (
    <div className="w-full max-w-7xl mx-auto space-y-8">
      <div className="text-center space-y-3">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="p-3 bg-card rounded-lg">
            <Navigation className="h-8 w-8 text-white" />
          </div>
        </div>
        <h2 className="text-white">Interactive Area Map</h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Explore Benoni and Boksburg neighborhoods
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {Object.entries(locations).map(([key, location]) => (
          <Card key={key} className="bg-card border-border overflow-hidden group hover:border-white/30 transition-all">
            <CardHeader>
              <CardTitle className="flex items-center justify-between text-white">
                <span className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  {location.name}
                </span>
                <Badge variant="secondary" className="bg-secondary text-white">
                  {location.keyAreas.length} Areas
                </Badge>
              </CardTitle>
              <CardDescription className="text-muted-foreground">
                Key residential areas and neighborhoods
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Mock Map Visualization */}
              <div className="relative h-64 bg-background rounded-lg border border-border overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center space-y-4">
                    <MapPin className="h-16 w-16 text-white mx-auto opacity-50" />
                    <p className="text-sm text-muted-foreground">
                      Click "View on Google Maps" to explore
                    </p>
                  </div>
                </div>
                {/* Decorative grid */}
                <div className="absolute inset-0 opacity-10" style={{
                  backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
                  backgroundSize: '20px 20px'
                }}></div>
              </div>

              <div className="space-y-2">
                <p className="text-sm text-white">Popular Areas:</p>
                <div className="flex flex-wrap gap-2">
                  {location.keyAreas.map((area, index) => (
                    <Badge key={index} variant="outline" className="border-white/20 text-white">
                      <Home className="h-3 w-3 mr-1" />
                      {area}
                    </Badge>
                  ))}
                </div>
              </div>

              <Button 
                onClick={() => openGoogleMaps(key as 'benoni' | 'boksburg')}
                className="w-full bg-primary hover:bg-primary/80 text-white"
              >
                <Navigation className="mr-2 h-4 w-4" />
                View on Google Maps
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="text-white">Location Benefits</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-white">Highway Access</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-white">•</span>
                  N12 Highway - Quick access to Johannesburg & Pretoria
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white">•</span>
                  R21 Highway - Direct route to OR Tambo Airport
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white">•</span>
                  R23 Highway - Connects to southern suburbs
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h3 className="text-white">Proximity to Key Areas</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="text-white">•</span>
                  OR Tambo Airport: 20-25 minutes
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white">•</span>
                  Johannesburg CBD: 30-35 minutes
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-white">•</span>
                  Sandton: 35-40 minutes
                </li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
