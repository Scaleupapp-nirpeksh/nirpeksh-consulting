export const metadata = {
  title: 'Nirpeksh Nandan — Product Consulting',
  description: 'Fractional Product Leader for AI/ML & Data Platforms',
  icons: { icon: '/favicon.ico' },
};

import './globals.css';
export default function RootLayout({children}:{children:React.ReactNode}){
  return(<html lang='en' suppressHydrationWarning><body className='antialiased bg-gradient-to-b from-gray-50 to-white dark:from-gray-950 dark:to-gray-900'>{children}</body></html>);
}
