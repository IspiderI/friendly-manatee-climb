import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const PlaceholderPage = ({ title }: { title: string }) => {
  return (
    <div className="flex items-center justify-center h-full">
      <Card className="w-full max-w-lg text-center">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">Esta página está em construção e estará disponível em breve.</p>
        </CardContent>
      </Card>
    </div>
  );
};

export default PlaceholderPage;