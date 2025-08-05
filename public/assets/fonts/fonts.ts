import { Inter, Lusitana } from 'next/font/google';
 

export const inter = Inter({ 
  variable: "--font-inter",
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'] });
 
export const lusitana = Lusitana({
  variable: "--font-lusitana",
  weight: ['400', '700'],
  subsets: ['latin'],
});

export const fonts = {
  inter: inter,
  lusitana: lusitana,
};


