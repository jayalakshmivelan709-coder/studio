"use client";

import type { CandleDesign, CandleTopping } from '@/types';
import { SHAPES, FLAVORS, WICKS, TOPPINGS, COLOR_SWATCHES } from '@/lib/constants';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';

interface DesignBuilderProps {
  design: CandleDesign;
  onDesignChange: (newDesign: Partial<CandleDesign>) => void;
}

export default function DesignBuilder({ design, onDesignChange }: DesignBuilderProps) {

  const handleToppingsChange = (topping: CandleTopping) => {
    const newToppings = design.toppings.includes(topping)
      ? design.toppings.filter(t => t !== topping)
      : [...design.toppings, topping];
    onDesignChange({ toppings: newToppings });
  };

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Design Your Candle</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="grid gap-2">
            <Label htmlFor="shape">Shape</Label>
            <Select value={design.shape} onValueChange={(value) => onDesignChange({ shape: value as any })}>
              <SelectTrigger id="shape"><SelectValue /></SelectTrigger>
              <SelectContent>{SHAPES.map(s => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="grid gap-2">
            <Label htmlFor="flavor">Flavor</Label>
            <Select value={design.flavor} onValueChange={(value) => onDesignChange({ flavor: value as any })}>
              <SelectTrigger id="flavor"><SelectValue /></SelectTrigger>
              <SelectContent>{FLAVORS.map(f => <SelectItem key={f} value={f}>{f}</SelectItem>)}</SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="color">Color</Label>
          <div className="flex items-center gap-2">
            <Input
              id="color"
              type="color"
              value={design.color}
              onChange={(e) => onDesignChange({ color: e.target.value })}
              className="w-16 h-10 p-1"
            />
            <div className="flex flex-wrap gap-2">
              {COLOR_SWATCHES.map(c => (
                <Button
                  key={c}
                  variant="outline"
                  size="icon"
                  className={`h-8 w-8 rounded-full ${design.color === c ? 'ring-2 ring-primary' : ''}`}
                  style={{ backgroundColor: c }}
                  onClick={() => onDesignChange({ color: c })}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-2">
          <Label htmlFor="wick">Wick</Label>
          <Select value={design.wick} onValueChange={(value) => onDesignChange({ wick: value as any })}>
            <SelectTrigger id="wick"><SelectValue /></SelectTrigger>
            <SelectContent>{WICKS.map(w => <SelectItem key={w} value={w}>{w}</SelectItem>)}</SelectContent>
          </Select>
        </div>

        <div className="grid gap-2">
          <Label>Toppings</Label>
          <div className="flex items-center gap-4 flex-wrap">
            {TOPPINGS.map(topping => (
              <div key={topping} className="flex items-center gap-2">
                <Checkbox
                  id={topping}
                  checked={design.toppings.includes(topping)}
                  onCheckedChange={() => handleToppingsChange(topping)}
                />
                <Label htmlFor={topping} className="font-normal">{topping}</Label>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
