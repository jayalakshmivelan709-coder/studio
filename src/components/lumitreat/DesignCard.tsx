"use client";

import type { CandleDesign } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash, Edit } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface DesignCardProps {
  design: CandleDesign;
  onLoad: (design: CandleDesign) => void;
  onDelete: (designId: string) => void;
  isSelected: boolean;
}

export default function DesignCard({ design, onLoad, onDelete, isSelected }: DesignCardProps) {
  const { id, flavor, shape, color, description, pairing, toppings } = design;

  return (
    <Card className={cn(
        "flex flex-col transition-all duration-300 shadow-md hover:shadow-xl",
        isSelected && "ring-2 ring-primary ring-offset-2 ring-offset-background"
    )}>
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="text-xl font-headline">{flavor} {shape}</CardTitle>
                <CardDescription>{description || "A lovely creation."}</CardDescription>
            </div>
            <div className="h-8 w-8 rounded-full flex-shrink-0 border" style={{ backgroundColor: color }} />
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-3">
        {toppings && toppings.length > 0 && (
            <div className="flex flex-wrap gap-1">
                {toppings.map(t => <Badge key={t} variant="secondary">{t}</Badge>)}
            </div>
        )}
        {pairing && <p className="text-xs text-muted-foreground"><strong className="text-foreground">Pairs with:</strong> {pairing}</p>}
      </CardContent>
      <CardFooter className="flex justify-end gap-2 bg-muted/50 p-3">
        <Button variant="ghost" size="icon" onClick={() => onDelete(id!)} aria-label="Delete design">
          <Trash className="h-4 w-4" />
        </Button>
        <Button variant="outline" size="sm" onClick={() => onLoad(design)}>
          <Edit className="mr-2 h-4 w-4" />
          Load
        </Button>
      </CardFooter>
    </Card>
  );
}
