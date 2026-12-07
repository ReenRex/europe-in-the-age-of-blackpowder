/* ============================================================
   THE MAP LIST
   Every historical map on the site goes in here, one entry each.

   To add a map, copy this block, paste it between the two
   "Your maps go ..." lines further down, and fill it in:

    {
      country: "CZE",
      year: 1720,
      title: "Title of the map",
      link: "https://...",
      scale: "1:500,000",
      area: "Bohemia"
    },

   - country: the 3-letter code of the present-day country it shows
              (list of codes at the bottom of this file).
              For a map covering several countries, list them all:
              country: ["CZE", "SVK", "AUT"],
   - year:    a number, e.g. 1720. Anything more complicated goes in
              quotes, e.g. "c. 1720" or "1764-68; revised 1780-83";
              it is sorted by the first year in it.
   - title:   the map's title, in quotes.
   - link:    the full web address of the map, in quotes.
   - scale, by, source: optional. Delete those lines if you don't need them.
   - area:    optional. The area the map covers, outlined on the map when
              someone points at the map in the list. Either:
                - the name of an area from data/areas.js, e.g. "Bohemia", or
                - a line copied from the area picker page (area-picker.html
                  on your site), where you draw the area yourself.

   Keep the comma after each closing } and the quotes around text.
   Anything between slash-star and star-slash (like this note) is ignored
   by the site, so never put a map inside one.
   Order doesn't matter: each country's list is sorted by year automatically.
   ============================================================ */

window.MAPS = [

  /* ---- Your maps go below this line ---- */

  {
    country: ["BEL", "LUX", "NLD", "DEU"],
    year: "1771-78",
    title: "Ferraris Map – Cabinet Map of the Austrian Netherlands",
    link: "https://commons.wikimedia.org/wiki/Category:Full_size_Ferraris_maps_of_Belgium",
    scale: "1:11,520",
    area: "Austrian Netherlands and Liège"
  },
   
  {
    country: "CZE",
    year: "1764-68; revised 1780-83",
    title: "1st Military Survey – Bohemia",
    link: "https://geolab.cz/en/old-maps/1vm-ce",
    scale: "1:28,800",
    area: "Bohemia"
  },

  {
    country: "CZE",
    year: "1764-68; revised 1780-83",
    title: "1st Military Survey – Moravia",
    link: "https://geolab.cz/en/old-maps/1vm-mo",
    scale: "1:28,800",
    area: "Moravia"
  },
   
 {
    country: ["CZE", "POL"],
    year: "1764-68; revised 1780-83",
    title: "1st Military Survey – Silesia",
    link: "https://geolab.cz/en/old-maps/1vm-sl",
    scale: "1:28,800",
    area: "Silesia"
  },
   
  {
    country: "CZE",
    year: "1836-52",
    title: "2nd Military Survey – Bohemia",
    link: "https://geolab.cz/en/old-maps/2vm-ce",
    scale: "1:28,800",
    area: "Bohemia"
  },

  {
    country: "CZE",
    year: "1836-52",
    title: "2nd Military Survey – Moravia",
    link: "https://geolab.cz/en/old-maps/2vm-mo",
    scale: "1:28,800",
    area: "Moravia"
  },

  {
    country: "CZE",
    year: "1876-78",
    title: "3rd Military Survey – Bohemia",
    link: "https://geolab.cz/en/old-maps/3vm-25",
    scale: "1:25,000",
    area: "Bohemia"
  },

  {
    country: ["CZE", "SVK", "UKR"],
    year: "1876-80",
    title: "3rd Military Survey – Czechoslovakia",
    link: "https://geolab.cz/en/old-maps/3vm-75",
    scale: "1:75,000",
    area: "Czechoslovakia"
  },
   
  {
    country: ["POL", "LTU"],
    year: "1822-39",
    title: "Topographic Map of the Kingdom of Poland",
    link: "https://bg.uwb.edu.pl/TKKP/?id=Nawigator",
    scale: "1:126,000",
    area: "Kingdom of Poland"
  },
   
  {
    country: "ROU",
    year: 1864,
    title: "Charta României Meridionale – Wallachia",
    link: "https://iliemihai.github.io/harta-1864/",
    download: "http://igrek.amzp.pl/mapindex.php?cat=CHRM057K&listtype=standard&listsort=sortoption1",
    scale: "1:57,600",
    area: "Wallachia"
  },

  {
    country: "FRA",
    year: "1825-66",
    title: "Carte de l'État-Major – survey minutes (SCAN EM 40K)",
    link: "https://cartes.gouv.fr/rechercher-une-donnee/dataset/IGNF_SCAN-EM-40K",
    scale: "1:40,000",
    area: "France (mainland and Corsica)"
  },

  {
    country: "ITA",
    year: 1833,
    title: "Carta topografica del Regno Lombardo-Veneto",
    link: "https://www.davidrumsey.com/luna/servlet/detail/RUMSEY~8~1~376707~90142836:Composite--A--2---H--4-Carta-Topogr?sort=Pub_List_No_InitialSort%2CPub_Date%2CPub_List_No%2CSeries_No",
    download: "https://www.davidrumsey.com/luna/servlet/view/search?sort=Pub_List_No_InitialSort%2CPub_Date%2CPub_List_No%2CSeries_No&q=Topographische+Karte+des+Lombardisch-Venetianischen+Konigreichs&annotSearch=",
    scale: "1:86,400",
    area: "Lombardy-Venetia"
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
