import { createInertiaApp } from '@inertiajs/react';
import { lazy, Suspense } from 'react';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { initializeTheme } from '@/hooks/use-appearance';
import AyamilLayout from '@/layouts/AyamilLayout';

// Lazy-loaded: these three layouts are only used on authenticated
// dashboard/settings/teams routes. Public pages (the vast majority of
// traffic — homepage, services, about, contact, the Sadiqabad SEO page,
// etc.) use AyamilLayout below, which stays a normal eager import. Before
// this change, AppLayout/AuthLayout/SettingsLayout were bundled into
// every public page's JS even though they were never rendered there —
// this was the "reduce unused JavaScript" (~86 KiB) flag PageSpeed kept
// reporting.
const AppLayout = lazy(() => import('@/layouts/app-layout'));
const AuthLayout = lazy(() => import('@/layouts/auth-layout'));
const SettingsLayout = lazy(() => import('@/layouts/settings/layout'));

// Public titles must never inherit the default Laravel starter-kit brand.
const appName = 'Ayamil Coders';

const publicPages = [
    'welcome',
    'about',
    'services',
    'servicedetail',
    'contact',
    'careers',
    'nivaai',
    'github',
    'ayamildefense',
    'privacypolicy',
    'terms',
    'refundpolicy',
    'cookiepolicy',
    'disclaimer',
    'ceo',
    'founder',
    'topitcompanysadiqabad',
    'solutions',
    'benefits',
    'updates',
    'bestsoftwarehousepakistan',
    'companyregistration',
];

// V12: Vite/HMR or duplicate script evaluation must never mount two React
// roots into #app. The normal React Refresh boundary can update components
// without calling createInertiaApp a second time.
// Inertia/Vite 3 also evaluates this entry in Node for server-side rendering.
// Do not reference `window` on the server: SSR must continue to work.
const bootstrapWindow = typeof window === 'undefined'
    ? null
    : (window as Window & { __ayamilInertiaBootPromise?: Promise<unknown> });
if (!bootstrapWindow || !bootstrapWindow.__ayamilInertiaBootPromise) {
    if (bootstrapWindow) initializeTheme();
    const boot = Promise.resolve(createInertiaApp({
    // Avoid repeating the brand in SEO titles that already contain it.
    title: (title) => (title ? (title.toLowerCase().includes(appName.toLowerCase()) ? title : `${title} | ${appName}`) : appName),

    resolve: async (name) => {
        // Resolve the requested page before mounting. Public Blade responses
        // preload that initial page chunk, so the homepage need not inflate
        // every other route. The HTML fallback stays until the layout mounts.
        const pages = import.meta.glob('./pages/**/*.tsx') as Record<string, () => Promise<{ default: React.ComponentType }>>;

        // Try exact match first, then lowercase fallback
        const exactKey = `./pages/${name}.tsx`;
        const lowerKey = `./pages/${name.toLowerCase()}.tsx`;

        let loader = pages[exactKey];

        if (!loader) {
            // Try with .tsx extension variations
            const tsxKeys = Object.keys(pages);
            const match = tsxKeys.find(key =>
                key.toLowerCase() === `./pages/${name.toLowerCase()}.tsx` ||
                key.toLowerCase().endsWith(`/${name.toLowerCase()}.tsx`)
            );
            if (match) {
                loader = pages[match];
            }
        }

        if (!loader) {
            throw new Error(`Page not found: "${name}". Tried:\n  ${exactKey}\n  ${lowerKey}`);
        }

        return (await loader()).default;
    },

    layout: (name) => {
        const page = name.toLowerCase();

        // FIX: Don't return null for welcome - use AyamilLayout instead
        // if (page === 'welcome') return null;  // ← REMOVE THIS LINE

        // For all public pages, use AyamilLayout (including welcome)
        if (publicPages.includes(page)) return AyamilLayout;

        if (page.startsWith('auth/')) return AuthLayout;

        if (page.startsWith('settings/') || page.startsWith('teams/')) {
            return [AppLayout, SettingsLayout];
        }

        return AppLayout;
    },

    strictMode: true,

    withApp(app) {
        return (
            <Suspense fallback={null}>
                <TooltipProvider delayDuration={0}>
                    {app}
                    <Toaster />
                </TooltipProvider>
            </Suspense>
        );
    },

    progress: {
        color: '#4B5563',
    },
}));
    if (bootstrapWindow) {
        bootstrapWindow.__ayamilInertiaBootPromise = boot.catch((error: unknown) => {
            delete bootstrapWindow.__ayamilInertiaBootPromise;
            console.error('Ayamil Coders: Inertia bootstrap failed', error);
        });
    }
}
