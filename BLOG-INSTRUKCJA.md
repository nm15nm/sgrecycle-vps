# SG Recycle Blog - Instrukcja dla klienta

## Jak dodawać posty w blogu

Blog został skonfigurowany do pracy ze Strapi CMS. Oto jak dodawać nowe artykuły:

### 1. Uruchomienie Strapi CMS

```bash
cd sgrecycle-cms
npm run develop
```

Strapi będzie dostępne na: http://localhost:1337/admin

### 2. Logowanie do panelu administracyjnego

- Otwórz http://localhost:1337/admin
- Zaloguj się na swoje konto administratora
- Jeśli to pierwsze uruchomienie, stwórz konto administratora

### 3. Dodawanie nowego posta

1. W menu bocznym kliknij **Content Manager**
2. Wybierz **Post** z listy
3. Kliknij **Create new entry**
4. Wypełnij pola:
   - **Title**: Tytuł artykułu
   - **Slug**: Automatycznie generowany z tytułu
   - **Excerpt**: Krótki opis (max 300 znaków)
   - **Content**: Pełna treść artykułu (edytor rich text)
   - **Featured Image**: Główne zdjęcie artykułu
   - **Published Date**: Data publikacji
   - **Tags**: Tagi w formacie JSON, np. ["Technology", "Recycling"]
   - **Author**: Autor artykułu
   - **Meta Title/Description**: Dla SEO

### 4. Publikacja posta

1. Po wypełnieniu wszystkich pól kliknij **Save**
2. Kliknij **Publish** aby opublikować post
3. Post pojawi się automatycznie na stronie bloga

### 5. Zarządzanie postami

- **Draft**: Posty robocze (niewidoczne na stronie)
- **Published**: Posty opublikowane (widoczne na stronie)
- Możesz edytować, usuwać i zmieniać status postów w dowolnym momencie

### 6. Uruchomienie strony internetowej

```bash
cd sgrecycle-site
npm run dev
```

Strona będzie dostępna na: http://localhost:3000

## Ważne uwagi

- Oba serwery (Strapi i Next.js) muszą być uruchomione jednocześnie
- Jeśli nie ma postów, blog wyświetli komunikat "Artykuły wkrótce"
- Obrazy przesyłane do Strapi są automatycznie optymalizowane
- Strapi automatycznie generuje API dla postów

## Pomoc techniczna

W razie problemów skontaktuj się z zespołem technicznym.