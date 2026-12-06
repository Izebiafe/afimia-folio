import './globals.css';
import { Analytics } from '@vercel/analytics/react';
import Providers from './providers';

export const metadata = {
    title: 'Fidelis Afimia | React & Webflow Developer',
    description:
        'Fidelis Afimia builds React and TypeScript dashboards, booking and checkout flows, and responsive Webflow sites. See projects and get in touch.',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <Providers>{children}</Providers>
                <Analytics />
            </body>
        </html>
    );
}
