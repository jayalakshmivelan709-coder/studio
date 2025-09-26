"use client";

import { useState } from 'react';
import { collection, addDoc, doc, setDoc, deleteDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '@/lib/firebase';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import type { CandleDesign } from '@/types';
import { DEFAULT_DESIGN } from '@/lib/constants';
import { runFlow } from '@genkit-ai/next/client';
import { generateCreativeDescription } from '@/ai/flows/generate-creative-description';

import Header from './Header';
import DesignBuilder from './DesignBuilder';
import CandlePreview from './CandlePreview';
import AiGenerator from './AiGenerator';
import PersistenceControls from './PersistenceControls';
import DesignGallery from './DesignGallery';
import { Card, CardContent } from '../ui/card';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Terminal } from 'lucide-react';

const appId = process.env.NEXT_PUBLIC_APP_ID || 'lumitreat-studio-app';

export default function LumiTreatStudio() {
  const { user, loading: authLoading, error: authError } = useAuth();
  const { toast } = useToast();
  const [currentDesign, setCurrentDesign] = useState<CandleDesign>(DEFAULT_DESIGN);
  const [selectedDesignId, setSelectedDesignId] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDesignChange = (newDesign: Partial<CandleDesign>) => {
    setCurrentDesign(prev => ({ ...prev, ...newDesign }));
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await runFlow(generateCreativeDescription, {
        shape: currentDesign.shape,
        flavor: currentDesign.flavor,
        color: currentDesign.color,
        wick: currentDesign.wick,
        toppings: currentDesign.toppings,
      });
      setCurrentDesign(prev => ({ ...prev, ...result }));
      toast({ title: "Creative text generated!", description: "Your description and pairing are ready." });
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Error', description: 'Failed to generate description.' });
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSave = async () => {
    if (!user) {
      toast({ variant: 'destructive', title: 'Authentication Error', description: 'You must be signed in to save designs.' });
      return;
    }

    let designToSave = { ...currentDesign };
    if (!designToSave.description) {
      toast({ title: 'Hang on...', description: 'Generating a creative description before saving.' });
      await handleGenerate();
      // Refetch the latest state of currentDesign after generation
      setCurrentDesign(prevDesign => {
        designToSave = prevDesign;
        return prevDesign;
      });
    }

    try {
      const docRef = await addDoc(collection(db, 'artifacts', appId, 'users', user.uid, 'edibleCandleDesigns'), {
        ...designToSave,
        createdAt: serverTimestamp(),
      });
      setSelectedDesignId(docRef.id);
      toast({ title: 'Design Saved!', description: 'Your masterpiece is safe.' });
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not save your design.' });
    }
  };
  
  const handleUpdate = async () => {
    if (!user || !selectedDesignId) {
      toast({ variant: 'destructive', title: 'Error', description: 'No design selected to update.' });
      return;
    }
    try {
      await setDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'edibleCandleDesigns', selectedDesignId), currentDesign, { merge: true });
      toast({ title: 'Design Updated!', description: 'Your changes have been saved.' });
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not update your design.' });
    }
  };
  
  const handleDelete = async (designId: string) => {
    if (!user) return;
    try {
      await deleteDoc(doc(db, 'artifacts', appId, 'users', user.uid, 'edibleCandleDesigns', designId));
      if (designId === selectedDesignId) {
        handleNew();
      }
      toast({ title: 'Design Deleted' });
    } catch (error) {
      console.error(error);
      toast({ variant: 'destructive', title: 'Error', description: 'Could not delete your design.' });
    }
  };

  const handleLoad = (design: CandleDesign) => {
    setCurrentDesign(design);
    setSelectedDesignId(design.id || null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    toast({ title: 'Design Loaded', description: `Now editing: ${design.flavor} ${design.shape}`});
  };

  const handleNew = () => {
    setCurrentDesign(DEFAULT_DESIGN);
    setSelectedDesignId(null);
    toast({ title: 'New Canvas', description: 'Started a fresh new design.' });
  };
  
  if (authLoading) {
    return <div className="flex justify-center items-center min-h-screen">Loading...</div>;
  }

  if (authError) {
    return (
       <div className="container mx-auto p-4 sm:p-8">
        <Alert variant="destructive">
          <Terminal className="h-4 w-4" />
          <AlertTitle>Authentication Error</AlertTitle>
          <AlertDescription>
            {authError} Please check your `.env.local` file and ensure your Firebase project is correctly configured.
          </AlertDescription>
        </Alert>
      </div>
    );
  }

  return (
    <>
      <Header userId={user?.uid ?? null} />
      <div className="container mx-auto p-4 sm:p-8">
        <div className="grid lg:grid-cols-[400px_1fr] gap-8">
          <div className="flex flex-col gap-6">
            <DesignBuilder design={currentDesign} onDesignChange={handleDesignChange} />
            <AiGenerator 
              design={currentDesign}
              onGenerate={handleGenerate}
              isGenerating={isGenerating}
            />
            <PersistenceControls 
              onNew={handleNew}
              onSave={handleSave}
              onUpdate={handleUpdate}
              isDesignLoaded={!!selectedDesignId}
            />
          </div>
          <div className="lg:sticky top-8 self-start">
            <Card className="overflow-hidden shadow-lg">
              <CardContent className="p-0">
                <CandlePreview design={currentDesign} />
              </CardContent>
            </Card>
          </div>
        </div>

        <DesignGallery 
          userId={user?.uid} 
          onLoad={handleLoad} 
          onDelete={handleDelete} 
          selectedDesignId={selectedDesignId}
        />
      </div>
    </>
  );
}
