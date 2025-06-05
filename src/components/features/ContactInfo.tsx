import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Mail, Phone, MapPin } from 'lucide-react';

export function ContactInfo() {
  return (
    <Card className="max-w-lg mx-auto shadow-xl">
      <CardHeader>
        <CardTitle className="font-headline text-3xl">Contact Information</CardTitle>
        <CardDescription>
          Have questions about Campus Companion? Reach out to us!
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center space-x-4">
          <Mail className="h-6 w-6 text-primary flex-shrink-0" />
          <div>
            <h3 className="font-semibold">Email Support</h3>
            <a href="mailto:support@campuscompanion.edu" className="text-primary hover:underline">
              support@campuscompanion.edu
            </a>
            <p className="text-sm text-muted-foreground">Typical response time: 24-48 hours</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <Phone className="h-6 w-6 text-primary flex-shrink-0" />
          <div>
            <h3 className="font-semibold">Phone Support</h3>
            <a href="tel:+12345678900" className="text-primary hover:underline">
              +1 (234) 567-8900
            </a>
            <p className="text-sm text-muted-foreground">Available Mon-Fri, 9 AM - 5 PM (EST)</p>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          <MapPin className="h-6 w-6 text-primary flex-shrink-0" />
          <div>
            <h3 className="font-semibold">Our Office</h3>
            <p className="text-foreground">123 University Ave, Tech City, TC 54321</p>
            <p className="text-sm text-muted-foreground">Visits by appointment only.</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
