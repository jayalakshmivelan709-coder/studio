"use client";

import { useEffect, useState } from 'react';
import { collection, onSnapshot, query, orderBy } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { CandleDesign } from '@/types';
import DesignCard from './DesignCard';
import { Separator } from '../ui/separator';

interface DesignGalleryProps {
  userId: string | undefined | null;
  onLoad: (design: CandleDesign) => void;
  onDelete: (designId: string) => void;
  selectedDesignId: string | null;
}

const appId = process.env.NEXT_PUBLIC_APP_ID || 'lumitreat-studio-app';

export default function DesignGallery({ userId, onLoad, onDelete, selectedDesignId }: DesignGalleryProps) {
  const [designs, setDesigns] = useState<CandleDesign[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userId) {
        setLoading(false);
        return;
    };

    const designsCollection = collection(db, 'artifacts', appId, 'users', userId, 'edibleCandleDesigns');
    const q = query(designsCollection, orderBy('createdAt', 'desc'));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const designsData = snapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as CandleDesign));
      setDesigns(designsData);
      setLoading(false);
    }, (error) => {
        console.error("Error fetching designs: ", error);
        setLoading(false);
    });

    return () => unsubscribe();
  }, [userId]);

  return (
    <div className="mt-12">
      <Separator className="my-8" />
      <h2 className="text-3xl font-headline mb-6">Your Saved Creations</h2>
      {loading && <p>Loading your beautiful designs...</p>}
      {!loading && designs.length === 0 && <p className="text-muted-foreground">You haven't saved any designs yet. Go create something sweet!</p>}
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {designs.map(design => (
          <DesignCard
            key={design.id}
            design={design}
            onLoad={onLoad}
            onDelete={onDelete}
            isSelected={selectedDesignId === design.id}
          />
        ))}
      </div>
    </div>
  );
}
