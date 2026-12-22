import { ScrollToSourceTag } from '@/components/interactions/scrollToSource';
import { Body } from '@/design-system/base/Textes';

export const fragiliteEconomiqueTooltipText = (
  <Body weight="bold" size="sm" htmlTag="div">
    La précarité énergétique liée au logement concerne :
    <br></br>
    <ul>
      <li>
        les ménages des 3 premiers déciles(*) c'est-à-dire les 30 % de la
        population ayant les revenus les plus modestes,
      </li>
      <li>
        parmi ces 30 %, les ménages qui consacrent plus de 8 % de leurs revenus
        aux dépenses énergétiques liées à leur logement (chauffage, eau chaude,
        et ventilation).
      </li>
    </ul>
    <i>
      (*)Les déciles divisent les revenus de la population en dix parties
      égales. Dans la modélisation effectuée pour l’ONPE, le 3ème décile
      correspond à des revenus inférieurs à 19 600 € par an.
    </i>
  </Body>
);

export const surfacesIrrigueesTooltipText = (
  <Body weight="bold" size="sm">
    Cet indicateur est calculé en divisant la superficie irriguée par la surface
    agricole utilisée (SAU). Il est disponible sur le site AGRESTE pour le
    recensement agricole de 2020. Plus d’un quart des observations sont sous
    secret statistique.
    <br></br>
    <br></br>
    La superficie irriguée est déterminée quel que soit le mode d'irrigation
    (aspersion, goutte-à-goutte…) et quelle que soit l'origine de l'eau. Les
    surfaces irriguées uniquement dans le cadre d'une protection contre le gel
    ou d'une lutte phytosanitaire (contre le phylloxera de la vigne par exemple)
    sont exclues de ce calcul.
  </Body>
);

export const espacesNAFTooltipText = (
  <Body weight="bold" size="sm">
    Cet indicateur est calculé à partir de la consommation d’espace naturel,
    agricole ou forestier (ENAF), signifiant sa conversion en surface
    artificialisée, le rendant indisponible pour des usages tels que
    l’agriculture, la foresterie ou les habitats naturels.
    <br></br>
    <br></br>
    Le suivi de cet indicateur est réalisé par le CEREMA dans le cadre de
    l’objectif « zéro artificialisation nette » de la loi « Climat et
    résilience ». La consommation d’espaces NAF est calculée à partir des
    fichiers fonciers entre 2011 et 2025, présentée ici toute destination
    confondue. Les données sont traitées pour donner des tendances de façon
    uniforme sur toute la France ; ponctuellement, il est possible que les
    documents de planification de certaines collectivités territoriales fassent
    référence à des données locales de consommation d'espaces différentes de
    celles fournies par le CEREMA.
  </Body>
);

export const agricultureBioTooltipText = (
  <Body weight="bold" size="sm" htmlTag="div">
    Les superficies totales en agriculture biologique comprennent :
    <ul>
      <li>
        <Body weight="bold" size="sm">
          les surfaces « certifiées bio » qui rassemblent les parcelles dont la
          période de conversion est terminée et dont la production peut être
          commercialisée avec la mention « agriculture biologique » ;
        </Body>
      </li>
      <li>
        <Body weight="bold" size="sm">
          les superficies en conversion (la durée de conversion variant de 2 ans
          pour les cultures annuelles à 3 ans pour les cultures pérennes).
          Certaines données peuvent être incomplètes (non transmission des
          données en provenance d’un organisme certificateur).
        </Body>
      </li>
    </ul>
    Cet indicateur fait partie du kit des indicateurs de développement durable
    fourni dans le cadre de l’Agenda 2030 et des 17 Objectifs de Développement
    Durable (ODD).
  </Body>
);

// Sources du texte :
// « L'exposition de la végétation à l'ozone est évaluée par l'indicateur AOT40 » : INERIS, Quelques enseignements sur l'évolution de la qualité de l'air de 2000 à 2019, https://www.ineris.fr/fr/recherche-appui/risques-chroniques/mesure-prevision-qualite-air/20-ans-evolution-qualite-air-0 — « Les indicateurs d'exposition des écosystèmes (AOT40) »
// « Accumulated Exposure Over Threshold 40 » : texte TACCT précédent, conservé ; SDES, Normes réglementaires relatives à l'ozone, p. 1, https://www.statistiques.developpement-durable.gouv.fr/media/4861/download?inline — « AOT40 : Accumulated Exposure Over Threshold 40 »
// « au-delà du seuil de 40 parties par milliard, soit 80 µg/m³ […] somme des écarts […] entre 8 h et 20 h » : directive (UE) 2024/2881, annexe I, section 2 A — « la somme des différences entre les concentrations horaires supérieures à 80 μg/m3 (= 40 parties par milliard) et le seuil de 80 μg/m3 durant une période donnée, en utilisant uniquement les valeurs sur 1 heure mesurées quotidiennement entre 8 h 00 et 20 h 00 (heure de l'Europe centrale) »
// « de mai à juillet » : directive (UE) 2024/2881, annexe I, section 2 B — « Protection de la végétation — De mai à juillet »
// « période de pleine végétation » : Airparif, Ozone, état des connaissances en Île-de-France, juillet 2022, p. 14 du PDF, § 3.1, https://www.airparif.fr/sites/default/files/pdf/Note_O3.pdf — « des valeurs cibles calés sur les périodes de pleine végétation et de cultures situées au printemps et en été »
// « valeur cible de 18 000 µg/m³ × h, en moyenne calculée sur 5 ans » : directive (UE) 2024/2881, annexe I, section 2 B — « 18 000 μg/m3 × h, moyenne calculée sur cinq ans »
// « directive 2024/2881 du 23 octobre 2024 concernant la qualité de l'air ambiant et un air pur pour l'Europe » : Légifrance, https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000050712855 — titre du texte
// « objectif à long terme de 6 000 µg/m³ × h […] au plus tard le 1er janvier 2050 » : directive (UE) 2024/2881, annexe I, section 2 C — « Objectifs à long terme pour l'ozone (O3) devant être atteints au plus tard le 1er janvier 2050 […] Protection de la végétation […] 6 000 μg/m3 × h »
// « calculé sur une seule année » : Airparif, p. 14 du PDF, § 3.1 — « Objectif à long terme : 6 000 µg/m3.h-1 en moyenne sur une année »
// « moyenne 2020-2024 » : SDES, La pollution de l'air par l'ozone (O₃), mise à jour du 30 juin 2026, https://www.statistiques.developpement-durable.gouv.fr/la-pollution-de-lair-par-lozone-o3 — « Pour la protection de la végétation, la réglementation fixe une norme en moyenne sur cinq ans. Sur la période 2020-2024 […] » ; titre de la carte INERIS — « AOT 40 (moyenne sur 5 ans) de O3 pour l'année 2024 »
// « en combinant un modèle numérique de qualité de l'air et les mesures des stations de fond » : INERIS, cartothèque, https://www.ineris.fr/fr/recherche-appui/risques-chroniques/mesure-prevision-qualite-air/qualite-air-france-metropolitaine — « combinaison de données modélisées et de données d'observation » ; « n'incluent que les stations urbaines, périurbaines, rurales de fond »
// « grille d'environ 2 km » : INERIS, méthodologie, https://www.ineris.fr/fr/recherche-appui/risques-chroniques/mesure-prevision-qualite-air/20-ans-evolution-qualite-air — « raffinée à 2km pour les années après 2018 »
// « France métropolitaine » : INERIS, cartothèque — « sur l'ensemble du territoire métropolitain et la Corse »
// « pollution dite « de fond » […] trafic dense et des sites industriels » : INERIS, cartothèque — « Ces cartes ne sont donc pas représentatives de situations de proximité de sources spécifiques (zones de trafic dense ou activités industrielles notamment) »
// « (*) Valeur cible » : texte TACCT précédent, conservé ; SDES, Normes réglementaires relatives à l'ozone, p. 2 — « un niveau de concentration de substances polluantes fixé dans le but d'éviter, de prévenir ou de réduire les effets nocifs sur la santé humaine et/ou l'environnement dans son ensemble, à atteindre dans la mesure du possible sur une période donnée »
export const AOT40TooltipText = (
  <Body weight="bold" size="sm">
    L’exposition de la végétation à l’ozone est évaluée par l’indicateur AOT40
    (Accumulated Exposure Over Threshold 40). Celui-ci représente
    l’accumulation d’exposition à l’ozone au-delà du seuil de 40 parties par
    milliard, soit 80 µg/m³. Son calcul repose sur la somme des écarts entre
    les concentrations horaires d’ozone dépassant 80 µg/m³ et ce seuil de
    80 µg/m³. Seules les concentrations horaires entre 8 h et 20 h sont
    prises en compte, de mai à juillet, période de pleine végétation.
    <br></br>
    <br></br>
    Une valeur cible(*) de 18 000 µg/m³.h, en moyenne calculée sur 5
    ans, est fixée dans la directive 2024/2881 du 23 octobre 2024 concernant la
    qualité de l’air ambiant et un air pur pour l’Europe. Cette directive fixe
    également un objectif à long terme de 6 000 µg/m³.h, calculé sur
    une seule année et à atteindre au plus tard le 1er janvier 2050.
    <br></br>
    <br></br>
    Les données proposées sont calculées par l’Institut
    national de l’environnement industriel et des risques (Ineris).
    Elles représentent la pollution dite « de fond » : les abords
    du trafic dense et des sites industriels ne sont pas représentés. La carte
    est visible sur leur{' '}
    <a
      href="https://www.ineris.fr/fr/recherche-appui/risques-chroniques/mesure-prevision-qualite-air/qualite-air-france-metropolitaine"
      target="_blank"
      rel="noopener noreferrer"
    >
      site
    </a>
    .
    <br></br>
    <br></br>
    <i>
      (*) Valeur cible : niveau à atteindre, dans la mesure du possible, afin
      d'éviter, de prévenir ou de réduire les effets nocifs sur l'environnement.
    </i>
  </Body>
);

// Sources du texte :
// « exposition des cultures à l’ozone à l’aide de l’indicateur AOT40 » : AEE, indicateur Exposure of Europe’s ecosystems to ozone, publié le 11/06/2026, section Methodology, https://www.eea.europa.eu/en/analysis/indicators/exposure-of-europes-ecosystems-to-ozone — « The period is from May to July for the protection of vegetation and crops. »
// « additionne, heure par heure, la part des concentrations d’ozone qui dépasse 80 µg/m³ (soit 40 parties par milliard), entre 8 h et 20 h (heure d’Europe centrale) » : directive (UE) 2024/2881, annexe I, section 2 A — « la somme des différences entre les concentrations horaires supérieures à 80 μg/m3 (= 40 parties par milliard) et le seuil de 80 μg/m3 durant une période donnée, en utilisant uniquement les valeurs sur 1 heure mesurées quotidiennement entre 8 h 00 et 20 h 00 (heure de l'Europe centrale) »
// « de mai à juillet » : directive (UE) 2024/2881, annexe I, section 2 B — « Protection de la végétation — De mai à juillet »
// « en pleine période de végétation » : Airparif, Ozone, état des connaissances en Île-de-France, juillet 2022, p. 14 du PDF, § 3.1, https://www.airparif.fr/sites/default/files/pdf/Note_O3.pdf — « des valeurs cibles calés sur les périodes de pleine végétation et de cultures situées au printemps et en été »
// « moyenne sur la période 2020-2024 » : titre de la carte INERIS — « AOT 40 (moyenne sur 5 ans) de O3 pour l'année 2024 » ; SDES, La pollution de l'air par l'ozone (O₃), mise à jour du 30 juin 2026, https://www.statistiques.developpement-durable.gouv.fr/la-pollution-de-lair-par-lozone-o3 — « Pour la protection de la végétation, la réglementation fixe une norme en moyenne sur cinq ans. Sur la période 2020-2024 […] »
// « valeur cible de 18 000 µg/m³.h en moyenne sur 5 ans » : directive (UE) 2024/2881, annexe I, section 2 B — « 18 000 μg/m3 × h, moyenne calculée sur cinq ans »
// « directive (UE) 2024/2881 du 23 octobre 2024 concernant la qualité de l’air ambiant et un air pur pour l’Europe » : Légifrance, https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000050712855 — titre du texte
// « objectif à long terme de 6 000 µg/m³.h […] au plus tard le 1er janvier 2050 » : directive (UE) 2024/2881, annexe I, section 2 C — « Objectifs à long terme pour l'ozone (O3) devant être atteints au plus tard le 1er janvier 2050 […] Protection de la végétation […] 6 000 μg/m3 × h »
// « sur une seule année » : Airparif, p. 14 du PDF, § 3.1 — « Objectif à long terme : 6 000 µg/m3.h-1 en moyenne sur une année »
// « aligné sur le niveau critique défini par la CEE-ONU pour protéger les cultures » : AEE, indicateur Exposure of Europe’s ecosystems to ozone — « The long-term objective is in line with the critical level of ozone for the protection of crops defined by the United Nations Economic Commission for Europe (UNECE) Convention on Long-range Transboundary Air Pollution »
// « combine un modèle de qualité de l’air et les mesures des stations de fond » : INERIS, cartothèque, https://www.ineris.fr/fr/recherche-appui/risques-chroniques/mesure-prevision-qualite-air/qualite-air-france-metropolitaine — « Ces cartographies résultent de la combinaison de données modélisées et de données d'observation réparties sur le territoire » ; « Les observations utilisées n'incluent que les stations urbaines, périurbaines, rurales de fond »
// « résolution allant jusqu’à 2 km » : INERIS, cartothèque — « allant jusqu'à 2 km » (résolution spatiale du modèle CHIMERE)
// « France métropolitaine et la Corse » : INERIS, cartothèque — « sur l'ensemble du territoire métropolitain et la Corse »
// « pollution dite « de fond » […] trafic dense et des sites industriels » : INERIS, cartothèque — « Ces cartes ne sont donc pas représentatives de situations de proximité de sources spécifiques (zones de trafic dense ou activités industrielles notamment) »
// « l’AOT40 mesure l’ozone présent dans l’air, et non la quantité réellement absorbée par les plantes » : CLRTAP/UBA, Manual on Methodologies and Criteria for Modelling and Mapping Critical Loads and Levels, chapitre 3 (ICP Vegetation), mise à jour 2024, Texte 123/2024, p. 76, https://www.umweltbundesamt.de/system/files/medien/11850/publikationen/123_2024_texte_manual_on_methodologies_and_criteria.pdf — « AOT40 accounts for the atmospheric O3 concentration above the leaf surface and is therefore biologically less relevant for O3 impact assessment than PODY as it does not take into account how O3 uptake is affected by climate, soil, and plant factors » ; p. 130 — « AOT40-based critical levels only consider the O3 concentration at the top of the canopy »
// « dépend de l’ouverture de leurs stomates, qui varie notamment avec la température, l’humidité de l’air et l’eau disponible dans le sol : en période de sécheresse, la plante ferme ses stomates et absorbe moins d’ozone » : CLRTAP/UBA, manuel 2024, p. 75 — « Stomata are physiologically controlled and respond to environmental conditions such as temperature, light, air humidity, and soil moisture, as well as plant growth stage. For example, under hot and dry conditions, plants close their stomata to reduce water loss and as a consequence O3 uptake is reduced. » ; APollO, synthèse, mai 2019, p. 4 du PDF, https://librairie.ademe.fr/air/327-cout-economique-pour-l-agriculture-des-impacts-de-la-pollution-de-l-air-par-l-ozone.html — « cet indicateur ne prend pas en compte les mécanismes d'exposition dont l'état de stress hydrique de la plante (souvent concomitant des pics de pollutions à l'ozone) qui conduit cette dernière à réduire ses flux stomatiques et donc son exposition à l'ozone »
// « Une valeur élevée signale donc un risque pour les cultures, et non une perte de rendement » : ICP Vegetation, Scientific Background Document A, octobre 2018, p. 48, https://icpvegetation.ceh.ac.uk/sites/default/files/ScientificBackgroundDocumentAOct2018.pdf — « It is not recommended that exceedance of the concentration-based critical level for agricultural crops is converted into economic loss; it should only be used as an indication of ecological risk »
// « dans le nord et l’ouest de la France, les conditions climatiques favorisent l’absorption : l’ozone peut y avoir des effets même lorsque l’AOT40 reste modéré » : ICP Vegetation (Mills & Harmens, éd.), Ozone Pollution: A hidden threat to food security, septembre 2011, p. 17 du PDF, https://nora.nerc.ac.uk/id/eprint/15071/1/N015071CR.pdf — « In areas such as northern France, Belgium, the Netherlands, southern UK and parts of Scandinavia, climatic conditions are highly conducive to ozone uptake (flux) and even modest ozone concentrations can be expected to have an impact » ; Ineris pour l’AEE, ETC HE Report 2024/9, novembre 2024, p. 16, https://www.eionet.europa.eu/etcs/etc-he/products/etc-he-products/etc-he-reports/etc-he-report-2024-9-wheat-and-potato-yield-loss-in-2022-in-europe-due-to-ozone-exposure — « medium-high levels of POD6SPEC in the west and north of France, the north of Belgium, the Netherlands, Germany and Denmark that are not shown in the AOT 40 map »
// « (*) Valeur cible » : SDES, Normes réglementaires relatives à l'ozone, p. 2, https://www.statistiques.developpement-durable.gouv.fr/media/4861/download?inline — « un niveau de concentration de substances polluantes fixé dans le but d'éviter, de prévenir ou de réduire les effets nocifs sur la santé humaine et/ou l'environnement dans son ensemble, à atteindre dans la mesure du possible sur une période donnée »
// Écarté :
// Perte de 5 % du rendement du blé au niveau critique : CLRTAP/UBA, manuel 2024, tableau 3.17, p. 123 — « Crops — Agricultural — Grain yield (5%; based on wheat) — 3 [ppm h] — 3 months ». Retiré car le niveau critique CEE-ONU n'est pas calculé comme l'AOT40 de la directive (heures de jour et 3 mois centrés sur la floraison du blé, contre 8 h-20 h de mai à juillet) : le lecteur pourrait conclure à tort à 5 % de perte dès 6 000 µg/m³.h.
// Surestimation en zone méditerranéenne, sous-estimation en Europe du Nord : APollO, rapport complet, p. 8 du PDF — « il évite une surestimation des dommages imputés à l'ozone dans les régions méditerranéennes et une sous-estimation dans les zones de l'Europe du Nord, souvent induites par l'AOT40 (Simpson et al., 2007) ». Remplacé par les deux sources qui citent explicitement la France.
export const AOT40AgricultureTooltipText = (
  <Body weight="bold" size="sm">
    Cette donnée mesure l’exposition des cultures à l’ozone à l’aide de
    l’indicateur AOT40. Celui-ci additionne, heure par heure, la part des
    concentrations d’ozone qui dépasse 80 µg/m³ (soit 40 parties par
    milliard), entre 8 h et 20 h et de mai à
    juillet, en pleine période de végétation. Il s’exprime en µg/m³.h. La
    valeur présentée est une moyenne sur la période 2020-2024.
    <br></br>
    <br></br>
    La directive (UE) 2024/2881 du 23 octobre 2024 concernant la qualité de
    l’air ambiant et un air pur pour l’Europe fixe une valeur cible(*) de
    18 000 µg/m³.h en moyenne sur 5 ans, ainsi qu’un objectif à long terme
    de 6 000 µg/m³.h sur une seule année, à atteindre au plus tard le 1er
    janvier 2050.
    <br></br>
    <br></br>
    Ces données sont produites par l’Institut national de l’environnement
    industriel et des risques (Ineris), qui combine un modèle de qualité de
    l’air et les mesures des stations de fond, avec une résolution allant
    jusqu’à 2 km. Elles représentent la pollution dite « de fond » : les abords du trafic dense
    et des sites industriels ne sont pas représentés. La carte est
    disponible sur le{' '}
    <a
      href="https://www.ineris.fr/fr/recherche-appui/risques-chroniques/mesure-prevision-qualite-air/qualite-air-france-metropolitaine"
      target="_blank"
      rel="noopener noreferrer"
    >
      site de l’Ineris
    </a>
    .
    <br></br>
    <br></br>
    <i>
      (*) Valeur cible : niveau à atteindre dans la mesure du possible, fixé
      pour éviter, prévenir ou réduire les effets nocifs sur l’environnement.
    </i>
  </Body>
);

export const etatCoursDeauTooltipTextBiodiv = (
  <Body weight="bold" size="sm" htmlTag="div">
    En application de la directive-cadre européenne sur l’eau, l’état écologique
    global de chaque rivière est évalué tous les 6 ans par les agences de l’eau,
    à partir de relevés sur 3 ans (N-1, N-2, N-3) issus des stations de mesure
    de la qualité de l’eau (par modélisation en leur absence). Plusieurs
    critères concourent à cette évaluation :
    <ul>
      <li>
        <Body weight="bold" size="sm">
          température et acidité de l’eau,
        </Body>
      </li>
      <li>
        <Body weight="bold" size="sm">
          bilan de l’oxygène,
        </Body>
      </li>
      <li>
        <Body weight="bold" size="sm">
          hydro-morphologie du cours d’eau,
        </Body>
      </li>
      <li>
        <Body weight="bold" size="sm">
          présence de poissons, de plantes aquatiques, de microalgues, de
          micropolluants, de nutriments (eutrophisation), etc.
        </Body>
      </li>
    </ul>
    Attention, le bon état écologique d’une rivière ne signifie pas une qualité
    sanitaire suffisante pour s’y baigner. Cette évaluation se fait en fonction
    de données microbiologiques. Le classement des eaux de qualité insuffisante,
    suffisante, bonne ou excellente pour se baigner est établi conformément aux
    critères de l’annexe II de la directive 2006/7/CE concernant la gestion de
    la{' '}
    <ScrollToSourceTag sourceNumero={3}>
      qualité des eaux de baignade.
    </ScrollToSourceTag>
  </Body>
);

export const etatCoursDeauTooltipTextEau = (
  <Body weight="bold" size="sm" htmlTag="div">
    En application de la directive-cadre européenne sur l’eau, l’état écologique
    global de chaque rivière est évalué tous les 6 ans par les agences de l’eau,
    à partir de relevés sur 3 ans (N-1, N-2, N-3) issus des stations de mesure
    de la qualité de l’eau (par modélisation en leur absence). Plusieurs
    critères concourent à cette évaluation :
    <ul>
      <li>
        <Body weight="bold" size="sm">
          température et acidité de l’eau,
        </Body>
      </li>
      <li>
        <Body weight="bold" size="sm">
          bilan de l’oxygène,
        </Body>
      </li>
      <li>
        <Body weight="bold" size="sm">
          hydro-morphologie du cours d’eau,
        </Body>
      </li>
      <li>
        <Body weight="bold" size="sm">
          présence de poissons, de plantes aquatiques, de microalgues, de
          micropolluants, de nutriments (eutrophisation), etc.
        </Body>
      </li>
    </ul>
  </Body>
);

export const catnatTooltipText = (
  <Body weight="bold" size="sm">
    Il s’agit du nombre total d'arrêtés de catastrophes naturelles d’origine
    climatique publiés au Journal Officiel par commune depuis la création de la
    garantie Cat-Nat en 1982 (loi du 13 juillet 1982). Sont considérés comme
    risques naturels d’origine climatique : les avalanches, les phénomènes
    atmosphériques tels que les vents cycloniques, les tempêtes (exclues à
    partir de 1989), la grêle et la neige (exclues à partir de 2010), les
    inondations (coulée de boue, lave torrentielle, inondations par remontée de
    nappe, et inondations par choc mécanique des vagues), les mouvements de
    terrain (regroupant les chocs mécaniques liés à l’action des vagues,
    l’éboulement rocheux, la chute de blocs, l’effondrement de terrain,
    l’affaissement et le glissement de terrain), la sécheresse (notamment le
    retrait-gonflement des argiles).
    <br></br>
    <br></br>
    Les dommages dus aux vents cycloniques ne sont intégrés dans la garantie des
    catastrophes naturelles que depuis la fin de l'année 2000, lorsque la
    vitesse du vent dépasse 145 km/h pendant dix minutes, ou 215 km/h par
    rafale.
    <br></br>
    <br></br>
    Les catastrophes naturelles d’origine non climatiques (séismes, éruptions
    volcaniques, raz de marée) sont exclues du décompte.
  </Body>
);

export const erosionCotiereTooltipText = (
  <Body weight="bold" size="sm">
    Elaboré dans le cadre de la stratégie nationale de gestion intégrée du trait
    de côte, cet indicateur national donne un aperçu quantifié des phénomènes
    d’érosion, sur la base de la mobilité passée du trait de côte sur une
    période de 50 ans.
  </Body>
);

export const debroussaillementTooltipText = (
  <Body weight="bold" size="sm">
    Le Code forestier fixe une obligation légale de débroussaillement (OLD) dans
    les bois, forêts, landes maquis et garrigues exposés aux risques d'incendie
    ainsi que dans la zone périphérique de ces espaces (jusqu'à 200 mètres
    autour). 48 départements sont concernés en France. Les zonages sont mis à
    disposition par les préfectures. Consultez la {" "}
    <a
      href="https://geoservices.ign.fr/sites/default/files/2023-05/Info_zonage-OLD-Geoportail.pdf"
      target="_blank"
      rel="noopener noreferrer"
    >
      notice d’utilisation du zonage informatif des OLD
    </a>
    .
  </Body>
);

export const feuxForetTooltipText = (
  <Body weight="bold" size="sm" htmlTag="div">
    Un incendie de forêt est un incendie qui démarre en forêt ou qui se propage
    en forêt ou au sein de terres boisées au cours de son évolution (y compris
    dans les maquis ou garrigues dans l’aire méditerranéenne).
    <br></br>
    <br></br>
    La surface parcourue est la surface totale parcourue par le feu au cours de
    son évolution et quelle que soit la végétation touchée. Ces surfaces sont
    soit :
    <ul>
      <li>
        <Body weight="bold" size="sm">
          estimées (renseignées dans la BDIFF sans être issues de mesures),
        </Body>
      </li>
      <li>
        <Body weight="bold" size="sm">
          mesurées (issues de mesures sur le terrain ou d’un Système
          d’Information Géographique).
        </Body>
      </li>
    </ul>
  </Body>
);

export const densiteBatiTooltipText = (
  <Body weight="bold" size="sm">
    (surface au sol de la construction x hauteur du bâtiment) / surface totale
    de la commune
  </Body>
);

export const travailExterieurTooltipText = (
  <Body weight="bold" size="sm">
    La base de données EMP3 de l’INSEE recense les emplois au lieu de travail
    par sexe, secteur d'activité économique et catégorie socioprofessionnelle.
    <br></br>
    <br></br>
    Les emplois cumulés des secteurs de l’agriculture et de la construction
    fournissent une image approximative de la part des emplois en extérieur sur
    le territoire. Une partie des transports, du tourisme, voire la collecte des
    déchets sont aussi concernés. Bien sûr, tout emploi amenant à évoluer dans
    des environnements marqués par des températures élevées, en extérieur comme
    en intérieur, est potentiellement à risque.
  </Body>
);

export const prelevementEauTooltipText = (
  <Body weight="bold" size="sm">
    L'indicateur représente le volume annuel d'eau prélevée, par grands usages,{' '}
    <u>
      pour les prélèvements soumis à redevance, sur la base de déclarations
      auprès des agences et offices de l’eau.
    </u>{' '}
    Cette redevance est due par les personnes qui prélèvent un volume annuel
    d'eau supérieur à 10 000 m3 d'eau. Ce volume est ramené à 7 000 m3 dans les
    zones dites de répartition des eaux (zones pour lesquelles a été identifiée
    une insuffisance chronique des ressources par rapport aux besoins).
    <br></br>
    <br></br>
    Certains usages sont exonérés de redevance : aquaculture, géothermie, lutte
    antigel de cultures pérennes, réalimentation de milieux naturels, etc. En
    Outre-mer, la lutte contre les incendies et la production d’énergie
    renouvelable sont également exonérées.
  </Body>
);

export const rgaTooltipText = (
  <Body weight="bold" size="sm">
    Les informations fournies sont le résultat du croisement géomatique réalisé
    par le CGDD/SDES en 2021 de la carte d’exposition au phénomène de RGA (BRGM,
    2019) et des logements figurant dans le fichier démographique sur les
    logements et les individus (Base Fidéli -Insee, 2021).
    <br></br>
    <br></br>
    L’indicateur permet d’identifier le niveau d’exposition des communes au
    phénomène mais il n’est pas adapté pour travailler à une échelle plus fine
    (parcellaire). Ainsi, la visualisation cartographique proposée ne peut en
    aucun cas prétendre refléter en tout point l’exacte nature des sols.
  </Body>
);

export const surfacesAgricolesTooltipText = (
  <Body weight="bold" size="sm">
    Ces chiffres proviennent du recensement agricole de 2020 disponible sur{' '}
    <a
      href="https://agreste.agriculture.gouv.fr/agreste-web/disaron/RA2020_1013_EPCI/detail/"
      target="_blank"
      rel="noopener noreferrer"
    >
      Agreste
    </a>
    . À noter : le calcul du type de surface prédominant n’inclut pas les
    données sous secret statistique.
  </Body>
);

export const LCZTooltipText = (
  <Body weight="bold" size="sm">
    La typologie LCZ{' '}
    <a
      href="https://journals.ametsoc.org/view/journals/bams/93/12/bams-d-11-00019.1.xml"
      target="_blank"
      rel="noopener noreferrer"
    >
      (issue de Stewart et Oke, 2012)
    </a>{' '}
    est un référentiel international des zones urbaines. La méthode s'appuie sur
    la corrélation observée entre les conditions climatiques d'une zone
    spécifique et ses caractéristiques géographiques (morphologie, utilisation
    des sols).
    <br></br>
    <br></br>
    Les 17 postes LCZ représentent les espaces bâtis d’une part (de 1 à 10), les
    espaces non bâtis d’autre part (de A à G).
  </Body>
);

export const SurfacesToujoursEnHerbeText = (
  <Body weight="bold" size="sm">
    La surface toujours en herbe ou STH désigne, à l’échelle de l’Europe, toute
    surface en milieux herbacés ouverts semée depuis au moins 5 ans ou
    naturelle. Sont également comptabilisés les parcours, alpages, estives et
    landes. Elles sont composées de plantes fourragères herbacées vivaces telles
    que les graminées (comme le ray-grass et la fétuque) et les légumineuses
    (comme le lotier ou le trèfle).
    <br></br>
    <br></br>
    Les STH sont des milieux peu perturbés, accueillant une flore et une faune
    diversifiées. C’est pourquoi elles jouent un rôle essentiel dans la
    préservation de la biodiversité.
  </Body>
);

// Sources du texte :
// « vise à structurer l’économie agricole et à mettre en œuvre un système alimentaire à l’échelle d’un territoire » : Code rural et de la pêche maritime, article L111-2-2, premier alinéa, https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000043978779 — « répondent à l'objectif de structuration de l'économie agricole et de mise en œuvre d'un système alimentaire territorial »
// « recensés par l’Observatoire national des PAT (France PAT), à partir de fiches renseignées par leurs animateurs et relues par les DRAAF » : France PAT, Vademecum de l'Observatoire, juin 2025, https://france-pat.fr/app/uploads/2025/06/France-PAT_Vademecum_Observatoire.pdf — fiches « produites par les animateurs PAT » et « relues par les DRAAF »
// « Ce recensement porte sur les PAT reconnus par le ministère de l’Agriculture » : France PAT, Vademecum de l'Observatoire — « Cet Observatoire, depuis 2024 et le passage à France PAT, recense uniquement les PAT reconnus par le Ministère »
// « au niveau 1 (PAT émergents) ou au niveau 2 (PAT opérationnels) » : DGAL, Reconnaissance officielle des PAT, p. 3, https://agriculture.gouv.fr/telecharger/125564 — « Niveau 1 : PAT émergent » ; « Niveau 2 : PAT opérationnel »
// « ainsi que sur quelques projets en attente de reconnaissance » : France PAT, fichier pats-20250710, colonne niveaux_de_labelisation, https://www.data.gouv.fr/datasets/pat-projets-alimentaires-territoriaux-description — 12 PAT sur 460 en « Labellisation en attente »
// « Une commune peut appartenir à plusieurs PAT, par exemple un PAT intercommunal et un PAT départemental » : colonne projets_alimentaires_territoriaux de databases_v2.table_commune ; DGAL, document préparatoire à la reconnaissance de niveau 2, p. 10, https://draaf.bretagne.agriculture.gouv.fr/IMG/pdf/notice_de_reconnaissance_n2.pdf — « Dans le cas spécifique des PAT départementaux, organisation de l'articulation […] avec et entre les PAT infra »
export const projetsAlimentairesTerritoriauxTooltipText = (
  <Body weight="bold" size="sm">
    Un projet alimentaire territorial (PAT) vise à structurer
    l'économie agricole et à mettre en œuvre un système alimentaire
    à l'échelle d'un territoire.
    <br></br>
    <br></br>
    Les PAT sont recensés par l’Observatoire national des PAT (France PAT), à
    partir de fiches renseignées par leurs animateurs et relues par les
    directions régionales de l’alimentation, de l’agriculture et de la forêt
    (DRAAF). Ce recensement porte sur les PAT reconnus par le ministère de
    l’Agriculture, au niveau 1 (PAT émergents) ou au niveau 2 (PAT
    opérationnels), ainsi que sur quelques projets en attente de
    reconnaissance. Une commune peut appartenir à plusieurs PAT, par exemple un
    PAT intercommunal et un PAT départemental.
  </Body>
);

export const airesAppellationsControleesTooltipText = (
  <>
    <Body weight="bold" size="sm">
      Les «
      <a href="https://agriculture.gouv.fr/bien-connaitre-les-produits-de-lorigine-et-de-la-qualite" target="_blank" rel="noopener noreferrer">
        signes d’identification de qualité et d’origine
      </a> » (SIQO) garantissent la qualité et l’origine des produits alimentaires (fromages, vins, viandes…). Reconnus au
      niveau européen depuis 1992, AOP [AOC] et IGP certifient un savoir-faire traditionnel et des contrôles réguliers ; ils
      ne sont pas cumulables.
    </Body>
    <Body weight="bold" size="sm" style={{ marginTop: '1rem' }}>
      Indication Géographique Protégée (IGP) : Au moins une étape de production est réalisée dans une
      zone géographique donnée, conférant au produit une spécificité locale.
    </Body>
    <Body weight="bold" size="sm" style={{ marginTop: '1rem' }}>
      L’AOC (Appellation d’Origine Contrôlée) est l’équivalent national de l’AOP européen (Appellation d’Origine Protégée) pour
      les produits agroalimentaires et viticoles : toutes les étapes de fabrication doivent être réalisées
      selon un savoir-faire reconnu et dans une même zone géographique. Mais l’AOC peut aussi concerner des
      produits non couverts par l’Union Européenne (comme ceux de la forêt).
    </Body>
  </>
);

export const O3TooltipText = (
  <Body weight="bold" size="sm">
    Ces chiffres sont calculés par l’Institut national de l'environnement industriel
    et des risques (Ineris) d'après des concentrations analysées, combinant modèle et observations.
    La carte est visible sur leur{' '}
    <a
      href="https://www.ineris.fr/fr/recherche-appui/risques-chroniques/mesure-prevision-qualite-air/qualite-air-france-metropolitaine"
      target="_blank"
      rel="noopener noreferrer"
    >
      site
    </a>
    .
  </Body>
);

// Sources du texte :
// « Pour chaque jour, on calcule la concentration moyenne d’ozone sur 8 heures consécutives, heure par heure, et on retient la plus élevée » : directive (UE) 2024/2881, annexe I, note (3), https://eur-lex.europa.eu/eli/dir/2024/2881/oj — « Le maximum journalier de la concentration moyenne sur 8 heures est sélectionné après examen des moyennes glissantes sur 8 heures, calculées à partir des données horaires et actualisées toutes les heures »
// « le nombre de jours où cette valeur dépasse 120 µg/m³ » : INERIS, méthodologie, tableau « Synthèse des indicateurs statistiques cartographiés », https://www.ineris.fr/fr/recherche-appui/risques-chroniques/mesure-prevision-qualite-air/20-ans-evolution-qualite-air — « Nombre de jours pour lesquels la moyenne glissante sur 8h dépasse 120 µg.m-3 (en moyenne sur 3 ans) »
// « en moyenne annuelle sur 2022-2024 » : SDES, La pollution de l’air par l’ozone (O₃), mise à jour du 30 juin 2026, section « Les concentrations d’O₃ au regard de la réglementation pour la protection de la santé, en cartes », https://www.statistiques.developpement-durable.gouv.fr/la-pollution-de-lair-par-lozone-o3 — « En moyenne sur 2022-2024 » ; fichier INERIS Reanalysed_FRA_2024_O3_t120_3y, attribut Times_bnds — « 20220101 ; 20241231 »
// « la directive 2024/2881 du 23 octobre 2024 concernant la qualité de l’air ambiant et un air pur pour l’Europe » : Légifrance, https://www.legifrance.gouv.fr/jorf/id/JORFTEXT000050712855 — titre du texte
// « ne doivent pas être dépassés plus de 25 jours par an, en moyenne calculée sur 3 ans » : directive (UE) 2024/2881, annexe I, note (5) — « Jusqu’au 1er janvier 2030, 120 μg/m3 à ne pas dépasser plus de 25 jours par année civile, moyenne calculée sur trois ans »
// « puis plus de 18 jours à partir du 1er janvier 2030 » : directive (UE) 2024/2881, annexe I, section 2 B — « 120 μg/m3 à ne pas dépasser plus de 18 jours par année civile, moyenne calculée sur trois ans »
// « objectif à long terme : ne pas dépasser 100 µg/m³ plus de 3 jours par an, au plus tard le 1er janvier 2050 » : directive (UE) 2024/2881, annexe I, section 2 C — « Objectifs à long terme pour l’ozone (O3) devant être atteints au plus tard le 1er janvier 2050 […] 100 μg/m3 à ne pas dépasser plus de 3 jours par année civile (99e percentile) »
// « seuil d’information et de recommandation (180 µg/m³ en moyenne horaire) […] seuil d’alerte (240 µg/m³ en moyenne horaire) » : Code de l’environnement, article R221-1, 5° e) et f), https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000022964539 — « Seuil de recommandation et d’information : 180 µg/m³ en moyenne horaire » ; « Seuil d’alerte pour une protection sanitaire pour toute la population : 240 µg/m³ en moyenne horaire »
// « dont le dépassement caractérise un épisode de pollution » : SDES, La pollution de l’air par l’ozone (O₃), section « Les épisodes de pollution en O₃ en France » — « Un épisode de pollution est caractérisé par le dépassement de certaines normes réglementaires de qualité de l’air pour la protection de la santé humaine à court terme (seuil d’information et de recommandation et seuil d’alerte) »
// « Les données sont calculées par l’Institut national de l’environnement industriel et des risques (Ineris) » : INERIS, cartothèque, https://www.ineris.fr/fr/recherche-appui/risques-chroniques/mesure-prevision-qualite-air/qualite-air-france-metropolitaine — « Données issues de la Cartothèque de Qualité de l’Air de l’Ineris »
// « (*) Valeur cible » : directive (UE) 2024/2881, article 4, point 32 — « un niveau fixé sur la base des meilleures connaissances scientifiques, dans le but d’éviter, de prévenir ou de réduire les effets nocifs sur la santé humaine ou l’environnement, à atteindre dans la mesure du possible sur une période donnée »
export const O3AirTooltipText = (
  <Body weight="bold" size="sm">
    Pour chaque jour, on calcule la concentration moyenne d’ozone sur
    8&nbsp;heures consécutives, heure par heure, et on retient la plus élevée.
    Le chiffre correspond au nombre de jours où cette valeur dépasse
    120&nbsp;µg/m³, en moyenne annuelle sur 2022-2024.
    <br></br>
    <br></br>
    Pour protéger la santé humaine, la directive 2024/2881 du 23 octobre 2024
    concernant la qualité de l’air ambiant et un air pur pour l’Europe fixe une
    valeur cible(*) : ces 120&nbsp;µg/m³ ne doivent pas être dépassés plus de
    25&nbsp;jours par an, en moyenne calculée sur 3&nbsp;ans, puis plus de
    18&nbsp;jours à partir du 1er janvier 2030. Elle fixe également un objectif
    à long terme : ne pas dépasser 100&nbsp;µg/m³ plus de 3&nbsp;jours par an,
    au plus tard le 1er janvier 2050.
    <br></br>
    <br></br>
    Cette valeur cible ne doit pas être confondue avec le seuil d’information
    et de recommandation (180&nbsp;µg/m³ en moyenne horaire) ni avec le seuil
    d’alerte (240&nbsp;µg/m³ en moyenne horaire), dont le dépassement
    caractérise un épisode de pollution.
    <br></br>
    <br></br>
    Les données sont calculées par l’Institut national de l’environnement
    industriel et des risques (Ineris). La carte est visible sur leur{' '}
    <a
      href="https://www.ineris.fr/fr/recherche-appui/risques-chroniques/mesure-prevision-qualite-air/qualite-air-france-metropolitaine"
      target="_blank"
      rel="noopener noreferrer"
    >
      site
    </a>
    .
    <br></br>
    <br></br>
    <i>
      (*) Valeur cible : niveau maximal à ne pas dépasser, dans la mesure du possible, afin
      d’éviter, de prévenir ou de réduire les effets nocifs sur la santé
      humaine.
    </i>
  </Body>
);

export const secheressesPasseesTooltipText = (
  <>
    <Body weight="bold" size="sm">
      Il s’agit du nombre de jours où des mesures exceptionnelles de limitation ou de suspension
      des usages de l’eau non prioritaires sont prises par les préfets (arrêtés “sécheresse”).
    </Body>
    <Body weight="bold" size="sm" style={{ marginTop: '1rem' }}>
      Pour chaque jour de l'année la plus touchée (entre 2020 et 2025), un jour est comptabilisé si au moins
      une des communes est en restriction sécheresse, quelque soit son niveau de gravité. Le total annuel
      est ensuite divisé par 12 pour obtenir une moyenne mensuelle.
    </Body>
    <Body weight="bold" size="sm" style={{ marginTop: '1rem' }}>
      La distinction entre eaux souterraines, eaux superficielles et eau potable n’est pas présentée ici.
    </Body>
  </>
);

export const moustiqueTigreTooltipText = (
  <Body weight="bold" size="sm">
    Les cartes de présence du moustique tigre sont fournies chaque année par le{" "}
    <a
      href="https://sante.gouv.fr/sante-et-environnement/risques-microbiologiques-physiques-et-chimiques/especes-nuisibles-et-parasites/article/cartes-de-presence-du-moustique-tigre-aedes-albopictus-en-france-metropolitaine"
      target="_blank"
      rel="noopener noreferrer">ministère de la Santé
    </a>. Les données débutent en 2004 et sont mises à jour annuellement.
    Les indicateurs de la surveillance de la dengue, du chikungunya et du zika (cas
    importés et autochtones) sont construits à partir des informations de la déclaration
    obligatoire, transmises aux agences régionales de santé, puis centralisées par Santé
    publique France. Ils sont fournis depuis 2012 et mis à jour annuellement.
  </Body>
);

// Sources du texte :
// « nombre de communes du département où l’ambroisie à feuilles d’armoise a été signalée au moins une fois » : Observatoire des ambroisies – FREDON France, Vade-mecum d’aide à l’élaboration de plan local d’action contre l’Ambroisie à feuilles d’armoise, version actualisée juillet 2024, fiche technique 4, p. 28, https://ambroisie-risque.info/wp-content/uploads/2023/06/Vade-mecum_ambroisie.pdf — « Les zones définies représentent, par département, le nombre de communes dans lesquelles il y a eu au moins un signalement d’Ambroisie à feuilles d’armoise. »
// « entre 2005 et 2025 » : carte nationale V7, titre, https://ambroisie-risque.info/wp-content/uploads/2026/05/carte-nationale-artemisiifolia-V7-scaled.png — « Etat des connaissances sur la présence de l’Ambroisie à feuilles d’armoise (Ambrosia artemisiifolia) en France entre 2005 et 2025 »
// « publié par classes par l’Observatoire des ambroisies – FREDON France » : carte nationale V7, légende et crédit — « Nombre de communes touchées dans le département » : « 1 - 10 », « 11 - 50 », « 51 - 100 », « 100 ou plus » ; « Carte réalisée par l’Observatoire des ambroisies - FREDON France - mars 2026 »
// « les signalements validés de la plateforme nationale Signalement ambroisie » : Observatoire des ambroisies, Où se trouve l’ambroisie en France ?, panneau « Carte Ambroisie à feuilles d’armoise 2025 », https://ambroisie-risque.info/ou-se-trouve-lambroisie-en-france/ — « Données validées de la Plateforme de signalement ambroisie de 2015 à 2025 (Atlasanté) »
// « ouverte à tous » : instruction interministérielle n° DGS/EA1/DGCL/DGALN/DGITM/DGAL/2018/201 du 20 août 2018, annexe 7, p. 26 du PDF, https://sante.gouv.fr/fichiers/bo/2018/18-09/ste_20180009_0000_0078.pdf — « un outil coopératif ouvert à tous »
// « les observations des conservatoires botaniques nationaux et d’autres partenaires de terrain » : carte nationale V7, pied — « Sources : plateforme de signalement ambroisie Atlasanté, INPN-plateforme nationale du SINP, réseau des Conservatoires botaniques nationaux et partenaires, réseau FREDON , réseau des CPIE, Observatoire de la biodiversité végétale de Nouvelle-Aquitaine (OBV-NA) – Conservatoires Botaniques Nationaux. [extraction du 09/03/2026] »
// « ni sa densité » : Anses, Impacts sanitaires et coûts associés à l’ambroisie à feuilles d’armoise en France, rapport d’expertise collective, octobre 2020, recommandations, p. 233 du PDF, https://www.anses.fr/fr/system/files/AIR2018SA0088Ra.pdf — « il apparaît important de documenter en particulier la densité de l’infestation au-delà de la simple indication de présence »
// « ni la quantité de pollen dans l’air » : FREDON France, Ambroisie en France : ce que révèlent les données de surveillance, 15 octobre 2026, https://ambroisie-risque.info/ambroisie-en-france-ce-que-revelent-les-donnees-de-surveillance/ — « La cartographie indique où la plante est signalée et confirmée. Les mesures polliniques indiquent ce que les populations respirent réellement dans l’air. »
// « Une commune sans signalement n’est pas forcément exempte d’ambroisie » : Observatoire des ambroisies, Où se trouve l’ambroisie en France ?, panneau « Archives » — « Concernant les zones où l’ambroisie est indiquée comme absente sur les cartes, il peut s’agir, en fait, soit d’une absence de données (par exemple, dans le cas de secteurs non encore investigués par des botanistes), soit d’une réelle absence de la plante. »
// Point de vigilance : cet avertissement accompagne les cartes 2011-2016 de la Fédération des conservatoires botaniques nationaux, pas l’édition 2025 ; il vaut pour toute donnée de présence.
export const ambroisieTooltipText = (
  <Body weight="bold" size="sm">
    Ce chiffre correspond au nombre de communes du département où l’ambroisie
    à feuilles d’armoise a été signalée au moins une fois entre 2005 et 2025.
    Il est publié par classes par l’Observatoire des ambroisies – FREDON
    France, qui rassemble deux types de données : les signalements validés
    de la plateforme nationale Signalement ambroisie, ouverte à tous, et les
    observations des conservatoires botaniques nationaux et d’autres
    partenaires de terrain. Il indique la présence de la plante, mais ni sa
    densité ni la quantité de pollen dans l’air. Une commune sans signalement
    n’est pas forcément exempte d’ambroisie. La carte est disponible sur le{' '}
    <a
      href="https://ambroisie-risque.info/ou-se-trouve-lambroisie-en-france/"
      target="_blank"
      rel="noopener noreferrer"
    >
      site de l’Observatoire
    </a>
    .
  </Body>
);

export const inondationDebordementTooltipText = (
  <Body weight="bold" size="sm">
    Ce chiffre est calculé par le Service des données et études statistiques
    (SDES). Il croise les zones qu’une crue exceptionnelle des cours d’eau
    pourrait inonder, délimitées par l’État en 2011, avec les données de
    l’Insee sur les logements et la population en 2021. Les logements comptent
    tous les types de résidence, résidences secondaires comprises. Ces zones
    sont volontairement larges : elles visent les crues extrêmes, sans en
    préciser la fréquence, et ne tiennent pas compte des digues. Ce ne sont
    donc pas les zones inondables réglementaires des plans de prévention des
    risques d’inondation (PPRI).
  </Body>
);

// Sources du texte :
// « la hauteur moyenne de la canopée » : moyenne des pixels de forêt du COG FORMS-T_2024_Forest_COG.tif situés dans le contour du territoire, hauteurMoyenneDansContour, src/components/maps/mapCanopee.tsx
// « c’est-à-dire de la cime des arbres » : Schwartz et al., Retrieving yearly forest growth from satellite data: A deep learning based approach, Remote Sensing of Environment 330, 2025, § 2.1.1, https://hal.inrae.fr/hal-05528811/document — « RH95, which we used as a proxy for canopy dominant height »
// « calculée en 2024 » : canopee.ipynb, cellule 18 — « Height_2024.tif » ; Zenodo, FORMS-T, https://zenodo.org/records/15489231 — fichier « Height_2024.tif »
// « Le Laboratoire des sciences du climat et de l’environnement (LSCE) » : catalogue STAC Theia, collection forms-t, https://api.stac.teledetection.fr/collections/forms-t — « Laboratoire des Sciences du Climat et de l'Environnement », rôle « producer »
// « par carrés de 10 m de côté » : Zenodo, FORMS-T, description — « Canopy height map at 10 m resolution »
// « à partir d’images satellitaires calées sur des mesures laser de la hauteur des arbres » : Schwartz et al. 2025, résumé — « a deep learning framework, coupling data from Sentinel-1 (S1), Sentinel-2 (S2) and from the Global Ecosystem Dynamics Investigation (GEDI) mission » ; § 2.1.1 — « collects information on the vertical structure of the world's forests using full-waveform LiDAR »
// « Seules les surfaces que l’IGN identifie comme forêt sont prises en compte » : canopee.ipynb, cellule 23 (hauteur gardée seulement dans le Masque Forêt v1 rasterisé) ; IGN, Masque Forêt, https://www.data.gouv.fr/datasets/masque-foret — « permettant de localiser les surfaces de forêt présentes en France métropolitaine »
// « Comparée aux mesures de terrain de l’Inventaire forestier national » : Schwartz et al. 2025, § 3.2 — « we compared our height estimates over France with NFI heights from ground measurements for the same year »
// « l’estimation s’en écarte en moyenne de 3 m » : Schwartz et al. 2025, tableau 1 — « Height MAE (m) […] Average 3.07 »
// « et sous-estime plutôt les arbres les plus hauts » : Schwartz et al. 2025, § 4.2 — « our maps tend to underestimate higher height, biomass, and volume values »
// Point de vigilance : l’écart de 3 m est mesuré sur 2018-2023 ; 2024 n’a pas pu être validée (tableau 1 — « The measurements from the 2024 NFI campaign were not yet available »).
export const HauteurCanopeeTooltipText = (
  <Body weight="bold" size="sm">
    Ce chiffre est la hauteur moyenne de la canopée, c’est-à-dire de la cime
    des arbres, calculée en 2024. Le Laboratoire des sciences du climat et de
    l’environnement (LSCE) estime cette hauteur par carrés de 10&nbsp;m de
    côté, à partir d’images satellitaires calées sur des mesures laser de la
    hauteur des arbres. Seules les surfaces que l’IGN identifie comme forêt
    sont prises en compte. Comparée aux mesures de terrain de l’Inventaire
    forestier national, l’estimation s’en écarte en moyenne de 3&nbsp;m et
    sous-estime plutôt les arbres les plus hauts.
  </Body>
);

// Sources du texte :
// « la part de la surface du territoire couverte de forêt » : surface_foret_ha / surface_commune_ha (databases_v2.table_commune), calculé dans src/app/(main)/(parcours)/donnees/indicateurs/foret/3-SurfaceForet.tsx ; IGN, Masque Forêt v1 – Descriptif de contenu et de livraison, septembre 2025, § 1.1.2, p. 3, https://data.geopf.fr/annexes/ressources/documentation/DC_DL_Masque_Foret_v1.pdf — « estimer un taux de couvert forestier à la commune, à l’intercommunalité, ou au département »
// « dès 0,5 ha et 20 m de large, avec des arbres de plus de 5 m couvrant plus de 10 % du sol, ou qui atteindront ces seuils une fois adultes » : IGN, Descriptif de contenu, § 1.1.1, p. 3 — « terres occupant une superficie de plus de 0,5 hectare (5 000 m²) et de plus de 20 m de large avec des arbres atteignant une hauteur supérieure à 5 m et un couvert forestier de plus de 10 %, ou avec des arbres capables de remplir ces critères à maturité in situ »
// « Les coupes rases, les jeunes peuplements […] en font partie » : IGN, notice du Masque Forêt (catalogue CSW, généalogie), https://data.geopf.fr/csw?service=CSW&version=2.0.2&request=GetRecordById&id=IGNF_MASQUE-FORET&outputSchema=http://www.isotc211.org/2005/gmd&elementSetName=full — « Les peupleraies, les coupes rases, les jeunes peuplements et les zones de forêts incendiées ou dévastées par la tempête ou les bioagresseurs sont normalement intégrées au masque forêt »
// « les bois pâturés et les forêts urbaines » : IGN, Descriptif de contenu, § 1.1.1, p. 3 — « les espaces arborés ayant un usage agricole déclaré (zone d’agroforesterie) et les espaces arborés pouvant être qualifiés de forêts urbaines » ; § 1.2.6, p. 5 — code RPG « BOP (Bois pâturé) » ; inclus dans le calcul : canopee.ipynb, cellules 18 et 29 (CLASSES_GARDEES = {1, 2, 3})
// « mais pas les vergers ni les pépinières » : IGN, Descriptif de contenu, § 1.1.1, p. 3 — « à l’exception de celles dont l’usage est strictement agricole tels que les vergers, les taillis à rotation courte, les pépinières et les truffières »
// Points de vigilance :
// La définition de la FAO n’est pas citée : elle exclut les terres à usage agricole ou urbain (IGN, Qu’est-ce qu’une forêt ?, https://www.ign.fr/mag/quest-ce-quune-foret — « une utilisation qui n’est ni agricole, ni urbaine »), alors que le chiffre inclut les bois pâturés et les forêts urbaines ; la notice IGN écrit que le masque « respecte en partie la définition internationale de la Forêt de la FAO ».
// Producteur et millésimes (IGN, photos aériennes BD ORTHO® 2021, 2022 ou 2023 selon le département) : portés par la ligne source. Méthode : « produit principalement par IA […] Une étape de reprises manuelles par photo-interprétation est réalisée dans un second temps afin de corriger les principales erreurs constatées » (Descriptif de contenu, § 1.2.2, p. 4). Outre-mer non couvert (§ 1.2.4, p. 4).
export const SurfaceForetTooltipText = (
  <Body weight="bold" size="sm">
    Le taux de boisement est la part de la surface du territoire couverte de
    forêt. Une surface compte comme forêt dès 0,5&nbsp;ha et 20&nbsp;m de
    large, avec des arbres de plus de 5&nbsp;m couvrant plus de 10&nbsp;% du
    sol, ou qui atteindront ces seuils une fois adultes. Les coupes rases, les
    jeunes peuplements, les bois pâturés et les forêts urbaines en font
    partie, mais pas les vergers ni les pépinières.
  </Body>
);

// Sources du texte :
// « Chaque été » : IGN, Observatoire des forêts françaises, indicateur 2.3, section « Limites », https://observatoire.foret.gouv.fr/indicateurs-gestion-durable/2-3-deficit-foliaire-et-mortalite-des-principales-essences-forestieres — « Cette mesure de déficit foliaire est observée au cours de chaque été depuis 1989 »
// « des forestiers » : indicateur 2.3, section « Limites » — « La notation est effectuée par des techniciens forestiers spécialisés dans le diagnostic sylvosanitaire, pour la plupart correspondant-observateurs du DSF (des forestiers de terrain de l’ONF, des CRPF et des services de l’État) »
// « 550 placettes » ; « quelque 12 000 arbres » : Observatoire des forêts françaises, Une hausse récente des arbres morts sur pied — « environ 12 000 arbres répartis sur 550 placettes »
// « réparties en France métropolitaine » : fichier IGD_2.3_Donnees_Deficit_foliaire_mort.xlsx, onglet « Infos » — « Elles concernent la France métropolitaine »
// « Ils estiment sur le terrain la part de feuillage qu’a perdue chacun […] en le comparant à un arbre de la même essence en bonne santé » : DSF, Manuel de notation des dommages forestiers, juin 2011 (note de service DGAL/SDQPV/N2011-8145), définitions, https://info.agriculture.gouv.fr/boagri/instruction-N2011-8145/telechargement — « Il est évalué par rapport au houppier d’un arbre de référence » ; « l’arbre de référence est un arbre réel ou hypothétique, de même essence, au même stade de développement et placé dans les mêmes conditions de milieu et de concurrence que l’arbre qui doit être observé et qui n’enregistre aucun dégât ou dommage » ; § 2.2 — « l’utilisation de jumelles est nécessaire pour effectuer des observations dans les houppiers »
// « regroupés par grande région écologique, sur la période 2020-2025 » ; « la moitié des feuillus de la région ont perdu plus de 40 % […] l’autre moitié moins » : fichier IGD_2.3, tableau 2.3.c, titre et notes — « Répartition par GRECO de la médiane du déficit foliaire pour les essences feuillues et résineuses, période 2020-2025 » ; « pour les feuillus de la GRECO A (1ère case), la moitié de l’effectif des feuillus a plus de 25% de déficit foliaire (et la moitié a moins de 25% de déficit foliaire) » ; 40 % : feuillus des GRECO C, E, F, G, H, I et K
// « si la perte s’est aggravée par rapport à la période 2015-2020 » : fichier IGD_2.3, tableau 2.3.c, lignes « Evolution par rapport à la période 2015-2020 » (« + » ou « = »)
// « Ce chiffre décrit toute une région » : une seule valeur par GRECO dans la donnée
// Points de vigilance :
// Le déficit foliaire est noté sur les seuls arbres dominants (indicateur 2.3, « Protocole de collecte des données »), aux nœuds forestiers d’une grille de 16 km sur 16 km.
// Les placettes ajoutées en 2011-2013, surtout en zone méditerranéenne et dans les piémonts alpins et pyrénéens, relèvent légèrement le déficit global ; la série n’est comparable que depuis 1997 (indicateur 2.3, « Limites »).
// « perdue » simplifie la définition (comparaison à un arbre de référence) ; la définition exacte est au survol de « déficit foliaire » (deficitFoliaire, src/lib/definitions.tsx).
export const deficitFoliaireTooltipText = (
  <Body weight="bold" size="sm">
    Chaque été, des forestiers se rendent sur 550 placettes réparties en
    France métropolitaine. Ils estiment sur le terrain la part de feuillage
    qu’a perdue chacun des quelque 12&nbsp;000 arbres suivis, en le comparant
    à un arbre de la même essence en bonne santé. Les résultats sont regroupés
    par grande région écologique, sur la période 2020-2025. Par exemple, une
    valeur de 40&nbsp;% pour les feuillus signifie que la moitié des feuillus
    de la région ont perdu plus de 40&nbsp;% de leur feuillage, et l’autre
    moitié moins : c’est ce qu’on appelle la médiane. La carte indique aussi
    si la perte s’est aggravée par rapport à la période 2015-2020. Ce chiffre
    décrit toute une région, et non les forêts de votre territoire.
  </Body>
);

// Sources du texte :
// « estimé par l’Inventaire forestier national de l’IGN » : IGN, Résultats d’inventaire forestier, méthodologie 2025, p. 4, https://inventaire-forestier.ign.fr/IMG/pdf/methodologie-2025.pdf — « basée sur un sondage systématique du territoire de l’Hexagone et de la Corse »
// « qui visite deux fois les mêmes placettes de forêt, à cinq ans d’intervalle » ; « Un arbre vu vivant à la première visite et revu mort à la seconde compte dans la mortalité » : IGN, Le mémento – inventaire forestier, édition 2026, p. 35, https://www.calameo.com/read/001188582b5922c10bba7 — « des arbres recensables initialement vus vivants et revus morts lors de la seconde observation des placettes d’inventaire (cinq ans après) »
// « le volume de leur tronc » : mémento 2026, p. 22 — « Le volume estimé englobe la tige principale depuis le niveau du sol jusqu’à une section de 7 cm de diamètre (dit volume « bois fort tige »). Le volume bois fort tige ne prend donc pas en compte le volume des branches. »
// « ramené à l’hectare de forêt et à l’année » : mémento 2026, p. 35 — « Le résultat est annualisé. » ; src/lib/data/mortalite_arbres.json, champ mortalite_2016_2024 (m³/ha/an)
// « en moyenne sur 2016-2024 » : mémento 2026, p. 34 — « la mortalité annuelle s’élève en moyenne à 18,1 millions de mètres cubes (Mm³/an) sur la période 2016-2024 »
// « Un arbre mort puis coupé entre les deux visites n’y figure pas » : mémento 2026, p. 35 — « S’ils sont revus coupés, ils sont comptabilisés dans les prélèvements (page suivante) et non dans la mortalité. C’est donc une mortalité apparente qui est mesurée. »
// « lors des crises sanitaires, où les arbres atteints sont vite abattus, la mortalité est donc sous-estimée » : IGN, Observatoire des forêts françaises, Les forêts de mon territoire, bloc « Comment évoluent les flux de bois ? », https://observatoire.foret.gouv.fr/mon-territoire — « notamment lors de crises sanitaires où les gestionnaires coupent rapidement les arbres mourants ou morts. Dans ce cas, la mortalité peut donc être sous-estimée » ; Une hausse récente des arbres morts sur pied, https://observatoire.foret.gouv.fr/themes/une-hausse-recente-des-arbres-morts-sur-pied — « il faut considérer que ces chiffres sont sous-estimés »
// « Ce chiffre décrit tout un département, et non les forêts de votre territoire » : une seule valeur par département dans src/lib/data/mortalite_arbres.json
// Points de vigilance :
// « le volume de leur tronc » simplifie le volume « bois fort tige » : seuls comptent les arbres d’au moins 7,5 cm de diamètre à 1,30 m (« recensables », mémento 2026, p. 22), et le tronc est mesuré jusqu’à 7 cm de diamètre.
// « l’hectare de forêt » est l’hectare de forêt de production, soit 95 % de la forêt (mémento 2026, p. 12 ; méthodologie 2025, p. 17 — « Il se rapporte donc à la forêt de production dont la surface est prise en compte pour les calculs de valeurs à l’hectare »).
export const mortaliteArbresTooltipText = (
  <Body weight="bold" size="sm">
    Ce chiffre est estimé par l’Inventaire forestier national de l’IGN, qui
    visite deux fois les mêmes placettes de forêt, à cinq ans d’intervalle. Un
    arbre vu vivant à la première visite et revu mort à la seconde compte dans
    la mortalité. Le chiffre est le volume de leur tronc, ramené à l’hectare
    de forêt et à l’année, en moyenne sur 2016-2024. Un arbre mort puis coupé
    entre les deux visites n’y figure pas : lors des crises sanitaires, où les
    arbres atteints sont vite abattus, la mortalité est donc sous-estimée. Ce
    chiffre décrit tout un département, et non les forêts de votre territoire.
  </Body>
);

// Sources du texte :
// « publié chaque année par la DGFiP à partir du cadastre », « au 1er janvier 2025 » : DGFiP, Fichiers des locaux et des parcelles des personnes morales, https://www.data.gouv.fr/datasets/fichiers-des-locaux-et-des-parcelles-des-personnes-morales
// « surface de forêt dont la commune, ou l’une de ses sections, est propriétaire », « forêts situées sur d’autres communes » : description de la table databases_v2.forets_communales
// « une commune peut en avoir acquis ailleurs, parfois il y a plusieurs siècles » : Ville de Strasbourg, Les forêts de production, https://www.strasbourg.eu/forets-production — forêts du Hohwald et de l’Oedenwald acquises au XVIe siècle, du Herrenwald (Brumath) en 1967
// « ou en posséder en commun avec d’autres communes » : Code général des collectivités territoriales, art. L5222-1, https://www.legifrance.gouv.fr/codes/article_lc/LEGIARTI000006393271 — biens ou droits indivis entre plusieurs communes
export const foretsCommunalesTooltipText = (
  <Body weight="bold" size="sm">
    Ce chiffre, publié chaque année par la Direction générale des Finances
    publiques (DGFiP) à partir du cadastre, correspond à la surface de forêt
    dont la commune, ou l’une de ses sections, est propriétaire au 1er janvier
    2025. Il comprend les forêts situées sur d’autres communes : une commune
    peut en avoir acquis ailleurs, parfois il y a plusieurs siècles, ou en
    posséder en commun avec d’autres communes.
  </Body>
);

// Sources du texte :
// « La base de données Flores de l’Insee recense les postes salariés de chaque secteur d’activité » : Insee, Flores 2024, présentation, https://www.insee.fr/fr/metadonnees/source/operation/s2289/presentation — « Flores permet de décrire les emplois salariés et leurs établissements, par localisation géographique, secteur d’activité et type d’employeur »
// « à partir des déclarations sociales des employeurs » : Insee, Flores 2024, processus statistique, https://www.insee.fr/fr/metadonnees/source/operation/s2289/processus-statistique — « issue d’une synthèse de sources administratives : déclarations sociales nominatives (DSN) »
// « Sylviculture et exploitation forestière » ; « Travail du bois » (hors fabrication de meubles) : divisions 02 et 16 de la NAF dans DS_FLORES_A88_2024 — « Travail du bois et fabrication d’articles en bois et en liège, à l’exception des meubles ; fabrication d’articles en vannerie et sparterie »
// « Chaque poste est rattaché à l’établissement employeur, et non à la parcelle ou au chantier où l’on travaille » : Insee, Flores 2024, présentation, « Concepts et définitions statistiques » — « Un poste de travail est défini comme le croisement entre une personne salariée et un établissement lieu de travail »
// « près de 3 800 postes de la sylviculture sont rattachés à un seul établissement de Maisons-Alfort » : DS_FLORES_A88_2024, commune 94046, division 02 — EMPL3112 = 3 759, UNIT_LOC = 1
// « où se trouve le siège de l’Office national des forêts (ONF) » : Plan national d’actions scolytes & bois de crise, avril 2024, p. 4 (p. 5 du PDF), https://agriculture.gouv.fr/telecharger/142886 — « Le siège de l’ONF à Maisons-Alfort »
// « Les chefs d’entreprise indépendants ne sont pas comptés » : Insee, Flores 2024, présentation — Flores décrit « les emplois salariés »
// « deux sur trois travaillent sans salarié » : ministère de l’Agriculture, Entreprises de travaux forestiers : quels profils à l’avenir ?, décembre 2021, p. 45 (données MSA 2019), https://agriculture.gouv.fr/telecharger/129139 — « Ils sont seulement 33 % dans le secteur de l’exploitation de bois à disposer de main d’œuvre, et 32 % dans le secteur de la sylviculture »
// Point de vigilance : la donnée ne nomme pas l’employeur de Maisons-Alfort ; le texte juxtapose les deux faits sans affirmer qu’il s’agit de l’ONF.
export const emploisSylvicultureTooltipText = (
  <Body weight="bold" size="sm">
    La base de données Flores de l’Insee recense les postes salariés de chaque
    secteur d’activité, à partir des déclarations sociales des employeurs.
    Deux secteurs sont retenus ici : « Sylviculture et exploitation
    forestière » et « Travail du bois » (hors fabrication de meubles). Chaque
    poste est rattaché à l’établissement employeur, et non à la parcelle ou au
    chantier où l’on travaille. Ainsi, près de 3&nbsp;800 postes de la
    sylviculture sont rattachés à un seul établissement de Maisons-Alfort
    (Val-de-Marne), où se trouve le siège de l’Office national des forêts
    (ONF).
    <br></br>
    <br></br>
    Les chefs d’entreprise indépendants ne sont pas comptés. Or, dans la
    sylviculture et l’exploitation forestière, deux sur trois travaillent sans
    salarié : leur activité n’apparaît donc pas dans la donnée.
    <br></br>
    <br></br>
    À l’échelle communale, les données n’ont pas fait l’objet d’une validation par
    des experts. Dans la mesure du possible, les analyses doivent porter sur des
    territoires “de taille suffisante” (plusieurs milliers de salariés), afin de
    limiter les erreurs qui pourraient être dues à des déclarations ponctuellement
    erronées de la part de certains établissements.
  </Body>
);

// Sources du texte :
// « l’âge moyen des remontées mécaniques d’une station, pondéré par leur moment de puissance » : INRAE, formule de l’âge du parc (somme des âges multipliés par le moment de puissance, divisée par la somme des moments de puissance) ; notebook stations_ski, cellule 7
// « le produit de leur débit horaire par leur dénivelé » : STRMTG, Rapport annuel 2025/2026, § 1.1.1, p. 9, https://www.strmtg.developpement-durable.gouv.fr/IMG/pdf/rapport_complet_rm_2026-09-23.pdf — « le produit du débit horaire autorisé de l’appareil, exprimé en p/h, par son dénivelé »
// « Cet indicateur résume donc à lui seul plusieurs caractéristiques d’une station » : INRAE (LESSEM), courriel du 06/11/2026 — « beaucoup de colinéarité entre l’âge du parc et d’autres indicateurs de la BD »
// « le calcul porte sur l’ensemble de leurs remontées » : moyenne des âges des stations du territoire pondérée par leur moment de puissance, chaque station comptée une fois
// « Une remontée remplacée compte comme un appareil neuf » : INRAE (LESSEM), courriel du 06/11/2026 — « une nouvelle RM avec un nouvel identifiant est crée avec une nouvelle année de pose »
// « une modernisation ne rajeunit pas forcément le parc » : INRAE (LESSEM), courriel du 06/11/2026 — pour les appareils fortement modifiés ou rachetés, « il ne me semble pas avoir l’information sur ces cas-là »
export const stationsSkiTooltipText = (
  <Body weight="bold" size="sm">
    L’âge du parc est l’âge moyen des remontées mécaniques d’une station,
    pondéré par leur moment de puissance, c’est-à-dire le produit de leur
    débit horaire par leur dénivelé. Un appareil pèse ainsi d’autant plus
    qu’il peut transporter de skieurs sur un grand dénivelé. Cet indicateur
    résume donc à lui seul plusieurs caractéristiques d’une station. Pour un
    territoire qui compte plusieurs stations, le calcul porte sur l’ensemble
    de leurs remontées.
    <br></br>
    <br></br>
    Une remontée remplacée compte comme un appareil neuf, mais une
    modernisation ne rajeunit pas forcément le parc.
  </Body>
);

// Sources du texte :
// « les campings de plus de 10 emplacements […] qu’ils soient classés (de 1 à 5 étoiles) ou non » : Insee, Nombre et capacité des campings au 1er janvier 2026 (tableau TOU T2), rubrique « Champ », https://www.insee.fr/fr/statistiques/8735173?geo=FE-1 — « les campings de plus de 10 emplacements, classés ou pas » ; notebook nombre_campings : toutes catégories (UNIT_LOC_RANKING = _T)
// « au 1er janvier 2026 » : Insee, DS_TOUR_CAP 2026, onglet Métadonnées — « Nombre et capacité des hébergements touristiques au 1er janvier 2026 »
// « Les campings d’outre-mer ne sont pas recensés » : Insee, documentation de l’enquête de fréquentation, https://www.insee.fr/fr/metadonnees/source/operation/s2287/coherence-comparabilite — « La fréquentation des campings n’est pas enquêtée dans les Doms »
// Point de vigilance : la documentation de l’enquête écrit « au moins 10 emplacements » ; le texte suit la rubrique « Champ » du fichier utilisé.
export const nombreCampingsTooltipText = (
  <Body weight="bold" size="sm">
    Le chiffre compte les campings de plus de 10 emplacements au 1er janvier
    2026, qu’ils soient classés (de 1 à 5 étoiles) ou non. Les campings
    d’outre-mer ne sont pas recensés.
  </Body>
);

// Sources du texte : DGE, Gestion de l'eau dans le secteur du tourisme, 2024, https://www.entreprises.gouv.fr/files/files/Publications/2024/Etudes/synthese-etude-gestion-eau.pdf
// « ratios moyens […] multipliés par le volume d'activité » : p. 3 du PDF — « Les échanges réalisés ont permis d'estimer des ratios de prélèvement en eau qui, combinés avec des données sectorielles […], ont permis une évaluation des prélèvements en eau par secteur »
// « en France métropolitaine » : p. 2 — « cette étude porte sur les filières reliées en totalité ou en partie au secteur du tourisme en France métropolitaine »
// « les repas servis aux touristes » : p. 6 — restauration, « La part touristique a été calculée en croisant les données des établissements ouverts toute l'année, pour lesquels 23 % des repas sont servis aux touristes d'après l'Insee »
// « résidences secondaires […] famille ou des amis » : p. 5 — autres hébergements, « hébergements non marchands (résidences secondaires, hébergement chez de la famille ou des amis) »
export const eauPreleveeTourismeTooltipText = (
  <Body weight="bold" size="sm">
    Ce chiffre est une estimation de la Direction générale des Entreprises
    (DGE). Pour chaque activité touristique, elle a multiplié un volume
    moyen d’eau prélevée (par nuitée, par repas servi, par golf…) par le
    volume d’activité en France métropolitaine. Seule la part touristique de
    chaque activité est comptée, par exemple les repas servis aux touristes
    dans la restauration. L’hébergement comprend aussi les résidences
    secondaires et l’hébergement chez la famille ou des amis.
    <br></br>
    <br></br>
    Pour en savoir plus, consultez la{' '}
    <a
      href="https://www.entreprises.gouv.fr/files/files/Publications/2024/Etudes/synthese-etude-gestion-eau.pdf"
      target="_blank"
      rel="noopener noreferrer"
    >
      synthèse de la DGE (2024)
    </a>
    .
  </Body>
);

export const restrictionsEauTourismeTooltipText = (
  <Body weight="bold" size="sm">
    Il s’agit du nombre de jours, du 1er juin au 30 septembre, où au moins une
    commune du territoire accueillant un camping, un hôtel, un golf ou une
    station de ski était
    en alerte renforcée ou en crise, d’après les arrêtés de restriction pris
    par les préfets. À l’échelle d’une commune, le chiffre porte sur toutes
    les communes de son EPCI. Les mesures citées sont les mesures minimales du
    guide national : chaque département peut les adapter.
  </Body>
);
