// Generate a byte-reduced stylesheet from the maintained public/css/shared.css.
// Lightning CSS is provided by the existing locked Vite/Tailwind dependencies.
import { readFileSync, writeFileSync } from 'node:fs';
import { transform } from 'lightningcss';
const source = new URL('../public/css/shared.css', import.meta.url);
const target = new URL('../public/css/shared.min.css', import.meta.url);
const result = transform({ filename: 'shared.css', code: readFileSync(source), minify: true });
writeFileSync(target, result.code);
console.log('Generated shared.min.css:', result.code.length, 'bytes');


// Public pages use the same Tailwind theme and preflight as the private
// application, but do not need every dashboard/auth utility on initial load.
// Generate a separate entry directly from the maintained source.
const appCss = readFileSync(new URL('../resources/css/app.css', import.meta.url), 'utf8');
const publicPages = [
  'welcome', 'About', 'Services', 'ServiceDetail', 'Contact', 'Careers', 'NivaAi',
  'Github', 'AyamilDefense', 'PrivacyPolicy', 'Terms', 'RefundPolicy', 'CookiePolicy',
  'Disclaimer', 'Ceo', 'Founder', 'TopItCompanySadiqabad', 'Solutions', 'Benefits',
  'Updates', 'BestSoftwareHousePakistan', 'CompanyRegistration',
];
const sharedComponents = [
  'AvatarCheck', 'CommandPalette', 'InteractiveTools', 'PremiumIcon',
  'SEO', 'ServiceLinks', 'WelcomeNotification', 'ExperienceUI',
];
const sources = [
  ...publicPages.map(name => `@source '../js/pages/${name}.tsx';`),
  ...sharedComponents.map(name => `@source '../js/components/${name}.tsx';`),
  "@source '../js/layouts/AyamilLayout.tsx';",
  "@source '../views/app.blade.php';",
  "@source '../views/partials';",
].join('\n');
const publicCss = appCss
  .replace("@import 'tailwindcss';", "@import 'tailwindcss' source(none);")
  .replace(/@source '[^']+';\n/g, '')
  .replace("@import 'tw-animate-css';", "@import 'tw-animate-css';\n" + sources);
writeFileSync(new URL('../resources/css/public.css', import.meta.url),
  '/* Generated from app.css by tools/build-shared-css.mjs; edit the source only. */\n' + publicCss);
