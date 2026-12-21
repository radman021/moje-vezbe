# Moje vežbe

Lični dnevnik vežbi sa dva ekrana, „Danas“ i „Istorija“. Na ekranu „Danas“ otvori **Nedeljni raspored**, izaberi Dan 1, Dan 2 ili odmor za svaki dan i sačuvaj. Vežbe za pauze dostupne su svakog dana.

U „Istoriji“ dodirni datum da označiš ili poništiš trening i pauze. Na dan odmora možeš da upišeš trening koji si ipak uradio. Evidencija se čuva u pregledaču ili instaliranoj aplikaciji na uređaju na kom je uneta. Brisanje podataka aplikacije ili sajta briše evidenciju.

## Lokalno pokretanje

Iz direktorijuma projekta pokreni:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Otvori http://localhost:8000. Koristi istu adresu i port da bi pregledač koristio istu evidenciju.

## GitHub Pages

1. Dodaj datoteke projekta u koren GitHub repozitorijuma na grani `main`.
2. U **Settings → Pages** izaberi **Deploy from a branch**, zatim **main** i **/(root)**, pa sačuvaj.
3. Kad se objava završi, otvori HTTPS adresu koju GitHub prikaže u podešavanjima za Pages.

Na Androidu u Chrome meniju izaberi **Instaliraj aplikaciju** ili **Dodaj na početni ekran**. Na iPhone-u u Safariju otvori meni za deljenje, izaberi **Dodaj na početni ekran** i uključi **Open as Web App** ako je opcija prikazana. Prvu posetu obavi uz internet. Kada se datoteke sačuvaju za rad van mreže, aplikaciju možeš da koristiš i bez interneta.

## Konfiguracija

`config.js` sadrži vežbe i podrazumevani nedeljni raspored, od ponedeljka do nedelje. Vrednosti rasporeda su `day1`, `day2`, `rest` ili `null` za dan bez podešavanja. Raspored sačuvan u aplikaciji ima prednost nad podrazumevanim. Završeni treninzi pamte grupu koja je upisana, dok se za datume bez evidentiranog treninga prikazuje važeći nedeljni raspored.

Za svaku objavljenu izmenu datoteka aplikacije povećaj verziju keša u `service-worker.js`. Ako je aplikacija otvorena tokom objave, zatvori sve njene kartice i prozore pa je ponovo otvori da bi se novija verzija aktivirala.
