<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}" data-theme="dark">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
        <!-- AYAMIL THEME V4: match public CSS and React appearance before first paint. -->
        <script>
        (function () {
            var html = document.documentElement;
            var mode = 'dark';
            try {
                var appearance = localStorage.getItem('appearance');
                var theme = localStorage.getItem('theme');
                if (appearance === 'dark' || appearance === 'light') mode = appearance;
                else if (appearance === 'system') mode = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
                else if (theme === 'dark' || theme === 'light') mode = theme;
            } catch (_err) { /* Storage can be unavailable in privacy-restricted browsers. */ }
            html.setAttribute('data-theme', mode);
            html.classList.toggle('dark', mode === 'dark');
            html.style.colorScheme = mode;
        })();
        </script>
    <meta name="theme-color" content="#060d1a" id="theme-meta">
    <meta name="color-scheme" content="light dark">
        <script>
        /* Keep browser toolbar color in sync with the first-paint theme. */
        (function () {
            var meta = document.getElementById('theme-meta');
            if (meta) meta.setAttribute('content', document.documentElement.getAttribute('data-theme') === 'light' ? '#f8faff' : '#060d1a');
        })();
        </script>
    <meta name="csrf-token" content="{{ csrf_token() }}">

    <!-- Self-hosted licensed typography: variable display/body faces, mono for technical labels.
         Optional loading avoids late layout shifts on slow connections. -->
    <link rel="preload" href="/fonts/manrope-variable-latin-v23.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/fonts/dm-sans-variable-latin-v17.woff2" as="font" type="font/woff2" crossorigin>
    <style>{!! file_get_contents(public_path('css/font-faces.css')) !!}</style>

    <!-- Favicons -->
    <link rel="icon" href="/logo/favicon.ico?v=2026" sizes="any">
    <link rel="apple-touch-icon" href="/logo/apple-touch-icon.png">


    @php($seoBootstrap = \App\Support\PublicSeo::forRequest(request()))
    @include('partials.seo-bootstrap')

    {{-- Match the exact responsive portrait requested by the initial React render. --}}
    @if(($seoBootstrap['path'] ?? null) === \App\Support\FounderProfile::PATH)
        <link rel="preload" as="image" imagesrcset="{{ \App\Support\FounderProfile::SMALL_PORTRAIT }} 480w, {{ \App\Support\FounderProfile::PORTRAIT }} 960w" imagesizes="(max-width: 560px) calc(100vw - 48px), (max-width: 800px) 520px, 500px">
    @endif

    @if(($seoBootstrap['path'] ?? null) === '/niva-ai')
        <link rel="preload" as="image" media="(max-width: 639px)" imagesrcset="/images/niva-main-portrait-640.webp 640w, /images/niva-main-portrait.webp 1122w" imagesizes="calc(100vw - 90px)" fetchpriority="high">
        <link rel="preload" as="image" media="(min-width: 640px)" href="/images/niva-main-portrait.webp" fetchpriority="high">
    @endif

    {{-- Inertia's page resolver awaits the route module before mounting.
         Hint the current public module up front; never eager-load the whole catalogue. --}}
    @if($seoBootstrap && isset($page['component']) && !\Illuminate\Support\Facades\Vite::isRunningHot())
        @php($entry = 'resources/js/pages/'.($page['component'] === 'Welcome' ? 'welcome' : $page['component']).'.tsx')
        @if(\Illuminate\Support\Facades\Vite::manifestHash() && is_file(resource_path(substr($entry, strlen('resources/')))))
            <link rel="modulepreload" href="{{ \Illuminate\Support\Facades\Vite::asset($entry) }}">
        @endif
    @endif

    @viteReactRefresh
    @vite([
        $seoBootstrap ? 'resources/css/public.css' : 'resources/css/app.css',
        'resources/js/app.tsx'
    ])

    {{-- V34: one shared stylesheet, after Vite CSS for unchanged cascade order. --}}
    <link rel="stylesheet" href="/css/shared.min.css?v=36-performance">

    {{-- Fallback metadata is rendered directly by Blade, then Inertia can add SSR head tags. --}}
    @include('partials.seo-fallback')
    @inertiaHead
</head>

    <body class="{{ request()->routeIs('home', 'about', 'services', 'service.*', 'contact', 'careers', 'niva-ai', 'github', 'ayamil-defense', 'privacy-policy', 'terms', 'refund-policy', 'cookie-policy', 'disclaimer', 'ceo', 'founder', 'sadiqabad-it-company', 'solutions', 'benefits', 'updates', 'best-software-house-pakistan', 'company-registration') ? 'antialiased' : 'font-sans antialiased' }}">
    <x-inertia::app />
    @include('partials.public-resource-fallback')

    {{-- ═══════════ HOMEPAGE SKELETON ═══════════
         Only for '/', shown the instant the raw HTML paints — before the
         JS bundle even starts loading — and automatically cleared the
         moment React mounts real content into #app (mounting replaces the
         container's children, no manual removal needed). Mirrors the real
         hero layout instead of a generic spinner/progress bar. Styled
         inline and self-contained so it renders correctly even before
         shared.css has loaded. --}}
    @if(request()->is('/') && !isset($seoBootstrap))
    <style>
        #wskel{pointer-events:none;position:fixed;inset:0;background:#060d1a;z-index:1;display:flex;flex-direction:column;overflow:hidden}
        /* Unlike V5, the pre-React skeleton honors the saved light mode. */
        html[data-theme="light"] #wskel{background:#f8faff}
        html[data-theme="light"] .wskel-b{background:linear-gradient(90deg,#e9f0fb,#d9e5f5,#e9f0fb)}
        #wskel *{box-sizing:border-box}
        @keyframes wskel-pulse{0%,100%{opacity:.55}50%{opacity:1}}
        .wskel-b{background:linear-gradient(90deg,rgba(148,163,184,.09),rgba(148,163,184,.16),rgba(148,163,184,.09));background-size:200% 100%;border-radius:8px;animation:wskel-pulse 1.6s ease-in-out infinite}
        #wskel-topbar{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;flex-shrink:0}
        #wskel-topbar .wskel-b:first-child{width:130px;height:26px;border-radius:9px}
        #wskel-topbar .wskel-b:last-child{width:38px;height:38px;border-radius:11px}
        #wskel-body{flex:1;padding:28px 20px;display:flex;flex-direction:column;align-items:center;text-align:center}
        #wskel-badge{width:190px;height:24px;border-radius:999px;margin-bottom:22px}
        .wskel-h{height:34px;border-radius:9px;margin-bottom:10px}
        #wskel-h1{width:72%}
        #wskel-h2{width:58%}
        #wskel-h3{width:45%}
        #wskel-sub1{width:80%;height:13px;margin-top:16px;border-radius:6px}
        #wskel-sub2{width:60%;height:13px;margin-top:8px;border-radius:6px;margin-bottom:24px}
        #wskel-btns{display:flex;gap:10px;margin-bottom:36px}
        #wskel-btns .wskel-b:first-child{width:132px;height:42px;border-radius:12px}
        #wskel-btns .wskel-b:last-child{width:112px;height:42px;border-radius:12px}
        #wskel-stats{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;width:100%;max-width:360px}
        .wskel-stat{display:flex;flex-direction:column;align-items:center;gap:6px}
        .wskel-stat .wskel-b:first-child{width:38px;height:20px;border-radius:6px}
        .wskel-stat .wskel-b:last-child{width:50px;height:9px;border-radius:5px}
        @media(min-width:640px){ #wskel{display:none} }
    </style>
    <div id="wskel" aria-hidden="true">
        <div id="wskel-topbar">
            <div class="wskel-b"></div>
            <div class="wskel-b"></div>
            <div class="wskel-b"></div>
        </div>
        <div id="wskel-body">
            <div id="wskel-badge" class="wskel-b"></div>
            <div id="wskel-h1" class="wskel-h wskel-b"></div>
            <div id="wskel-h2" class="wskel-h wskel-b"></div>
            <div id="wskel-h3" class="wskel-h wskel-b"></div>
            <div id="wskel-sub1" class="wskel-b"></div>
            <div id="wskel-sub2" class="wskel-b"></div>
            <div id="wskel-btns">
                <div class="wskel-b"></div>
                <div class="wskel-b"></div>
            </div>
            <div id="wskel-stats">
                <div class="wskel-stat"><div class="wskel-b"></div><div class="wskel-b"></div></div>
                <div class="wskel-stat"><div class="wskel-b"></div><div class="wskel-b"></div></div>
                <div class="wskel-stat"><div class="wskel-b"></div><div class="wskel-b"></div></div>
                <div class="wskel-stat"><div class="wskel-b"></div><div class="wskel-b"></div></div>
            </div>
        </div>
    </div>
    {{-- The skeleton is deliberately a SIBLING of #app, never a child.
         React/Inertia must be the only owner of the hydrated #app subtree.
         AyamilLayout removes #wskel after mounting, including StrictMode. --}}
    @endif

    {{-- Legacy shared.js DOM effects are handled by AyamilLayout.tsx; avoid duplicate ticker, glow and scroll listeners. --}}
</body>
</html>