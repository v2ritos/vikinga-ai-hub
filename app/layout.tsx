import type { Metadata } from 'next';
import './globals.css';
export const metadata:Metadata={title:'Vikinga AI Hub',description:'Gestión privada de cuentas de clientes de Vikinga Digital Agency.',robots:{index:false,follow:false}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="es"><body>{children}</body></html>}
