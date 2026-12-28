# Przymierzalnia na zdjęciach

Prototyp: gość dodaje kilka swoich zdjęć i wybiera galerię, a strona od razu tworzy jego zdjęcia we wszystkich 22 stylizacjach, z cenami i linkami do sklepów (ok. 1,30 USD za galerię, 3 zdjęcia naraz).
Strona jest statyczna (GitHub Pages), bez budowania. Klucz Google i limity trzyma mały serwer na Cloudflare Workers.

- `index.html`: cała aplikacja. Zdjęcia wysyła do serwera (adres w stałej `SERWER`).
- `serwer/worker.js`: serwer. Dokłada tablicę ubrań i opis, woła Gemini API (`gemini-nano-banana-3`, 2:3, 1K) i odsyła wynik. 
- `opisy.json`: opisy ubrań dla serwera. Po zmianie w `stylizacje.js` uruchom `node serwer/opisy.cjs`; serwera nie trzeba wdrażać ponownie.
- `polecenie.txt`: polecenie dla AI (wierność twarzy i sylwetki). Zmiana działa po około 5 minutach od publikacji, bez wdrażania serwera.
- `stylizacje.js`: 22 damskie i 22 męskie stylizacji: rzeczy, ceny, adresy i opis dla generatora.
- `img/<id>-model.jpg`: stylizacja na wymyślonej osobie (AI). `img/<id>-rzeczy.jpg`: tablica ubrań dla generatora. `img/rzeczy.jpg`: miniatury (rząd = kolejność w `stylizacje.js`).

## Serwer

Worker w panelu Cloudflare (darmowy plan). Kod z `serwer/worker.js` wkleja się w edytorze; zmiana pliku w repozytorium sama go nie wdraża.

- Sekret `GOOGLE_KEY`: klucz z Google AI Studio. **Nigdy** w repozytorium.
- Baza D1 podpięta jako `DB`: liczniki dzienne, tabela tworzy się sama.
- `LIMIT_DZIEN` (domyślnie 110) i `LIMIT_OSOBA` (domyślnie 60, na adres IP): opcjonalne zmienne. Nieudane próby nie liczą się do limitu.

Serwer przyjmuje zapytania tylko ze strony na GitHub Pages i tylko dla stylizacji z listy. Nagłówek Origin da się podrobić, więc o koszt dba limit i Prepay bez automatycznego doładowania.

## Prywatność i prawa

Zdjęcia i wyniki są tylko w przeglądarce gościa (IndexedDB) oraz, w chwili generowania, przechodzą przez serwer (nie zapisuje ich) do Google. W bazie są tylko liczniki ze skrótem adresu IP, kasowane następnego dnia. W repozytorium nie ma zdjęć prawdziwych użytkowników.
Zdjęcia produktów należą do sklepów Lancerto, Mohito, Reserved i Cropp. Publiczne udostępnienie wymaga ich zgody.
