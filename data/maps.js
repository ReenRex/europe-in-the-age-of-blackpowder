/* ============================================================
   THE MAP LIST
   Every historical map on the site goes in here, one entry each.

   To add a map, copy this block, paste it inside the [ ] below,
   and fill it in:

   - country: the 3-letter code of the present-day country it shows
              (list of codes at the bottom of this file).
              For a map covering several countries, list them all:
              country: ["CZE", "SVK", "AUT"],
   - year:    a number, e.g. 1720. For an approximate date you can
              write it in quotes, e.g. "c. 1720"; it is still sorted by 1720.
   - title:   the map's title, in quotes.
   - link:    the full web address of the map, in quotes.
   - by, source: optional. Delete those lines if you don't need them.

   Keep the comma after each closing } and the quotes around text.
   Order doesn't matter: each country's list is sorted by year automatically.
   ============================================================ */

window.MAPS = [

  /* ---- Your maps go below this line ---- */

  {
    country: "CZE",
    year: "1764-68; revised 1780-83",
    title: "1st Military Survey – Bohemia",
    link: "https://geolab.cz/en/old-maps/1vm-ce",
    scale: "1:28,800"
  },

  {
    country: "CZE",
    year: "1764-68; revised 1780-83",
    title: "1st Military Survey – Moravia",
    link: "https://geolab.cz/en/old-maps/1vm-mo",
    scale: "1:28,800"
  },

  {
    country: ["CZE", "POL"],
    year: "1764-68; revised 1780-83",
    title: "1st Military Survey – Silesia",
    link: "https://geolab.cz/en/old-maps/1vm-sl",
    scale: "1:28,800"
  },

  {
    country: "CZE",
    year: "1836-52",
    title: "2nd Military Survey – Bohemia",
    link: "https://geolab.cz/en/old-maps/2vm-ce",
    scale: "1:28,800"
  },

  {
    country: "CZE",
    year: "1836-52",
    title: "2nd Military Survey – Moravia",
    link: "https://geolab.cz/en/old-maps/2vm-mo",
    scale: "1:28,800"
  },

  {
    country: "CZE",
    year: "1876-78",
    title: "3rd Military Survey – Bohemia",
    link: "https://geolab.cz/en/old-maps/3vm-25",
    scale: "1:25,000"
  },   

  {
    country: ["CZE", "SVK", "UKR"],
    year: "1876-80",
    title: "3rd Military Survey – Czechoslovakia",
    link: "https://geolab.cz/en/old-maps/3vm-75",
    scale: "1:75,000"
  },   
  /* ---- Your maps go above this line ---- */

];

/* Country codes (Europe and neighbours):
   ALB Albania          AND Andorra          ARM Armenia          AUT Austria
   AZE Azerbaijan       BLR Belarus          BEL Belgium          BIH Bosnia and Herzegovina
   BGR Bulgaria         HRV Croatia          CYP Cyprus           CZE Czechia
   DNK Denmark          EST Estonia          FIN Finland          FRA France
   GEO Georgia          DEU Germany          GRC Greece           HUN Hungary
   ISL Iceland          IRL Ireland          ITA Italy            KOS Kosovo
   LVA Latvia           LIE Liechtenstein    LTU Lithuania        LUX Luxembourg
   MLT Malta            MDA Moldova          MCO Monaco           MNE Montenegro
   NLD Netherlands      MKD North Macedonia  NOR Norway           POL Poland
   PRT Portugal         ROU Romania          RUS Russia           SMR San Marino
   SRB Serbia           SVK Slovakia         SVN Slovenia         ESP Spain
   SWE Sweden           CHE Switzerland      TUR Turkey           UKR Ukraine
   GBR United Kingdom   VAT Vatican City
*/
