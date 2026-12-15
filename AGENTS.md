# Antigravity Project Richtlijnen & UI Voorkeuren

Deze richtlijnen gelden voor alle huidige en toekomstige aanpassingen en applicaties in deze repository.

## 1. UI & Design Standaard: "Smooth, Donker & Nooit Lomp of Wit Vierkant"
- **Geen grote witte of vierkante blokken:** Gebruik nooit standaard witte vierkante tooltips, popups of lompe kaders die de kaart of satellietbeelden blokkeren.
- **Altijd "smooth" en afgerond:**
  - Badges, labels en tooltips hebben altijd afgeronde pil-vormen (`border-radius: 999px` of subtiel afgeronde hoeken `10px - 16px`).
  - Gebruik donkere glas-esthetiek (glassmorphism met `rgba(9, 14, 26, 0.88)` tot `0.94`, `backdrop-filter: blur()`, subtiele borders).
- **Smartphone-optimalisatie:**
  - Op mobiel (schermen $\le$ 680px) moeten labels en knoppen compact, strak en subtiel zijn (`0.64rem - 0.72rem`).
  - Kaartoverlays mogen het zicht op de satellietsporen, wissels en treinen nooit onnodig bedekken.
  - Vaste elementen moeten vloeiend meeschalen zonder overflow of afsnijding.

## 2. Real-time Beweging, Animatie & Telemetrie
- Treinen en bewegende objecten bewegen altijd vloeiend (60 FPS continue interpolatie/dead-reckoning).
- Geen schokken, haperingen of plotselinge sprongen bij binnenkomende telemetrie-updates.
- Toon altijd duidelijke richtingaanduidingen (zowel voorwaarts als tegemoetkomend/tegentreinen).
- **Nooit 0 km/u bij rijdende treinen:** Rijdende treinen op het open baanvak mogen NOOIT op 0 km/u of 'Stilstaand' blijven staan. Als een bronfeed (zoals bij Arriva, Blauwnet, Keolis of regionale vervoerders) geen expliciete `@ km/h` string doorgeeft, moet de snelheid altijd automatisch berekend worden via opeenvolgende GPS-deltaposities of realistische baansnelheid op het baanvak.
- Treinen die daadwerkelijk stilstaan op een station (< 400m van het perron) tonen 0 km/u ('Halterend').

## 3. Helpfile & Documentatie Standaard
- Bouw in elke applicatie altijd een direct toegankelijke Help-modal (`💡 Help`) zoals in `vroonphoto`.
- De featurelijst in de Help-modal moet dynamisch gesynchroniseerd zijn met `version.json` via het build-script (`build.py`), zodat de documentatie na elke build automatisch 100% actueel is met een `✓ Altijd Actueel` badge.

## 4. Deployment & GitHub Online Standaard: Alleen Online via GitHub
- **Niet meer lokaal, alleen online via GitHub:** Alle huidige en nieuw te bouwen apps worden niet meer lokaal gedraaid of getest, maar direct en exclusief online gepubliceerd via GitHub (GitHub Pages en GitHub Actions CI/CD).
- **Directe automatische uitrol:** Elke wijziging wordt direct vastgelegd in Git en gepusht naar de `main` branch op GitHub, waarna de online build-pipeline (`.github/workflows/deploy.yml`) de nieuwste versie direct live zet.
- **Live online URL's:** De gebruiker gebruikt en opent apps altijd direct via de online GitHub Pages URL (bv. `https://petervroon-tech.github.io/treinen/`), nooit via lokale `localhost` poorten.
- **Automatische live update:** Apps controleren via `version.json` periodiek of er online op GitHub een nieuwere build beschikbaar is en verversen direct automatisch zonder dat de gebruiker lokaal iets hoeft te doen.

## 5. Volledige Responsiviteit & Proporties (Laptops, iPads & Smartphones)
- **Laptops & Desktops ($\ge$ 1024px):**
  - Standaard optimale side-by-side (split) indeling: links het compacte controle- of stationspaneel (`clamp(380px, 30vw, 460px)`), rechts het interactieve werkgebied of de satellietkaart (`flex: 1`).
  - Geen onnodig verborgen kaarten of panelen op brede schermen. Volledig scherm voor kaart of lijst blijft beschikbaar met 1 klik op de wisselknop (`🛰️ Alleen Kaart` / `📋 Treinen`).
  - Zwevende HUD's en statusbalken zweven elegant gecentreerd boven de onderbalk met veilige marges, nooit half van het scherm afgekapt.
- **iPads & Tablets (681px - 1023px):**
  - Optimale verhoudingen in zowel **portrait** als **landscape**.
  - De header schakelt bij schermen $\le$ 1100px soepel om naar een 2-laags indeling (boven: merk + trajectkiezer; onder: bedieningsknoppen) zodat alle 10 actieknoppen comfortabel bereikbaar blijven zonder te worden samengedrukt of buiten het scherm te vallen.
  - Vloeiend horizontaal scrollen (`-webkit-overflow-scrolling: touch`) zonder storende scrollbars voor knoppenstroken.
- **Smartphones ($\le$ 680px):**
  - Schermvullende weergave (100% per actieve modus) met snelle 1-tap wisselknop.
  - Modals schakelen automatisch over naar touch-vriendelijke bottom sheets met veilige marges (`env(safe-area-inset-bottom)`).
  - Geen enkele horizontale overflow of afgekipte popups; knoppen en lettergroottes schalen strak mee (`0.65rem - 0.78rem`).

## 6. Mobile & Tablet Conventies: Single-Focus Intent ("Keep It Simple & Sweet - KISS")
- **Mobile-friendly single-focus intent i.p.v. desktop-metaforen:**
  - Structureer schermen rondom één duidelijke primaire focus per view. Voorkom overvolle schermen met tientallen gelijktijdige controls.
  - Houd het simpel, doelgericht en intuïtief: "Keep it Simple and Sweet (KISS)".
- **Directe Feedback op Knoppen & Acties (Click/Tick & Status):**
  - Laat de gebruiker bij elke actie of knopklik direct zien wat het resultaat is via een subtiele badge, tick of status-indicator:
    - *Gelukt:* "✓ 8 treinen gevonden" of "✓ Traject geactiveerd".
    - *Fout:* Duidelijke, behulpzame toelichting waarom iets niet lukt.
    - *Aantal:* Toon altijd het aantal verkregen resultaten na een zoek- of filteractie.
- **Volledige Leesbaarheid & Touch Scroll:**
  - Knoppen en teksten zijn altijd helder, contrastrijk en geheel leesbaar zonder afkapping van essentiële gegevens.
  - Makkelijk en natuurlijk verticaal scrollen in containers (`-webkit-overflow-scrolling: touch; overscroll-behavior: contain`).
- **Datavalidatie & Bronvermelding in de UI:**
  - Toon altijd transparant waar gegevens vandaan komen (bv. "📍 GPS Satelliet (±4m)", "🚆 Live NDOV Loket telemetrie", "🎙️ Web Speech API / TTS", "⛽ Actuele brandstofprijzen").
  - Dit valideert de getoonde data en versterkt het gebruikersvertrouwen.
- **Postcode & Plaatsnaam Combinatie (Brandstof & Locatie):**
  - Toon bij postcodes altijd direct de bijbehorende plaatsnaam (bijv. "3511 Utrecht" i.p.v. alleen een kale postcode). Zowel bij invoer, zoekherkenning als stationskaarten.

## 7. Alleen de Buitenkant (UI) Online — Geen Code voor Gebruikers
- **Altijd de echte gebruikersinterface ("buitenkant") tonen:**
  - Elke online app verschijnt en opent uitsluitend als de afgewerkte gebruikersinterface (via GitHub Pages, bv. `https://petervroon-tech.github.io/treinen/`), nooit als broncode, bestandsstructuur, README of GitHub-codepagina (`github.com/...`).
  - Controleer bij oplevering dat de live URL direct de visuele app (`index.html`) toont zoals eindgebruikers die zien en bedienen.
- **Geen code, sleutels of technische details in beeld:**
  - Laat in de online UI nooit broncode, JSON/debug-dumps, API-sleutels of technische configuratie zien aan bezoekers.
  - Geheime sleutels (zoals API-keys) staan altijd server-side (bijv. Cloudflare Worker Secrets) en worden nooit zichtbaar of kopieerbaar aangeboden aan andere gebruikers.
- **Alleen live app-URL delen:**
  - Deel en open voor de gebruiker altijd de directe live UI-link van GitHub Pages, zodat direct de buitenkant van de app verschijnt.

## 8. Automatische Regressie- & Kwaliteitscontrole
- **Elke build controleert automatisch alle randvoorwaarden (`build.py`):**
  - `verify_js_syntax()` en `verify_regression_guards()` draaien bij elke build en in GitHub Actions vóórdat er iets live gaat.
  - Treinposities, eerstvolgend/vorig station en trajectnamen moeten altijd fysiek kloppen met de actuele GPS-positie van de trein (nooit blind een verouderd tussenstation tonen dat tientallen kilometers verderop ligt).
  - Telefoon-GPS snelheden mogen nooit kunstmatig worden afgekapt onder de echte baansnelheid (ook niet op HSL/ICNG boven 160 km/u).

## 9. Alleen Harde Feiten — Nooit Gokken
- **Geen aannames of gokwerk in data en UI:**
  - Toon uitsluitend gegevens die gebaseerd zijn op **harde, geverifieerde feiten** (echte GPS-metingen, officiële NS-API / NDOV-telemetrie of een expliciete keuze van de gebruiker).
  - Als een apparaat geen betrouwbare GPS heeft (zoals een laptop op Wi-Fi/IP), gok dan **nooit** automatisch een trein, bestemming, richting of traject — vraag of laat de gebruiker zelf kiezen.
  - Verzin nooit nepdata, geschatte tussenstations of aannames bij ontbrekende velden: als iets niet met zekerheid bekend is, toon het niet of meld eerlijk dat het onbekend is.








