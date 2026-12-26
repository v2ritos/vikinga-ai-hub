import { z } from 'zod';
export const agentSchema=z.object({
 role:z.string().min(1).max(120),
 objective:z.string().trim().min(1).max(800),
 instructions:z.string().trim().min(1).max(2800),
 metric:z.string().max(250).default(''),
 model:z.string().max(120).default('Por definir'),
 trigger:z.enum(['manual','scheduled','event']),
 cadence:z.string().max(150).default(''),
 moduleIds:z.array(z.string().uuid()).max(60).default([]),
 autonomy:z.enum(['research','draft','recommend']),
 budgetCents:z.number().int().min(0).max(100000000).default(0),
 escalation:z.string().max(500).default(''),
 approval:z.literal('external_actions_require_approval').default('external_actions_require_approval')
});
export type AgentConfig=z.infer<typeof agentSchema>;
export const agentPresets=[
 {name:'Agente de pauta',role:'Paid media',objective:'Mejorar resultados de campañas dentro del objetivo y presupuesto aprobados.',instructions:'Revisar conversiones, costo por lead, gasto y calidad de datos. Preparar campañas en pausa, proponer pruebas y cambios de presupuesto. No activar, aumentar gasto ni comprometer dinero sin autorización específica; contrastar cada resultado con los identificadores de campaña.',metric:'CPA / CPL, ROAS cuando tenga datos, gasto real',escalation:'Gasto fuera del límite, caída de conversiones, problemas de atribución o política de anuncios.'},
 {name:'Agente CRM',role:'CRM y leads',objective:'Organizar leads autorizados por fuente y avanzar el pipeline.',instructions:'Deduplicar identificadores, revisar consentimiento y recomendar un próximo paso. No contactar automáticamente ni inventar datos.',metric:'Leads calificados, duplicados, conversiones',escalation:'Bajas, pedidos urgentes, consentimiento dudoso o decisiones comerciales.'},
 {name:'Agente SEO',role:'SEO',objective:'Aumentar la visibilidad orgánica con mejoras comprobables.',instructions:'Revisar indexación, consultas, páginas, sitemaps, rendimiento y conversiones. Preparar cambios para revisión; no publicar sin autorización.',metric:'Impresiones, clics, conversiones orgánicas',escalation:'Errores de indexación, pérdida significativa de tráfico o cambios de dominio.'},
 {name:'Agente de contenidos',role:'Social y contenidos',objective:'Preparar contenido alineado a marca y audiencia.',instructions:'Investigar audiencia, idear calendario y borradores específicos. Revisar identidad y derechos de activos. No publicar sin aprobación.',metric:'Consultas relevantes, alcance y engagement medible',escalation:'Temas sensibles, crisis, permisos de imagen, promociones o publicación externa.'},
 {name:'Agente e-commerce',role:'E-commerce',objective:'Detectar fricción en el recorrido de compra y oportunidades de conversión.',instructions:'Analizar catálogo, búsqueda, PDP, carrito y datos de venta autorizados; preparar experimentos y recomendaciones sin modificar precios, inventario o checkout.',metric:'Conversión, valor medio, margen cuando esté disponible',escalation:'Cambios de precio, stock, pagos, bugs críticos.'},
 {name:'Agente web',role:'Web',objective:'Mantener experiencias web útiles, accesibles y medibles.',instructions:'Revisar contenido, formularios, accesibilidad y rutas; preparar cambios y comprobaciones en entorno de revisión.',metric:'Formularios válidos, errores, rendimiento',escalation:'Publicación, DNS, datos privados, identidad de marca o integraciones.'},
 {name:'Agente de análisis',role:'Analítica',objective:'Conciliar resultados y aportar hallazgos accionables.',instructions:'Consultar métricas autorizadas, separar hechos de hipótesis, comparar períodos y alertar por cambios relevantes.',metric:'Datos verificables y decisiones de optimización',escalation:'Datos faltantes o inconsistentes, anomalías o cambios que impliquen gasto.'}
];
export function initialAgent(preset?:typeof agentPresets[number]):AgentConfig{
 return {role:preset?.role||'',objective:preset?.objective||'',instructions:preset?.instructions||'',metric:preset?.metric||'',model:'Por definir',trigger:'manual',cadence:'',moduleIds:[],autonomy:'recommend',budgetCents:0,escalation:preset?.escalation||'',approval:'external_actions_require_approval'};
}
export function parseAgent(s?:string):AgentConfig{
 try{const p=agentSchema.safeParse(JSON.parse(s||'{}'));if(p.success)return p.data;return {...initialAgent(),...JSON.parse(s||'{}'),approval:'external_actions_require_approval'}}catch{return initialAgent()}
}
