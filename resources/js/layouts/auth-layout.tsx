import '../../css/app.css';
import PrivateProviders from './PrivateProviders';
import AuthLayoutTemplate from '@/layouts/auth/auth-simple-layout';

export default function AuthLayout({
    title = '',
    description = '',
    children,
}: {
    title?: string;
    description?: string;
    children: React.ReactNode;
}) {
    return (
        <PrivateProviders>
        <AuthLayoutTemplate title={title} description={description}>
            {children}
        </AuthLayoutTemplate>
        </PrivateProviders>
    );
}
