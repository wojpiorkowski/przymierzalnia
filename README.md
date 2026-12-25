# Przymierzalnia na zdjęciach

Prototyp: gość dodaje kilka swoich zdjęć i wybiera galerię, a strona od razu tworzy jego zdjęcia we wszystkich 12 stylizacjach, z cenami i linkami do sklepów (ok. 0,70 USD za galerię, 3 zdjęcia naraz).
Strona jest w całości statyczna (GitHub Pages), bez serwera i bez budowania.

- `index.html`: cała aplikacja. Zdjęcia wysyła prosto z przeglądarki do Gemini API (model `gemini-nano-banana-3`, 2:3, 2K).
- `stylizacje.js`: 12 damskich i 12 męskich stylizacji: rzeczy, ceny, adresy i opis dla generatora.
- `img/<id>-model.jpg`: stylizacja na wymyślonej osobie (AI). `img/<id>-rzeczy.jpg`: tablica ubrań dla generatora. `img/rzeczy.jpg`: miniatury (rząd = kolejność w `stylizacje.js`).

## Klucz

Klucza **nie wolno** zapisywać w repozytorium. Właściciel wkleja go na stronie w `#ustawienia`, a strona tworzy link dla znajomych w postaci `…/#klucz=…`.
Każdy, kto ma ten link, może odczytać klucz i generować zdjęcia z jego środków, dlatego konto Google powinno być w trybie Prepay bez automatycznego doładowania.

## Prywatność i prawa

Zdjęcia i wyniki są tylko w przeglądarce gościa (IndexedDB) oraz, w chwili generowania, w Google. W repozytorium nie ma zdjęć prawdziwych użytkowników.
Zdjęcia produktów należą do sklepów Lancerto i Mohito. Publiczne udostępnienie wymaga ich zgody.
