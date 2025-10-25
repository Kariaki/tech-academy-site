
import { Suspense } from 'react';
import CheckoutProcessor from './CheckoutProcessor';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2 } from 'lucide-react';


export const dynamic = 'force-dynamic';

export default function CheckoutPage() {
  return (
    <div className="container mx-auto py-12 px-4">
      <Suspense
        fallback={
          <Card className="max-w-lg mx-auto">
            <CardHeader className="text-center">
              <div className="flex justify-center mb-4">
                <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
              </div>
              <CardTitle>Loading Checkout...</CardTitle>
            </CardHeader>
            <CardContent className="text-center">
              <p className="text-muted-foreground">Please wait a moment.</p>
            </CardContent>
          </Card>
        }
      >
        <CheckoutProcessor />
      </Suspense>
    </div>
  );
}
