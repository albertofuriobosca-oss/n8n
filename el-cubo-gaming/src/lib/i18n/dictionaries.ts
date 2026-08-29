export type Locale = 'es' | 'va';

export interface Dictionary {
  nav: {
    home: string;
    reservas: string;
    torneos: string;
    recompensas: string;
    precios: string;
    comunidad: string;
    tienda: string;
    contacto: string;
    faq: string;
    login: string;
    registro: string;
    perfil: string;
    admin: string;
    logout: string;
  };
  hero: {
    title: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  es: {
    nav: {
      home: 'Inicio',
      reservas: 'Reservas',
      torneos: 'Torneos',
      recompensas: 'Recompensas',
      precios: 'Precios',
      comunidad: 'Comunidad',
      tienda: 'Tienda',
      contacto: 'Contacto',
      faq: 'FAQ',
      login: 'Iniciar sesión',
      registro: 'Crear cuenta',
      perfil: 'Mi perfil',
      admin: 'Admin',
      logout: 'Cerrar sesión',
    },
    hero: {
      title: 'El mejor centro gaming de Alzira',
      subtitle:
        'PCs gaming de alto rendimiento, PS5, simuladores de carreras y la mejor comunidad eSports de la Ribera.',
      ctaPrimary: 'Reservar ahora',
      ctaSecondary: 'Ver precios',
    },
  },
  va: {
    nav: {
      home: 'Inici',
      reservas: 'Reserves',
      torneos: 'Torneigs',
      recompensas: 'Recompenses',
      precios: 'Preus',
      comunidad: 'Comunitat',
      tienda: 'Botiga',
      contacto: 'Contacte',
      faq: 'FAQ',
      login: 'Iniciar sessió',
      registro: 'Crear compte',
      perfil: 'El meu perfil',
      admin: 'Admin',
      logout: 'Tancar sessió',
    },
    hero: {
      title: 'El millor centre gaming d’Alzira',
      subtitle: 'PCs gaming d’alt rendiment, PS5, simuladors de carreres i la millor comunitat eSports de la Ribera.',
      ctaPrimary: 'Reserva ara',
      ctaSecondary: 'Veure preus',
    },
  },
};

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? dictionaries.es;
}
