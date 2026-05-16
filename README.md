# Sarbon — Dispatcher Cargo List Page

Frontend Test Task — Sarbon logistics platformasi uchun dispatcher cargo ro'yxati sahifasi.

---

## Ishlatilgan texnologiyalar va paketlar

### Framework & Core

| Paket | Versiya | Maqsad |
|-------|---------|--------|
| **Next.js** | 16 | React asosidagi full-stack framework. App Router, server-side rendering, fayl-asosli routing |
| **React** | 19 | UI komponentlar kutubxonasi. `useState`, `useEffect`, `useCallback`, `useMemo` hooklari ishlatilgan |
| **TypeScript** | 5 | Statik tip tekshiruvi. `interface`, `type`, generic tiplar orqali xatolarni oldindan aniqlash |

### Stil & Dizayn

| Paket | Versiya | Maqsad |
|-------|---------|--------|
| **Tailwind CSS** | v4 | Utility-first CSS framework. Responsive breakpointlar (`lg:`, `sm:`), animatsiyalar, grid/flex layout |

### HTTP & API

| Paket | Versiya | Maqsad |
|-------|---------|--------|
| **Axios** | latest | HTTP client. `GET /dispatchers/cargo/all` so'rovlari, majburiy headerlarni (`X-User-Token`, `X-Client-Token`) avtomatik qo'shish |

### UI Komponenti

| Paket | Versiya | Maqsad |
|-------|---------|--------|
| **country-flag-icons** | latest | SVG formatdagi mamlakat bayroqlari. Emoji bayroqlar ba'zi qurilmalarda ko'rinmasligi muammosini hal qiladi. `react/3x2/` papkasidagi React komponentlari ishlatilgan |

---

## Loyiha strukturasi

```
src/
├── app/
│   ├── page.tsx                       # /dispatcher/cargo ga avtomatik redirect
│   ├── globals.css                    # Global CSS + custom keyframe animatsiyalar
│   └── dispatcher/cargo/
│       └── page.tsx                   # Asosiy sahifa — barcha state shu yerda
│
├── components/
│   ├── cargo/
│   │   ├── Header.tsx                 # Sticky navigatsiya: logo, menyu, til, profil
│   │   ├── FilterPanel.tsx            # Controlled filter: shahar, transport, og'irlik
│   │   ├── ActiveFilters.tsx          # Faol filterlar chip ko'rinishida (× bosib o'chirish)
│   │   ├── SortChips.tsx              # Saralash tugmalari (Yangi / Eski / Og'irligi)
│   │   ├── CargoTable.tsx             # Desktop: jadval | Mobil: kartalar ro'yxati
│   │   ├── CargoRow.tsx               # Desktop jadval satri — klik bilan detail ochadi
│   │   ├── CargoCard.tsx              # Mobil karta — stagger animatsiya + klik
│   │   ├── CargoDetailSheet.tsx       # Bottom sheet ichidagi to'liq yuk ma'lumoti
│   │   ├── Pagination.tsx             # Desktop: raqamli | Mobil: oldingi/keyingi
│   │   ├── LoadingSkeleton.tsx        # Skeleton — desktop (jadval) va mobil (karta)
│   │   ├── ErrorState.tsx             # API xatosi + qayta urinish tugmasi
│   │   ├── EmptyState.tsx             # Natija topilmadi holati
│   │   └── BottomNav.tsx              # Mobil pastki navigatsiya paneli (app-style)
│   │
│   └── ui/
│       ├── Flag.tsx                   # SVG bayroq komponenti (country-flag-icons)
│       ├── LanguageSwitcher.tsx       # Dropdown til tanlash (uz/ru/en)
│       └── BottomSheet.tsx            # Slide-up modal (mobil va desktop)
│
├── hooks/
│   └── useDebounce.ts                 # Debounce hook — qidiruvni 400ms kechiktiradi
│
├── lib/
│   └── api.ts                         # Axios instance + fetchCargos() funksiyasi
│
├── types/
│   └── cargo.ts                       # Cargo, Payment, RoutePoint, CargoFilters interfeyslari
│
└── i18n/
    └── index.ts                       # 3 til tarjimalari (uz/ru/en), getTranslations()
```

---

## Sahifa imkoniyatlari

| Xususiyat | Tavsif |
|-----------|--------|
| **API integratsiya** | `sarbon.me` API'dan real vaqtda yuklar, barcha majburiy headerlar |
| **Real-time qidiruv** | 400ms debounce bilan shahar, buyurtmachi, yuk turi bo'yicha client-side filtr |
| **Faol filter chiplari** | Qo'llangan filterlar chip ko'rinishida, × bosib olib tashlanadi |
| **Sort chiplari** | Yangi / Eski / Og'irligi tugmalari, bir bosish bilan o'zgaradi |
| **Detail bottom sheet** | Karta yoki qatorga bosish → to'liq ma'lumot: marshrut, narx, hujjatlar, qo'ng'iroq tugmasi |
| **Micro-animatsiyalar** | Karta yuklash (stagger), yurak pop, sheet slide-up, chip kirish |
| **Responsive** | Desktop: jadval | Mobil: karta + pastki navigatsiya (ilova dizayni) |
| **Loading skeleton** | Desktop va mobil uchun alohida skeleton ko'rinish |
| **Pagination** | 10/20/50 ta, Desktop: raqamli sahifalar, Mobil: oldingi/keyingi |
| **3 til** | O'zbek / Rus / Ingliz — SVG bayroq bilan dropdown |
| **Error & Empty state** | API xatosi va bo'sh natija uchun alohida holatlar |

---

## Ishga tushirish

```bash
# 1. Dependencylarni o'rnatish
npm install

# 2. .env.local mavjudligini tekshiring (tokenlar allaqachon yozilgan)

# 3. Dev serverni ishga tushirish
npm run dev
```

`http://localhost:3000/dispatcher/cargo` da oching.

## Environment Variables

`.env.local` fayli:
```
NEXT_PUBLIC_API_BASE_URL=https://api.sarbon.me/v1
NEXT_PUBLIC_CLIENT_TOKEN=01067cc39...
NEXT_PUBLIC_USER_TOKEN=eyJhbGci...
```

## Vercel Deploy

```bash
npm i -g vercel
vercel --prod
```

Yoki GitHub reponi Vercel dashboard'dan import qiling va Environment Variables'larni qo'shing.
