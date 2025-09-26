"use client";

import { Wand2, Loader2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import type { CandleDesign } from '@/types';

interface AiGeneratorProps {
  design: CandleDesign;
  onGenerate: () => Promise<void>;
  isGenerating: boolean;
}

export default function AiGenerator({ design, onGenerate, isGenerating }: AiGeneratorProps) {
  return (
    <Card className="shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-start">
            <div>
                <CardTitle className="font-headline text-2xl flex items-center gap-2">
                    <Wand2 className="text-accent" />
                    Creative Touch
                </CardTitle>
                <CardDescription>Generate a description & pairing.</CardDescription>
            </div>
            <Button onClick={onGenerate} disabled={isGenerating}>
                {isGenerating ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                Generate
            </Button>
        </div>
      </CardHeader>
      {(design.description || design.pairing) && (
        <CardContent className="space-y-4">
          {design.description && (
            <div>
              <h4 className="font-bold text-sm text-foreground">Description</h4>
              <p className="text-muted-foreground text-sm italic">"{design.description}"</p>
            </div>
          )}
          {design.pairing && (
            <div>
              <h4 className="font-bold text-sm text-foreground">Suggested Pairing</h4>
              <p className="text-muted-foreground text-sm">{design.pairing}</p>
            </div>
          )}
        </CardContent>
      )}
    </Card>
  );
}
