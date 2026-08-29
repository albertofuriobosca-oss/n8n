# El Cubo Gaming

Web premium para **El Cubo Gaming**, centro gaming y eSports en Alzira (Valencia).
Next.js 14 (App Router) + TypeScript + TailwindCSS + Supabase, estética
neon/cyberpunk, reservas online en tiempo real, torneos, tienda, recompensas
y panel de administración.

## Stack

- **Framework:** Next.js 14 (App Router, Server Components)
- **UI:** TailwindCSS + Framer Motion + lucide-react
- **Backend / DB:** Supabase (Postgres + Auth + Realtime + RLS)
- **Pagos:** Stripe (tarjeta + Bizum) · PayPal · pago en local
- **Idiomas:** Español / Valenciano

## Puesta en marcha

```bash
cd el-cubo-gaming
npm install
cp .env.example .env.local
```

Rellena `.env.local` con tus credenciales (ver más abajo) y arranca en local:

```bash
npm run dev
```

## 1. Configurar Supabase

1. Crea un proyecto en [supabase.com](https://supabase.com).
2. Copia `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` y
   `SUPABASE_SERVICE_ROLE_KEY` (Project Settings → API) a tu `.env.local`.
3. Abre el **SQL Editor** de Supabase y ejecuta el contenido de
   [`supabase/schema.sql`](./supabase/schema.sql). Esto crea todas las
   tablas, políticas RLS, triggers y datos de ejemplo (tarifas, puestos,
   productos y recompensas).
4. (Opcional) Activa el proveedor **Google** en Authentication → Providers
   para habilitar "Continuar con Google".
5. Para convertir un usuario en administrador, tras registrarse ejecuta en
   el SQL Editor:
   ```sql
   update profiles set role = 'admin' where nickname = 'tu_nickname';
   ```

## 2. Configurar Stripe (tarjeta + Bizum)

1. Crea una cuenta en [stripe.com](https://stripe.com) y activa Bizum en
   tu cuenta (disponible para cuentas España).
2. Copia la clave secreta a `STRIPE_SECRET_KEY`.
3. Crea un webhook apuntando a `https://tu-dominio.com/api/webhooks/stripe`
   escuchando el evento `checkout.session.completed`, y copia el secreto a
   `STRIPE_WEBHOOK_SECRET`.

## 3. Configurar PayPal

1. Crea una app en [developer.paypal.com](https://developer.paypal.com).
2. Copia el Client ID a `NEXT_PUBLIC_PAYPAL_CLIENT_ID`.
3. **Producción:** el ejemplo actual captura el pago desde el cliente para
   simplificar la demo. Antes de ir a producción, mueve la captura
   (`actions.order.capture()`) a una ruta de API server-side que verifique
   el pago con la API de PayPal antes de marcar el pedido como pagado.

## 4. Desplegar en Vercel

```bash
vercel
```

Añade las variables de entorno del `.env.example` en el dashboard de
Vercel (Project → Settings → Environment Variables) y despliega.

## Estructura del proyecto

```
src/
  app/            Rutas (App Router): home, reservas, torneos, recompensas,
                   precios, comunidad, tienda, contacto, faq, auth, admin, api/
  components/      Componentes por dominio (booking, tournaments, shop, admin...)
  lib/             Clientes Supabase, i18n, auth, carrito, reglas de negocio
  types/           Tipos compartidos (incluye el esquema de la base de datos)
supabase/
  schema.sql       Esquema completo: tablas, RLS, triggers y datos de ejemplo
```

## Funcionalidades incluidas

- Registro / login (email+contraseña y Google OAuth), recuperación de contraseña
- Reservas online con disponibilidad en tiempo real (Supabase Realtime)
- Sistema de recompensas: XP, niveles Bronze→Elite, catálogo canjeable,
  1 hora gratis cada 5 reservas
- Torneos con inscripción online y cuenta atrás
- Tienda con carrito y checkout (Stripe/Bizum, PayPal, pago en local)
- Panel de administración: estadísticas, reservas, usuarios, torneos y promociones
- Comunidad: feed de anuncios con comentarios
- SEO: metadatos por página, sitemap y robots.txt
- Multilenguaje ES/VA
