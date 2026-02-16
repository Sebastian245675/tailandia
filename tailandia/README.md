# Thailand Properties Website

Nowoczesna strona internetowa do sprzedaży nieruchomości w Tajlandii.

## Technologie

- React
- TypeScript
- Tailwind CSS
- Vite
- React Router DOM
- Lucide React (ikony)
- Sonner (powiadomienia)

## Uruchomienie projektu

1. Zainstaluj zależności:
   ```bash
   pnpm install
   ```

2. Uruchom serwer deweloperski:
   ```bash
   pnpm run dev
   ```

3. Otwórz stronę w przeglądarce (domyślnie `http://localhost:5173`).

## Struktura projektu

- `src/components`: Komponenty wielokrotnego użytku (Navbar, ContactForm)
- `src/pages`: Strony główne (Home, Investments, Projects, Contact)
- `src/data`: Dane statyczne (lista projektów)
- `src/App.tsx`: Główny komponent aplikacji i routing

## Funkcjonalności

- Strona główna z wideo tłem (animowany WebP)
- Formularz kontaktowy z walidacją i zgodą RODO
- Podstrona "Inwestycje w Tajlandii" z treściami SEO
- Galeria projektów i szczegółowe strony inwestycji
- Integracja z WhatsApp
- Responsywny design
