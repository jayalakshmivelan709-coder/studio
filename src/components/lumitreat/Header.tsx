import { Flame } from "lucide-react";

interface HeaderProps {
  userId: string | null;
}

export default function Header({ userId }: HeaderProps) {
  return (
    <header className="p-4 border-b border-primary/10 bg-card/50 backdrop-blur-sm sticky top-0 z-40">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3">
          <Flame className="text-primary size-7" />
          <h1 className="text-2xl md:text-3xl font-headline text-foreground tracking-tight">
            LumiTreat Studio
          </h1>
        </div>
        {userId && (
          <div className="hidden sm:block text-xs text-muted-foreground font-mono bg-muted px-2 py-1 rounded-md">
            UID: {userId}
          </div>
        )}
      </div>
    </header>
  );
}
