import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';

export default function PrivateProviders({ children }: { children: React.ReactNode }) {
    return <TooltipProvider delayDuration={0}>{children}<Toaster /></TooltipProvider>;
}
