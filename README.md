# Rizon Suriname — website

Nederlandstalige, responsive landingspagina geïnspireerd op de inhoudsstructuur van https://www.getrizon.com/ en aangepast voor Rizon Suriname.

## WhatsApp-nummer instellen

1. Open `script.js`.
2. Zoek bovenaan: `const WHATSAPP_NUMBER = "5978419271";`
3. Vervang `597XXXXXXXX` door het echte WhatsApp-nummer in internationaal formaat, alleen cijfers. Voor Suriname begint het nummer met `597`.
4. Sla `script.js` op en upload de bestanden opnieuw. Alle knoppen die naar WhatsApp verwijzen gebruiken automatisch dit nummer en een vooraf ingevuld bericht.

Het WhatsApp-nummer is al ingesteld op +597 841 9271. Alle knoppen met de klasse `.wa-link` gebruiken dit nummer automatisch met een vooraf ingevuld bericht.

## Publiceren

Deze site is statisch en kan worden gehost op GitHub Pages, Netlify of een gewone webhost. Upload de volledige mapstructuur; laat `assets/`, `index.html`, `styles.css` en `script.js` bij elkaar.

## Belangrijke inhoudelijke notities

- Productbeschrijvingen en wereldwijde cijfers zijn vertaald of samengevat vanaf de officiële Rizon-homepage.
- Claims over 122+ landen, 500K+ gebruikers en 100M+ acceptatiepunten zijn aangeduid als wereldwijde cijfers van Rizon; ze zijn niet gepresenteerd als uitsluitend Surinaamse cijfers.
- De pagina vermeldt herhaaldelijk dat beschikbaarheid, geschiktheid, kosten en functies per land en aanbieder kunnen verschillen.
- De juridische sectie vat de platform-, wallet-, derde-dienstverlener-, risico- en geografische bepalingen van de officiële website in het Nederlands samen. Laat deze tekst vóór publicatie juridisch controleren.
- De WhatsApp-CTA’s zijn ingesteld op +597 841 9271. Controleer het nummer nog één keer voordat de website live gaat.
- Het Rizon-logo in `assets/rizon-mark.webp` is gebaseerd op het door de gebruiker aangeleverde logo.
