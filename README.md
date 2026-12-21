# Cyber Incident Tracker

[Åbn den deployede frontend](https://cit.antwi.dk/)

Cyber Incident Tracker (CIT) er en webapp til at registrere og følge sikkerhedshændelser i en virksomhed. Brugere kan oprette en konto, logge ind og se, oprette eller redigere hændelser. Administratorer kan også slette hændelser.

Frontenden bruger React, React Router og CSS Modules. Den kommunikerer med CIT-backenden via et REST-API og bruger JWT til login og beskyttede API-kald.

## Kør lokalt

Start CIT-backenden på port `7070`. Kør derefter i frontendens projektmappe:

```bash
npm ci
npm run dev
```

Åbn [http://localhost:5173](http://localhost:5173) i browseren.

## Tjek projektet

```bash
npm run lint
npm run build
```
