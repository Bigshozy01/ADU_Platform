import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Star, MapPin, Award, Phone, Mail } from "lucide-react";
import { useState } from "react";

export default function Builders() {
  const [zipCode, setZipCode] = useState("");

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-gradient-to-br from-primary via-primary to-primary/90 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Vetted Builders</h1>
            <p className="text-lg text-white/90 max-w-3xl">
              Connect with pre-screened, licensed ADU contractors in your area. 
              All builders are verified for quality, reliability, and customer satisfaction.
            </p>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="mb-12">
            <div className="flex gap-3 max-w-md">
              <Input
                type="text"
                placeholder="Enter ZIP code"
                value={zipCode}
                onChange={(e) => setZipCode(e.target.value)}
                className="flex-1"
                data-testid="input-zip-code"
              />
              <Button data-testid="button-search-builders">
                Search Builders
              </Button>
            </div>
          </div>

          <div className="text-center py-16">
            <MapPin className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Enter Your ZIP Code</h3>
            <p className="text-muted-foreground max-w-md mx-auto">
              Enter your ZIP code above to find licensed and vetted ADU builders in your area.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
