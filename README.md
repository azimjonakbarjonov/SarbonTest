# Sarbon — Dispatcher Cargo List Page

Frontend Test Task — Sarbon logistics platformasi uchun dispatcher cargo ro'yxati sahifasi.

## Ishlatilgan texnologiyalar

- **Next.js 16** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4**
- **Axios**
- **3 til qo'llab-quvvatlanadi:** O'zbek, Rus, Ingliz

## Loyiha strukturasi

```
src/
├── app/
│   ├── page.tsx                    # /dispatcher/cargo ga redirect
│   └── dispatcher/cargo/page.tsx   # Asosiy sahifa
├── components/
│   ├── cargo/
│   │   ├── Header.tsx              # Navigatsiya header
│   │   ├── FilterPanel.tsx         # Filter paneli
│   │   ├── CargoTable.tsx          # Jadval wrapper
│   │   ├── CargoRow.tsx            # Har bir cargo satri
│   │   ├── Pagination.tsx          # Sahifalash
│   │   ├── LoadingSkeleton.tsx     # Loading holati
│   │   ├── ErrorState.tsx          # Xato holati
│   │   └── EmptyState.tsx          # Bo'sh holat
│   └── ui/
│       └── LanguageSwitcher.tsx    # Til almashtiruvchi
├── lib/
│   └── api.ts                      # API logic
├── types/
│   └── cargo.ts                    # TypeScript types
└── i18n/
    └── index.ts                    # 3 til tarjimalari
```

## Ishga tushirish

```bash
# 1. Dependencylarni o'rnatish
npm install

# 2. .env.local faylini tekshiring (tokenlar allaqachon bor)

# 3. Dev serverni ishga tushirish
npm run dev
```

`http://localhost:3000/dispatcher/cargo` da oching.

## Environment Variables

`.env.local` fayli:
```
NEXT_PUBLIC_API_BASE_URL=https://api.sarbon.me/v1
NEXT_PUBLIC_CLIENT_TOKEN=...
NEXT_PUBLIC_USER_TOKEN=...
```

## Vercel'ga deploy qilish

```bash
# Vercel CLI o'rnatish
npm i -g vercel

# Deploy
vercel --prod
```

Yoki GitHub'ga push qilib, Vercel dashboard'dan import qiling.

## Sahifa imkoniyatlari

- **API integratsiya** — sarbon.me API'dan real vaqtda yuklar olish
- **Filter panel** — qayerdan/qayerga, transport, og'irlik, sana
- **Responsive jadval** — barcha ekran o'lchamlari uchun
- **Pagination** — 10/20/50 ta ko'rsatish, oldingi/keyingi
- **Loading skeleton** — API so'rov vaqtida
- **Error state** — xato yuz berganda qayta urinish tugmasi
- **Empty state** — yuklar topilmaganda
- **3 til** — 🇺🇿 O'zbek / 🇷🇺 Rus / 🇬🇧 Ingliz
