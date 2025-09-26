"use client";

import { Button } from '@/components/ui/button';
import { FilePlus2, Save, Upload } from 'lucide-react';

interface PersistenceControlsProps {
  onNew: () => void;
  onSave: () => void;
  onUpdate: () => void;
  isDesignLoaded: boolean;
}

export default function PersistenceControls({ onNew, onSave, onUpdate, isDesignLoaded }: PersistenceControlsProps) {
  return (
    <div className="flex items-center justify-between gap-2 p-3 bg-card rounded-lg shadow-inner">
        <Button variant="outline" onClick={onNew}>
            <FilePlus2 className="mr-2 h-4 w-4" />
            New
        </Button>
        <div className="flex gap-2">
            {isDesignLoaded ? (
                <Button onClick={onUpdate}>
                    <Upload className="mr-2 h-4 w-4" />
                    Update Design
                </Button>
            ) : (
                <Button onClick={onSave}>
                    <Save className="mr-2 h-4 w-4" />
                    Save Design
                </Button>
            )}
        </div>
    </div>
  );
}
