// Tipos del dominio. Son interfaces simples para entender mejor los datos.

export interface Item {
    id: string;              // ej: "claridad"
    criterion: string;       // ej: "CLARIDAD"
    metric: string;          // descripción de la métrica
    scale: string[];         // líneas de la escala que se muestran
    weightPercent: number;   // peso en porcentaje (ej: 15)
  }
  
  export interface Section {
    id: string;              // ej: "req"
    label: string;           // ej: "SECCIÓN I: REQUISITOS"
    items: Item[];           // filas de la sección
  }
  
  export interface CriteriaDoc {
    sections: Section[];     // documento completo (todas las secciones)
  }
  