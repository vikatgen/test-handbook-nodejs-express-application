# Töötuba: broneerimise API testimine

## Eesmärk ja eeldused

Õpid tõendama API ärireeglite toimimist Vitesti ühiktestide ning Supertesti integratsioonitestidega. API on valmis; sinu ülesanne on kirjutada testid, mis tuvastaksid ka vigase käitumise.

Eeldame JavaScripti asünkroonsete funktsioonide, HTTP ja lihtsate TypeScripti tüüpide tundmist. Soovituslik maht: 3 × 45 minutit; samaaegsuse testid on edasijõudnute laiendus. Keskkonna seadistus on [README-s](README.md).

```bash
npm run migrate:test
npm test
```

Alguses läbib kaks valmis näidet ning 46 `it()` ülesannet ebaõnnestuvad tahtlikult teatega „Test on kirjutamata”. See on oodatud algseis: õpilane muudab ülesanded ükshaaval sisulisteks läbivateks testideks. Rakenduse ärireeglid on juba teostatud.

## 1. Jälgi päringu teekonda

Käivita `npm run dev` ja loo Swaggeris (`http://localhost:3000/docs/`) kasutaja, töötuba ning broneering. Proovi sama broneeringut uuesti.

Jälgi koodi kaustas `src/modules/bookings/`: `interface/bookingRoutes.ts` → `interface/BookingController.ts` → `application/BookingService.ts` → `infrastructure/PrismaBookingRepository.ts`. Sõltuvused seob `src/composition/container.ts`.

Selgita, miks teenus ei vaja HTTP päringuobjekti ega Prisma klienti.

## 2. Ühiktestid: ärireeglid ilma andmebaasita

Alusta valmis näitest `tests/unit/bookingService.test.ts`. Säilita `beforeEach` sees värsked, portide järgi tüübitud mockid. Kasuta Vitesti nimelisi importe ja `vi.fn()` funktsioone. Vali üks `it()` test ja asenda selle `expect.fail(...)` rida päris testi teostusega, järgides Arrange–Act–Assert struktuuri. Iga testi kommentaar kirjeldab vajalikku kontrolli. Ainult vearea kustutamine jätaks tühja testi, mis ei tõenda midagi.

`BookingService` saab neli sõltuvust: broneeringute repository, töötoa otsing, kasutaja otsing ja transaktsiooniport. Näite transaktsioonimock käivitab callback'i mock-repositoryga: ühiktest ei vaja lukustamiseks PostgreSQL-i. Lukustuse tegelikku toimimist kontrollitakse integratsioonitestis.

Kirjuta testid:

1. Olematu töötuba → `WORKSHOP_NOT_FOUND`; olematu kasutaja → `USER_NOT_FOUND`.
2. Täis töötuba → `WORKSHOP_FULL`; loomismeetodit ei kutsuta.
3. Olemasolev broneering → `ALREADY_BOOKED`, ka täis töötoa korral.
4. Õnnestunud broneering edastab õiged `userId` ja `workshopId` väärtused.
5. `UserService`: kasutaja loomine, puuduv nimi/email, vigane email, normaliseerimine ja duplikaat.
6. `WorkshopService`: töötoa loomine, puuduv pealkiri ja vigane mahutavus. Lisa ka broneeringute arvu mock, mida konstruktor vajab.

Kontrolli veakoodi näiteks `rejects.toMatchObject({ code: "WORKSHOP_FULL" })` abil. Veateate sõnastus pole API stabiilne leping.

```bash
npm run test:unit
npm test -- tests/unit/bookingService.test.ts
npm test -- tests/unit/userService.test.ts -t "loob kasutaja edukalt"
```

## 3. Integratsioonitestid: HTTP ja päris testiandmebaas

Valmis näide on `tests/integration/health.test.ts`. Täida `users.test.ts`, `workshops.test.ts` ja `bookings.test.ts` ülesanded. Kasuta `import { testApp as app } from "../helpers/testApp.js"` ning `beforeEach(resetDb)`; abifail käivitab ja sulgeb testi HTTP-serveri automaatselt. See seob serveri aadressiga `127.0.0.1`, et vältida teiste kohalike teenustega pordikonflikte.

| Ressurss | Kontrollitav käitumine |
|---|---|
| Kasutajad | Loomine 201; vigane email 400 `INVALID_EMAIL`; sama email sõltumata tõstust 409 `EMAIL_ALREADY_EXISTS`; nimekiri ja üksikkirje |
| Töötoad | Loomine 201; mahutavus `0`, negatiivne, murdarv, string, `null` või puuduv → 400 `INVALID_CAPACITY`; nimekirjas ja üksikkirjel õige `availableSpots` |
| Broneeringud | Loomine 201; olematu töötuba/kasutaja 404; täis töötuba või duplikaat 409; nimekiri ja üksikkirje; `userId` järgi filtreerimine |
| ID-d | Vigased ID-d, sh `0`, `-1`, `abc` ja murdarv → 400 `INVALID_ID`; korrektne, kuid puuduv ID → vastava ressursi 404 kood |
| Veavastused | `{ error: { code, message } }`; kontrolli staatust ja `error.code` koos |

Topeltbroneeringu testi esimene broneering peab päriselt õnnestuma: kontrolli selle `201` vastust. Ära kasuta `capacity: 0`, sest see on vigane sisend. Täis töötoa jaoks loo üks koht ja täida see enne teise kasutaja katset.

```bash
npm test -- tests/integration
npm run typecheck
```

## 4. Laiendus: samaaegsed päringud

Loo kaks erinevat kasutajat ja ühe kohaga töötuba. Saada kaks broneerimispäringut `Promise.all` abil.

Kontrolli kõiki kolme tulemust: staatused on järjestusest sõltumatult `[201, 409]`, keeldumise kood on `WORKSHOP_FULL` ning andmebaasi jõudis ainult üks broneering. Õnnestuva kasutaja järjekord pole määratud.

Integratsioonitestide failid peavad jääma järjestikku käivitatuks; ühe testi sees olevad paralleelsed päringud on tahtlikud.

## Hindamine ja valmisolek

| Tase | Tõend |
|---|---|
| Baas | Kasutaja ja broneeringu õnnestumise ning vähemalt ühe veajuhtumi test; testiandmed puhastatakse |
| Kesk | Kõigi kolme teenuse ühiktestid; GET-päringud ja valideerimisvead; stabiilsete veakoodide kontroll |
| Edasijõudnud | Mock-kutsete kontroll ja samaaegsuse test koos salvestatud tulemuse kontrolliga |

Valitud taseme testid peavad läbima ja `npm run typecheck` peab olema veatu. Põhjenda vähemalt ühe testi puhul, millise rakendusvea see avastaks. Ära kasuta ülesande läbimiseks tühja testi, `.skip()`-i ega `.todo()`-d. Läbiv test peab tegevuse päriselt käivitama ja oodatavat tulemust kontrollima.

<details><summary>Vihje: test läbib vale põhjuse tõttu</summary>
Kontrolli ettevalmistavate POST-päringute staatuseid. Kui esimene broneering ebaõnnestus, ei kontrolli teine päring topeltbroneeringut. Sama HTTP staatus võib tähendada mitut erinevat äriviga.
</details>

Mõtesta: miks ühiktesti transaktsioonimock ei tõenda andmebaasiluku toimimist? Miks ei tohi üks testifail puhastada teise poolelioleva testi andmeid?
