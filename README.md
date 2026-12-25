# Przymierzalnia na zdjęciach

Prototyp: gość dodaje kilka swoich zdjęć i wybiera galerię, a strona od razu tworzy jego zdjęcia we wszystkich 12 stylizacjach, z cenami i linkami do sklepów (ok. 0,70 USD za galerię, 3 zdjęcia naraz).
Strona jest w całości statyczna (GitHub Pages), bez serwera i bez budowania.

- `index.html`: cała aplikacja. Zdjęcia wysyła prosto z przeglądarki do Gemini API (model `gemini-nano-banana-3`, 2:3, 2K).
- `stylizacje.js`: 12 damskich i 12 męskich stylizacji: rzeczy, ceny, adresy i opis dla generatora.
- `img/<id>-model.jpg`: stylizacja na wymyślonej osobie (AI). `img/<id>-rzeczy.jpg`: tablica ubrań dla generatora. `img/rzeczy.jpg`: miniatury (rząd = kolejność w `stylizacje.js`).

## Klucz

Jawnego klucza ani hasła **nie wolno** zapisywać w repozytorium. Właściciel wkleja klucz na stronie w `#ustawienia`, a strona losuje hasło i szyfruje nim klucz (AES-GCM, PBKDF2 600 000). Zaszyfrowany tekst trafia do `klucz.js`, a gość wpisuje hasło raz.
Każdy, kto zna hasło, może odczytać klucz i generować zdjęcia z jego środków, dlatego konto Google powinno być w trybie Prepay bez automatycznego doładowania. Dostęp odbiera usunięcie klucza w Google AI Studio.

## Prywatność i prawa

Zdjęcia i wyniki są tylko w przeglądarce gościa (IndexedDB) oraz, w chwili generowania, w Google. W repozytorium nie ma zdjęć prawdziwych użytkowników.
Zdjęcia produktów należą do sklepów Lancerto i Mohito. Publiczne udostępnienie wymaga ich zgody.
