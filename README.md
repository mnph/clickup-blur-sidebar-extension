# 🔒 ClickUp Privacy Guard

> Chroń swoją prywatność podczas udostępniania ekranu, selektywnie ukrywając wrażliwe informacje w ClickUp.

## 🎯 Problem

Podczas udostępniania ekranu w trakcie rozmów z klientami, spotkań zespołowych lub nagrywania, ClickUp wyświetla **wszystkie informacje o Twoim workspace**, w tym:

- **Przestrzenie (Spaces)** z poufnymi nazwami projektów, tożsamościami klientów i wewnętrznymi kodenazwami
- **Kanały czatu (Chat Channels)** i wiadomości bezpośrednie, które mogą zawierać wrażliwe rozmowy
- Strukturę workspace'a, która ujawnia całą organizację Twojej pracy

To stwarza **ryzyko dla prywatności i bezpieczeństwa** przy każdym udostępnianiu ekranu w ClickUp.

**ClickUp Privacy Guard** rozwiązuje ten problem, dając Ci natychmiastową, niezależną kontrolę nad tym, co pozostaje widoczne, a co zostaje ukryte.

---

## ✨ Funkcjonalności

### 🎛️ **Podwójna Kontrola Prywatności**
- **Rozmycie Listy Przestrzeni**: Stosuje efekt wizualnego rozmycia na bocznym panelu Przestrzeni, czyniąc nazwy projektów nieczytelne
- **Ukrycie Sekcji Kanałów i Czatu**: Całkowicie ukrywa listę Kanałów i Wiadomości Bezpośrednich w panelu czatu

### 🔄 **Synchronizacja w Czasie Rzeczywistym między Kartami**
- Przełącz ustawienia prywatności raz, a zastosują się one do **wszystkich otwartych kart ClickUp** natychmiastowo
- Otwieraj nowe karty ClickUp z już aktywnymi ustawieniami prywatności
- Ustawienia zachowują się między sesjami przeglądarki

### 🛡️ **Funkcje Bezpieczeństwa**
- Podwójna warstwa ochrony: wizualne rozmycie + przezroczystość tekstu dla Przestrzeni
- Brak zbierania danych lub zapytań do zewnętrznych serwerów
- Całe przetwarzanie odbywa się lokalnie w przeglądarce
- Kod open-source z możliwością audytu

---


## 📦 Instalacja

### Krok 1: Pobierz Rozszerzenie

**Opcja A: Klonowanie przez Git**

git clone https://github.com/TWOJA-NAZWA-UŻYTKOWNIKA/clickup-privacy-guard.git
cd clickup-privacy-guard

**Opcja B: Pobierz ZIP**
1. Kliknij zielony przycisk **Code** w tym repozytorium
2. Wybierz **Download ZIP**
3. Rozpakuj plik ZIP do folderu na swoim komputerze

### Krok 2: Zainstaluj w Chrome

1. Otwórz **Google Chrome** (lub dowolną przeglądarkę opartą na Chromium, jak Edge czy Brave)

2. Przejdź do strony Rozszerzeń:
   - Wpisz `chrome://extensions` w pasku adresu, **LUB**
   - Kliknij menu trzech kropek (⋮) → **Więcej narzędzi** → **Rozszerzenia**

3. **Włącz Tryb Dewelopera**:
   - Przełącz przełącznik w **prawym górnym rogu** strony Rozszerzeń

4. **Załaduj Rozszerzenie**:
   - Kliknij przycisk **Załaduj rozpakowane** (w lewym górnym rogu)
   - Wybierz folder zawierający plik `manifest.json`
   - Ikona rozszerzenia powinna pojawić się na pasku narzędzi

5. **Przypnij Rozszerzenie** (Opcjonalnie):
   - Kliknij ikonę puzzla (🧩) na pasku narzędzi Chrome
   - Znajdź "ClickUp Privacy Guard"
   - Kliknij ikonę pinezki, aby zachować widoczność

---

## 🚀 Jak Używać

### Popup Rozszerzenia (Zalecane przy Pierwszym Użyciu)

1. Przejdź do `app.clickup.com` w przeglądarce
2. Kliknij ikonę **ClickUp Privacy Guard** na pasku narzędzi
3. Użyj przełączników do kontroli:
   - **Blur Spaces**: Rozmywa listę Przestrzeni w głównym panelu bocznym
   - **Hide Channels**: Ukrywa sekcję Kanałów/Wiadomości w panelu czatu

---

## 🎬 Scenariusze Użycia

### Przed Udostępnieniem Ekranu
1. Otwórz ClickUp.
2. Włącz funkcjonalności, na których Ci zależy.
3. Rozpocznij udostępnianie ekranu.
4. Twoje wrażliwe informacje są teraz chronione.

### Podczas Prezentacji
- Szybko przełączaj prywatność używając skrótów klawiszowych
- Pokaż konkretne Przestrzenie przez chwilowe wyłączenie rozmycia (klawisz `B`)
- Włącz ochronę ponownie natychmiastowo

### Przy Nagrywaniu
- Włącz tryby prywatności przed rozpoczęciem nagrywania
- Twoje tutoriale/filmy demonstracyjne nie ujawnią poufnych nazw projektów
- Zachowaj profesjonalizm bez konieczności ręcznej edycji

---

## 🛠️ Dostosowanie

### Dostosuj Intensywność Rozmycia

Edytuj `styles.css` i zmodyfikuj zmienną CSS:

:root {
--privacy-blur-radius: 8px; /* Zmień tę wartość (np. 12px dla silniejszego rozmycia) */
}

text

### Zmień Skróty Klawiszowe

Edytuj `manifest.json` w sekcji `commands`, aby dostosować swoje skróty.

---

## 🐛 Rozwiązywanie Problemów

### Rozszerzenie nie działa po instalacji
- **Rozwiązanie**: Odśwież stronę ClickUp (`Ctrl+R` lub `Cmd+R`)

### Ustawienia prywatności nie synchronizują się między kartami
- **Rozwiązanie**: Upewnij się, że używasz najnowszej wersji (v3.0+). Sprawdź, czy Tryb Dewelopera jest nadal włączony w `chrome://extensions`

### Rozmycie nie działa na Przestrzeniach
- **Rozwiązanie**: ClickUp mógł zaktualizować swój interfejs. Otwórz zgłoszenie na GitHub ze screenshotem, a zaktualizujemy selektory

### Skróty klawiszowe nie działają
- **Rozwiązanie**: 
  - Szybkie klawisze (`B`, `C`) działają tylko gdy **nie** piszesz w polu tekstowym
  - Globalne skróty (`Ctrl+Shift+S/C`) mogą kolidować z innymi rozszerzeniami. Zmień je w `chrome://extensions/shortcuts`

---

## 🤝 Współpraca

Wkład w projekt jest mile widziany! Jeśli napotkasz błędy lub masz pomysły na nowe funkcje:

1. Otwórz zgłoszenie (issue) opisujące problem/funkcję
2. Zrób fork repozytorium
3. Utwórz branch z funkcją (`git checkout -b feature/niesamowita-funkcja`)
4. Zatwierdź swoje zmiany (`git commit -m 'Dodaj niesamowitą funkcję'`)
5. Wypchnij do brancha (`git push origin feature/niesamowita-funkcja`)
6. Otwórz Pull Request

---

## 📄 Licencja

Ten projekt jest licencjonowany na **licencji MIT** - zobacz plik [LICENSE](LICENSE) po szczegóły.

