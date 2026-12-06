// Análisis «Materiales críticos» de VETA (módulo de analisis.html, interfaz en js/analisis.js).
// Dos partes separadas (Juan, 6-dic: «la literatura y series por un lado y luego visor de los críticos en cada época»),
// con vistas que llenan el centro sin scroll de página:
//  A · Literatura y series: (1) qué es crítico según la literatura y las listas, con la matriz clásica en esquema; (2) las
//      22 listas oficiales de la tabla b10 del documento de trabajo, materia por lista, y sus altas y bajas; (3) la historia
//      de cada materia en la base (producción mundial, relevos, cuotas e índice de Herfindahl-Hirschman desde 1850, y el
//      mapa de un año); (4) las gráficas que usa la literatura sobre criticidad, rehechas con las series de la base.
//  B · Críticos en cada época: un solo criterio, declarado, citado y constante (la concentración del suministro; por
//      defecto, un territorio con más del 65 % de la extracción mundial, la referencia del art. 5.1.b del Reglamento (UE)
//      2024/1252 trasladada a la extracción) aplicado a cada materia con serie en las bases y a cada año desde 1850:
//      (5) matriz materia × decenio; (6) la lista de una época en fichas; (7) entradas y salidas año a año; (8) el criterio
//      y lo que deja fuera.
// Citas: solo afirmaciones con veredicto «verified» de docs/research/06-09 del documento de trabajo de materiales, con su
// referencia exacta. El visor no estima nada: divide, ordena, cuenta, suma territorios y eleva al cuadrado cifras de la base.
import {
  producto, valor, num, pct, cantidad, escalaUnidad, tip, geoMundo, centroidePrincipal, PUNTOS_EXTRA, esc, ESTADO, HEX,
  ranking,
} from '../comun.js';
import { pintarFicha, claveIcono, familiaDe, iconoSVG } from '../iconos.js';

export const meta = {
  id: 'criticos', titulo: 'Materiales críticos', grupo: 'Materiales críticos',
  resumen: 'la literatura y las series, y qué habría sido crítico en cada época con un criterio fijo',
};

// ───────── referencias (exactas, de las fichas de referencias del documento de trabajo) ─────────
const REF = {
  nrc2008: ['National Research Council (2008)', 'Minerals, Critical Minerals, and the U.S. Economy. Washington, DC: The National Academies Press. doi:10.17226/12034', 'https://doi.org/10.17226/12034'],
  ec2010: ['Comisión Europea (2010)', 'Critical raw materials for the EU. Report of the Ad-hoc Working Group on defining critical raw materials. Bruselas: DG Empresa e Industria, junio de 2010', 'https://ec.europa.eu/docsroom/documents/5662/attachments/1/translations/en/renditions/native'],
  ec2011: ['Comisión Europea (2011)', 'Tackling the challenges in commodity markets and on raw materials. COM(2011) 25 final, 2-2-2011', 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52011DC0025'],
  ec2020: ['Comisión Europea (2020)', 'Critical Raw Materials Resilience: Charting a Path towards greater Security and Sustainability. COM(2020) 474 final, 3-9-2020', 'https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52020DC0474'],
  ue2024: ['Reglamento (UE) 2024/1252', 'Reglamento (UE) 2024/1252 del Parlamento Europeo y del Consejo, de 11 de abril de 2024, por el que se establece un marco para garantizar un suministro seguro y sostenible de materias primas fundamentales (Ley de Materias Primas Críticas). DO L 2024/1252, 3-5-2024', 'https://eur-lex.europa.eu/eli/reg/2024/1252/oj'],
  us2018: ['Departamento del Interior de EE. UU. (2018)', 'Final List of Critical Minerals 2018. Federal Register 83 FR 23295-23296, 18-5-2018', 'https://www.federalregister.gov/documents/2018/05/18/2018-10667/final-list-of-critical-minerals-2018'],
  nassar2021: ['Nassar y Fortier (2021)', 'Nassar, N.T.; Fortier, S.M. Methodology and technical input for the 2021 review and revision of the U.S. Critical Minerals List. U.S. Geological Survey Open-File Report 2021-1045. doi:10.3133/ofr20211045', 'https://doi.org/10.3133/ofr20211045'],
  nassar2025: ['Nassar et al. (2025)', 'Nassar, N.T.; Pineault, D.; Allen, S.M. et al. Methodology and technical input for the 2025 U.S. List of Critical Minerals. U.S. Geological Survey Open-File Report 2025-1047. doi:10.3133/ofr20251047', 'https://doi.org/10.3133/ofr20251047'],
  lusty2021: ['Lusty et al. (2021)', 'Lusty, P.A.J.; Shaw, R.A.; Gunn, A.G.; Idoine, N.E. UK criticality assessment of technology critical minerals and metals. British Geological Survey, Commissioned Report CR/21/120N', 'https://nora.nerc.ac.uk/id/eprint/535664/'],
  mudd2024: ['Mudd et al. (2024)', 'Mudd, G.; Josso, P.; Shaw, R. et al. UK 2024 criticality assessment. British Geological Survey, Open Report OR/24/059', 'https://nora.nerc.ac.uk/id/eprint/539735/'],
  nrcan2021: ['Natural Resources Canada (2021)', 'Canada Announces Critical Minerals List. Comunicado de prensa, 11-3-2021', 'https://www.canada.ca/en/natural-resources-canada/news/2021/03/canada-announces-critical-minerals-list.html'],
  nrcan2024: ['Natural Resources Canada (2024)', 'Critical minerals: an opportunity for Canada (página web; lista de 34 minerales)', 'https://www.canada.ca/en/campaign/critical-minerals-in-canada/critical-minerals-an-opportunity-for-canada.html'],
  ga2026: ['Geoscience Australia (2026)', 'Critical minerals in Australia (página web, actualizada el 19-10-2026)', 'https://www.ga.gov.au/scientific-topics/minerals/critical-minerals/critical-minerals-in-australia'],
  irena2023: ['IRENA (2023)', 'Agencia Internacional de Energías Renovables. Geopolitics of the energy transition: Critical materials. Abu Dabi: IRENA', null],
  hayes2018: ['Hayes y McCullough (2018)', 'Hayes, S.M.; McCullough, E.A. Critical minerals: A review of elemental trends in comprehensive criticality studies. Resources Policy 59: 192-199. doi:10.1016/j.resourpol.2018.06.015', 'https://doi.org/10.1016/j.resourpol.2018.06.015'],
  iea2025: ['AIE (2025)', 'Agencia Internacional de la Energía. Global Critical Minerals Outlook 2025 (mayo de 2025; versión revisada de junio de 2025). París: AIE', 'https://www.iea.org/reports/global-critical-minerals-outlook-2025'],
  iea2022id: ['AIE (2022)', 'Agencia Internacional de la Energía. Prohibition of the export of nickel ore (Indonesia). Base de datos de políticas de la AIE', 'https://www.iea.org/policies/16084'],
  usgs2026: ['USGS (2026)', 'U.S. Geological Survey. Mineral Commodity Summaries 2026. doi:10.3133/mcs2026', 'https://pubs.usgs.gov/periodicals/mcs2026/mcs2026.pdf'],
  haxel2002: ['Haxel, Hedrick y Orris (2002)', 'Haxel, G.B.; Hedrick, J.B.; Orris, G.J. Rare earth elements—critical resources for high technology. U.S. Geological Survey Fact Sheet 087-02. doi:10.3133/fs08702', 'https://pubs.usgs.gov/fs/2002/fs087-02/fs087-02.pdf'],
  gulley2022: ['Gulley (2022)', 'Gulley, A.L. One hundred years of cobalt production in the Democratic Republic of the Congo. Resources Policy 79: 103007. doi:10.1016/j.resourpol.2022.103007', 'https://doi.org/10.1016/j.resourpol.2022.103007'],
  bradley2017: ['Bradley et al. (2017)', 'Bradley, D.C.; Stillings, L.L.; Jaskula, B.W.; Munk, L.; McCauley, A.D. Lithium. En Critical Mineral Resources of the United States, U.S. Geological Survey Professional Paper 1802, cap. K. doi:10.3133/pp1802k', 'https://pubs.usgs.gov/pp/1802/k/pp1802k.pdf'],
  kelley2017: ['Kelley et al. (2017)', 'Kelley, K.D.; Scott, C.; Polyak, D.E.; Kimball, B.E. Vanadium. En Critical Mineral Resources of the United States, U.S. Geological Survey Professional Paper 1802, cap. U. doi:10.3133/pp1802u', 'https://pubs.usgs.gov/pp/1802/u/pp1802u.pdf'],
  wto431: ['OMC (2015)', 'Organización Mundial del Comercio. DS431: China — Measures Related to the Exportation of Rare Earths, Tungsten and Molybdenum (página del asunto)', 'https://www.wto.org/english/tratop_e/dispu_e/cases_e/ds431_e.htm'],
  caruana2001: ['Caruana y Rockoff (2001)', 'Caruana, L.; Rockoff, H. A Wolfram in Sheep’s Clothing: U.S. Economic Warfare in Spain, 1940–1944. NBER Historical Working Paper 132. doi:10.3386/h0132', 'https://www.nber.org/system/files/working_papers/h0132/h0132.pdf'],
  sutphin1990: ['Sutphin, Sabin y Reed (1990)', 'Sutphin, D.M.; Sabin, A.E.; Reed, B.L. International strategic minerals inventory summary report—tin. U.S. Geological Survey Circular 930-J. doi:10.3133/cir930j', 'https://pubs.usgs.gov/circ/1990/0930j/report.pdf'],
  loc1989: ['Hudson y Hanratty (1989)', 'Hudson, R.A.; Hanratty, D.M. (eds.). Bolivia: A Country Study. Washington: Library of Congress, Federal Research Division', 'https://countrystudies.us/bolivia/13.htm'],
  loc1994: ['Hudson (1994)', 'Hudson, R.A. (ed.). Chile: A Country Study. Washington: Library of Congress, Federal Research Division', 'https://countrystudies.us/chile/71.htm'],
  codelco: ['Codelco', 'Corporación Nacional del Cobre de Chile. «Historia» (página web)', 'https://www.codelco.com/nosotros/la-corporacion/historia'],
  pascual2008: ['Pascual (2008)', 'Pascual i Domènech, P. La industria del cobre en España I. De 1900 a 1975. Revista de Historia Industrial 17(37): 57-83', 'https://revistes.ub.edu/index.php/HistoriaIndustrial/article/view/19923'],
  sanchez2005: ['Sánchez Picón (2005)', 'Sánchez Picón, A. Un imposible capitalismo: empresas, tradiciones organizativas y marco institucional en la minería del plomo española del siglo XIX. Revista de Historia Industrial 14(29): 13-54', 'https://revistes.ub.edu/index.php/HistoriaIndustrial/article/view/19605'],
  barham1994: ['Barham y Coomes (1994)', 'Barham, B.L.; Coomes, O.T. Reinterpreting the Amazon rubber boom: investment, the state, and Dutch disease. Latin American Research Review 29(2): 73-109. doi:10.1017/s0023879100024134', 'https://doi.org/10.1017/s0023879100024134'],
  whitford1924: ['Whitford (1924)', 'Whitford, H.N. The Crude Rubber Supply: an International Problem. Foreign Affairs, junio de 1924', 'https://www.foreignaffairs.com/articles/1924-06-15/crude-rubber-supply-international-problem'],
  doe: ['Departamento de Energía de EE. UU.', 'Manhattan Project: Uranium Mines (historia del Proyecto Manhattan, OSTI)', 'https://www.osti.gov/opennet/manhattan-project-history/Places/Other/uranium-mines.html'],
  lebre2020: ['Lèbre et al. (2020)', 'Lèbre, É.; Stringer, M.; Svobodova, K. et al. The social and environmental complexities of extracting energy transition metals. Nature Communications 11: 4823. doi:10.1038/s41467-020-18661-9', 'https://doi.org/10.1038/s41467-020-18661-9'],
  owen2022: ['Owen et al. (2022)', 'Owen, J.R.; Kemp, D.; Lechner, A.M. et al. Energy transition minerals and their intersection with land-connected peoples. Nature Sustainability 6(2): 203-211. doi:10.1038/s41893-022-00994-6', 'https://doi.org/10.1038/s41893-022-00994-6'],
  vosko2022: ['Voskoboynik y Andreucci (2022)', 'Voskoboynik, D.M.; Andreucci, D. Greening extractivism: Environmental discourses and resource governance in the ‘Lithium Triangle’. Environment and Planning E 5(2): 787-809. doi:10.1177/25148486211006345', 'https://doi.org/10.1177/25148486211006345'],
  b10: ['listas recopiladas en el documento de trabajo', 'Recopilación de 27 listas oficiales de materias críticas (UE 2011-2024, EE. UU. 2018-2025, China 2016, Japón 2020, Canadá 2021-2024, Australia 2023-2024, Reino Unido 2021-2025, India 2023, AIE 2021-2025) a partir de sus documentos; documento de trabajo de Juan Infante-Amate sobre extracción de materiales, en preparación (3-11-2026)', null],
};
const cita = (k, loc) => `<span class="cita">(${REF[k][0]}${loc ? `, ${loc}` : ''})</span>`;
function listaRefs(keys) {
  return `<ol class="cr2-refs">${[...new Set(keys)].map((k) => {
    const [a, t, u] = REF[k];
    return `<li>${esc(a)}. ${esc(t)}.${u ? ` <a href="${u}" target="_blank" rel="noopener">Enlace</a>.` : ''}</li>`;
  }).join('')}</ol>`;
}

// ───────── las listas de la UE (Reglamento 2024/1252), texto español del DO (de la primera versión de la página) ─────────
const ANEXO_I = [
  ['a', 'bauxita/alúmina/aluminio', 'aluminium'], ['b', 'bismuto', 'bismuth'], ['c', 'boro (calidad de metalurgia)', 'boron'],
  ['d', 'cobalto', 'cobalt'], ['e', 'cobre', 'copper'], ['f', 'galio', 'gallium'], ['g', 'germanio', 'germanium'],
  ['h', 'litio (calidad de batería)', 'lithium'], ['i', 'metal de magnesio', 'magnesium'], ['j', 'manganeso (calidad de batería)', 'manganese'],
  ['k', 'grafito (calidad de batería)', 'graphite'], ['l', 'níquel (calidad de batería)', 'nickel'], ['m', 'metales del grupo del platino', 'platinum_group'],
  ['n', 'tierras raras para imanes permanentes (Nd, Pr, Tb, Dy, Gd, Sm y Ce)', 'rare_earths'], ['o', 'silicio metálico', 'silicon'],
  ['p', 'metal de titanio', 'titanium'], ['q', 'wolframio', 'tungsten'],
];
const ANEXO_II = [
  ['a', 'antimonio', 'antimony'], ['b', 'arsénico', 'arsenic'], ['c', 'bauxita/alúmina/aluminio', 'aluminium'], ['d', 'barita', 'barite'],
  ['e', 'berilio', 'beryllium'], ['f', 'bismuto', 'bismuth'], ['g', 'boro', 'boron'], ['h', 'cobalto', 'cobalt'], ['i', 'carbón de coque', null],
  ['j', 'cobre', 'copper'], ['k', 'feldespato', 'feldspar'], ['l', 'fluorita', 'fluorspar'], ['m', 'galio', 'gallium'], ['n', 'germanio', 'germanium'],
  ['o', 'hafnio', null], ['p', 'helio', null], ['q', 'tierras raras pesadas', 'rare_earths'], ['r', 'tierras raras ligeras', 'rare_earths'],
  ['s', 'litio', 'lithium'], ['t', 'magnesio', 'magnesium'], ['u', 'manganeso', 'manganese'], ['v', 'grafito', 'graphite'],
  ['w', 'níquel (calidad de batería)', 'nickel'], ['x', 'niobio', 'niobium'], ['y', 'fosforita', 'phosphate'], ['z', 'fósforo', null],
  ['aa', 'metales del grupo del platino', 'platinum_group'], ['ab', 'escandio', null], ['ac', 'silicio metálico', 'silicon'],
  ['ad', 'estroncio', 'strontium'], ['ae', 'tántalo', 'tantalum'], ['af', 'metal de titanio', 'titanium'], ['ag', 'wolframio', 'tungsten'],
  ['ah', 'vanadio', 'vanadium'],
];
const ESTRATEGICA = new Set(ANEXO_I.map((x) => x[2]));
const CRITICA_UE = new Set(ANEXO_II.map((x) => x[2]).filter(Boolean));

// ───────── de la materia de las listas a la serie de la base ─────────
// Regla (la de la primera versión): la serie de extracción sin procesar; contenido de mina si existe y es continuo; si no,
// mena o bruto; si no, óxido. Solo si la base no tiene etapa sin procesar útil se usa el producto procesado, y se dice.
const MATERIALES = [
  { id: 'aluminium', nombre: 'Bauxita y aluminio', nodo: 'min:aluminium__ore', mats: ['aluminium'], porque: 'La lista nombra la cadena entera (bauxita, alúmina, aluminio). Se enseña su primer eslabón: la bauxita extraída, en masa bruta.' },
  { id: 'bismuth', nombre: 'Bismuto', nodo: 'min:bismuth__mine_content', mats: ['bismuth'], porque: 'Contenido de bismuto de la producción minera.' },
  { id: 'boron', nombre: 'Boro', nodo: 'min:boron__crude', mats: ['boron'], porque: 'La base no tiene el contenido de boro de la mina: se usan los boratos naturales extraídos, en masa bruta.' },
  { id: 'cobalt', nombre: 'Cobalto', nodo: 'min:cobalt__mine_content', mats: ['cobalt'], porque: 'Contenido de cobalto de la producción minera.' },
  { id: 'copper', nombre: 'Cobre', nodo: 'min:copper__mine_content', mats: ['copper'], porque: 'Contenido de cobre de la producción minera.' },
  { id: 'gallium', nombre: 'Galio', nodo: 'min:gallium__metal', mats: ['gallium'], procesado: true, porque: 'El galio sale como subproducto (sobre todo de la alúmina) y no tiene minería propia: la base solo trae el galio metal primario, etapa procesada, desde 2007.' },
  { id: 'germanium', nombre: 'Germanio', nodo: 'min:germanium__metal', mats: ['germanium'], procesado: true, porque: 'Subproducto del cinc y del carbón, sin minería propia: la base trae el germanio metal (etapa procesada).' },
  { id: 'lithium', nombre: 'Litio', nodo: 'min:lithium__mine_content', mats: ['lithium'], porque: 'Contenido de litio de la producción, con las salmueras. Hasta 2011 la base solo trae la cifra de Estados Unidos: no hay cuota. Los minerales y concentrados en masa bruta llegan a 1928, sin las salmueras.' },
  { id: 'magnesium', nombre: 'Magnesio', nodo: 'min:magnesium__crude', mats: ['magnesium'], porque: 'La extracción que la base pone bajo el magnesio es la magnesita, en masa bruta. No todo el magnesio metal sale de la magnesita; el metal primario está entre las otras series.' },
  { id: 'manganese', nombre: 'Manganeso', nodo: 'min:manganese__ore', mats: ['manganese'], porque: 'El contenido de manganeso de la mina tiene un hueco de 2004 a 2018: se usa la mena y el concentrado en masa bruta, continua desde 1909.' },
  { id: 'graphite', nombre: 'Grafito', nodo: 'min:graphite__crude', mats: ['graphite'], porque: 'Grafito natural extraído, en masa bruta. La base no distingue la calidad de batería.' },
  { id: 'nickel', nombre: 'Níquel', nodo: 'min:nickel__mine_content', mats: ['nickel'], porque: 'Contenido de níquel de la producción minera. La base no distingue la calidad de batería.' },
  { id: 'platinum_group', nombre: 'Grupo del platino', nodo: 'min:platinum__mine_content', mats: ['platinum', 'palladium', 'platinum_group', 'platinum_group_other', 'rhodium', 'iridium', 'ruthenium', 'osmium'], porque: 'El total del grupo que trae la base se queda en un solo país (Colombia) desde finales de los noventa: se enseña el platino de mina. El paladio y los demás están entre las otras series.' },
  { id: 'rare_earths', nombre: 'Tierras raras', nodo: 'min:rare_earths__oxide_reo', mats: ['rare_earths'], porque: 'Contenido en óxidos (REO), desde 1975. La base no separa pesadas, ligeras ni las de imanes. Los concentrados en masa bruta llegan a 1902, pero sin China.' },
  { id: 'silicon', nombre: 'Silicio metálico', nodo: 'min:silicon__metal', mats: ['silicon'], procesado: true, porque: 'El silicio metal no tiene mena propia en la base: se usa el silicio metal producido, etapa procesada, desde 1970.' },
  { id: 'titanium', nombre: 'Titanio', nodo: 'min:titanium__ore', mats: ['titanium'], porque: 'La lista nombra el metal; aquí va la extracción de sus menas (ilmenita, rutilo y leucoxeno, en masa bruta), que van sobre todo a pigmento.' },
  { id: 'tungsten', nombre: 'Wolframio', nodo: 'min:tungsten__mine_content', mats: ['tungsten'], porque: 'Contenido de wolframio de la producción minera.' },
  { id: 'antimony', nombre: 'Antimonio', nodo: 'min:antimony__mine_content', mats: ['antimony'], porque: 'Contenido de antimonio de la producción minera.' },
  { id: 'arsenic', nombre: 'Arsénico', nodo: 'min:arsenic__compound', mats: ['arsenic'], procesado: true, porque: 'La base apenas tiene arsénico de mina: se usa el trióxido de arsénico, la forma en que se ha contado su producción (etapa procesada).' },
  { id: 'barite', nombre: 'Barita', nodo: 'min:barite__crude', mats: ['barite'], porque: 'Barita extraída, bruta y comercializable, en masa bruta.' },
  { id: 'beryllium', nombre: 'Berilio', nodo: 'min:beryllium__ore', mats: ['beryllium'], porque: 'El contenido de berilio de la mina empieza en 2021; para la historia larga, el berilo y sus concentrados, en masa bruta, desde 1935.' },
  { id: 'feldspar', nombre: 'Feldespato', nodo: 'min:feldspar__crude', mats: ['feldspar'], porque: 'Feldespato extraído, bruto y comercializable, en masa bruta.' },
  { id: 'fluorspar', nombre: 'Fluorita', nodo: 'min:fluorspar__crude', mats: ['fluorspar'], porque: 'Fluorita comercializable, en masa bruta.' },
  { id: 'niobium', nombre: 'Niobio', nodo: 'min:niobium__mine_content', mats: ['niobium', 'tantalum_niobium'], porque: 'Contenido de niobio de la mina, solo desde 2012. Antes, la base cuenta tántalo y niobio juntos en sus concentrados (otra serie).' },
  { id: 'phosphate', nombre: 'Fosforita', nodo: 'min:phosphate__crude', mats: ['phosphate'], porque: 'Roca fosfórica extraída, en masa bruta. La serie en P₂O₅ está entre las otras.' },
  { id: 'strontium', nombre: 'Estroncio', nodo: 'min:strontium__crude', mats: ['strontium'], porque: 'Celestina extraída (el mineral del estroncio), en masa bruta.' },
  { id: 'tantalum', nombre: 'Tántalo', nodo: 'min:tantalum__mine_content', mats: ['tantalum', 'tantalum_niobium'], porque: 'Contenido de tántalo de la mina, solo desde 2012. Antes, tántalo y niobio van juntos en sus concentrados (otra serie).' },
  { id: 'vanadium', nombre: 'Vanadio', nodo: 'min:vanadium__mine_content', mats: ['vanadium'], porque: 'Contenido de vanadio de la producción minera.' },
  // en otras listas (EE. UU., Canadá, Australia, Reino Unido, India, China, Japón o listas europeas anteriores)
  { id: 'tin', nombre: 'Estaño', nodo: 'min:tin__mine_content', mats: ['tin'], porque: 'Contenido de estaño de la producción minera.' },
  { id: 'zinc', nombre: 'Cinc', nodo: 'min:zinc__mine_content', mats: ['zinc'], porque: 'Contenido de cinc de la producción minera.' },
  { id: 'lead', nombre: 'Plomo', nodo: 'min:lead__mine_content', mats: ['lead'], porque: 'Contenido de plomo de la producción minera.' },
  { id: 'chromium', nombre: 'Cromo', nodo: 'min:chromium__ore', mats: ['chromium'], porque: 'Cromita (mena y concentrado), en masa bruta. El contenido en Cr₂O₃ está entre las otras series.' },
  { id: 'molybdenum', nombre: 'Molibdeno', nodo: 'min:molybdenum__mine_content', mats: ['molybdenum'], porque: 'Contenido de molibdeno de la producción minera.' },
  { id: 'silver', nombre: 'Plata', nodo: 'min:silver__mine_content', mats: ['silver'], porque: 'Contenido de plata de la producción minera.' },
  { id: 'gold', nombre: 'Oro', nodo: 'min:gold__mine_content', mats: ['gold'], porque: 'Contenido de oro de la producción minera.' },
  { id: 'iron', nombre: 'Hierro', nodo: 'min:iron__ore', mats: ['iron'], porque: 'Mena y concentrado de hierro, en masa bruta: la serie más larga, desde 1850. El contenido de hierro empieza en 1900 y está entre las otras.' },
  { id: 'uranium', nombre: 'Uranio', nodo: 'min:uranium__mine_content', mats: ['uranium'], porque: 'Contenido de uranio de la producción minera, desde 1955.' },
  { id: 'zirconium', nombre: 'Circonio', nodo: 'min:zirconium__ore', mats: ['zirconium'], porque: 'Circón y concentrados, en masa bruta.' },
  { id: 'potash', nombre: 'Potasa', nodo: 'min:potash__oxide_k2o', mats: ['potash'], porque: 'Contenido en K₂O de la potasa extraída. Las sales brutas solo llegan a 1969.' },
  { id: 'indium', nombre: 'Indio', nodo: 'min:indium__refined', mats: ['indium'], procesado: true, porque: 'Subproducto, sobre todo del cinc: la base solo trae el indio refinado (etapa procesada).' },
  { id: 'tellurium', nombre: 'Telurio', nodo: 'min:tellurium__refined', mats: ['tellurium'], procesado: true, porque: 'Subproducto del refino del cobre: la base solo trae el telurio refinado (etapa procesada).' },
  { id: 'selenium', nombre: 'Selenio', nodo: 'min:selenium__refined', mats: ['selenium'], procesado: true, porque: 'Subproducto del refino del cobre: la base solo trae el selenio refinado (etapa procesada).' },
  { id: 'cadmium', nombre: 'Cadmio', nodo: 'min:cadmium__refined', mats: ['cadmium'], procesado: true, porque: 'Subproducto del cinc: la base solo trae el cadmio metal refinado (etapa procesada).' },
  { id: 'rhenium', nombre: 'Renio', nodo: 'min:rhenium__metal', mats: ['rhenium'], procesado: true, porque: 'Subproducto del molibdeno: la base trae el renio recuperado (etapa procesada).' },
  { id: 'natural_rubber', nombre: 'Caucho natural', nodo: 'agr:836', mats: [], porque: 'Caucho natural de la base agraria (producción de cultivo, en toneladas). La base agraria no publica total mundial: el total es la suma de los países.' },
];
const MAT = new Map(MATERIALES.map((m) => [m.id, m]));
// Materias de las listas sin serie en las bases (nunca se inventan).
const SIN_SERIE = 'carbón de coque, hafnio, helio, fósforo elemental, escandio, cesio, rubidio, talio y compuestos de sodio';
// Fila de la tabla b10 → materia de esta página
const FILA_MAT = {
  cobalt: 'cobalt', 'rare earth elements': 'rare_earths', graphite: 'graphite', tungsten: 'tungsten', antimony: 'antimony',
  'platinum group metals': 'platinum_group', lithium: 'lithium', gallium: 'gallium', niobium: 'niobium', tantalum: 'tantalum',
  germanium: 'germanium', magnesium: 'magnesium', indium: 'indium', bismuth: 'bismuth', vanadium: 'vanadium', silicon: 'silicon',
  titanium: 'titanium', beryllium: 'beryllium', fluorspar: 'fluorspar', nickel: 'nickel', aluminium: 'aluminium', manganese: 'manganese',
  chromium: 'chromium', tellurium: 'tellurium', tin: 'tin', copper: 'copper', zirconium: 'zirconium', rhenium: 'rhenium', boron: 'boron',
  barite: 'barite', molybdenum: 'molybdenum', 'phosphate rock': 'phosphate', arsenic: 'arsenic', potash: 'potash', uranium: 'uranium',
  zinc: 'zinc', strontium: 'strontium', selenium: 'selenium', iron: 'iron', 'natural rubber': 'natural_rubber', magnesite: 'magnesium',
  cadmium: 'cadmium', feldspar: 'feldspar', gold: 'gold', silver: 'silver', lead: 'lead',
};

// ───────── Listas oficiales: tabla b10 del documento de trabajo (generada por script; no editar a mano) ─────────
// Fuente: b10_criticos_hoy__listas.csv, __matriz.csv y __cambios_listas.csv (3-nov-2026), que recopilan 27 listas
// oficiales desde sus documentos. LISTAS: las 22 columnas; t = tipo (c crítica · e estratégica o de reserva · f de
// foco o crecimiento); n = entradas del documento; rec = «declarado» o «ítems enumerados»; g = filas (grupos).
const LISTAS = [
  {"id": "EU_2011", "et": "UE 2011", "jur": "UE", "anio": 2011, "fecha": 2011.09, "t": "c", "n": 14, "rec": "declarado", "g": 14, "doc": "Communication COM(2011) 25 final 'Tackling the challenges in commodity markets and on raw materials' (Annex: list of 14 critical raw materials; list from the June 2010 Ad-hoc Working Group report)", "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52011DC0025"},
  {"id": "EU_2014", "et": "UE 2014", "jur": "UE", "anio": 2014, "fecha": 2014.4, "t": "c", "n": 20, "rec": "declarado", "g": 19, "doc": "Communication COM(2014) 297 final 'On the review of the list of critical raw materials for the EU and the implementation of the Raw Materials Initiative' (Annex 1)", "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52014DC0297"},
  {"id": "EU_2017", "et": "UE 2017", "jur": "UE", "anio": 2017, "fecha": 2017.7, "t": "c", "n": 27, "rec": "declarado", "g": 26, "doc": "Communication COM(2017) 490 final 'on the 2017 list of Critical Raw Materials for the EU' (Annex 1)", "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52017DC0490"},
  {"id": "EU_2020", "et": "UE 2020", "jur": "UE", "anio": 2020, "fecha": 2020.68, "t": "c", "n": 30, "rec": "declarado", "g": 29, "doc": "Communication COM(2020) 474 final 'Critical Raw Materials Resilience: Charting a Path towards greater Security and Sustainability' (s.1 list; Annex 1)", "url": "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:52020DC0474"},
  {"id": "EU_2023_critical", "et": "UE 2023", "jur": "UE", "anio": 2023, "fecha": 2023.2, "t": "c", "n": 34, "rec": "ítems enumerados", "g": 33, "doc": "Regulation (EU) 2024/1252 (Critical Raw Materials Act), Annex II Section 1 'List of critical raw materials' (list of the 2023 assessment, enacted 11 April 2024; OJ L 3.5.2024)", "url": "https://eur-lex.europa.eu/eli/reg/2024/1252/oj"},
  {"id": "US_2018", "et": "EE. UU. 2018", "jur": "EE. UU.", "anio": 2018, "fecha": 2018.38, "t": "c", "n": 35, "rec": "declarado", "g": 35, "doc": "Final List of Critical Minerals 2018 (83 FR 23295, 18 May 2018)", "url": "https://www.federalregister.gov/documents/2018/05/18/2018-10667/final-list-of-critical-minerals-2018"},
  {"id": "US_2022", "et": "EE. UU. 2022", "jur": "EE. UU.", "anio": 2022, "fecha": 2022.15, "t": "c", "n": 50, "rec": "declarado", "g": 32, "doc": "2022 Final List of Critical Minerals (87 FR 10381, 24 Feb 2022)", "url": "https://www.federalregister.gov/documents/2022/02/24/2022-04027/2022-final-list-of-critical-minerals"},
  {"id": "US_2025", "et": "EE. UU. 2025", "jur": "EE. UU.", "anio": 2025, "fecha": 2025.85, "t": "c", "n": 60, "rec": "declarado", "g": 42, "doc": "Final 2025 List of Critical Minerals (90 FR 50494, 7 Nov 2025)", "url": "https://www.federalregister.gov/documents/2025/11/07/2025-19813/final-2025-list-of-critical-minerals"},
  {"id": "CN_2016", "et": "China 2016", "jur": "China", "anio": 2016, "fecha": 2016.85, "t": "e", "n": 24, "rec": "declarado", "g": 20, "doc": "全国矿产资源规划（2016—2020年）(National Mineral Resources Plan 2016-2020), 专栏3 战略性矿产目录（24种）", "url": "https://www.ndrc.gov.cn/fggz/fzzlgh/gjjzxgh/201705/t20170511_1196755.html"},
  {"id": "JP_2020_stockpile", "et": "Japón 2020", "jur": "Japón", "anio": 2020, "fecha": 2020.5, "t": "e", "n": 34, "rec": "declarado", "g": 34, "doc": "レアメタル備蓄制度の見直しについて（参考）, 資料5-2, 第29回 総合資源エネルギー調査会 資源・燃料分科会 (1 July 2020): national rare-metal stockpile scope '34鉱種（55元素）'", "url": "https://www.meti.go.jp/shingikai/enecho/shigen_nenryo/pdf/029_05_02.pdf"},
  {"id": "CA_2021", "et": "Canadá 2021", "jur": "Canadá", "anio": 2021, "fecha": 2021.2, "t": "c", "n": 31, "rec": "declarado", "g": 31, "doc": "Canada's Critical Minerals List (announced 11 March 2021; 31 minerals) as reproduced in Annex A of The Canadian Critical Minerals Strategy (Dec 2022), text version on the official Strategy page", "url": "https://www.canada.ca/en/campaign/critical-minerals-in-canada/canadian-critical-minerals-strategy.html"},
  {"id": "CA_2024", "et": "Canadá 2024", "jur": "Canadá", "anio": 2024, "fecha": 2024.44, "t": "c", "n": 34, "rec": "declarado", "g": 34, "doc": "Canada's critical minerals list (updated 10 June 2024; page 'Critical minerals: an opportunity for Canada') and news release 'Government of Canada Releases Updated Critical Minerals List'", "url": "https://www.canada.ca/en/campaign/critical-minerals-in-canada/critical-minerals-an-opportunity-for-canada.html"},
  {"id": "AU_2023_06", "et": "Australia 2023 jun", "jur": "Australia", "anio": 2023, "fecha": 2023.45, "t": "c", "n": 26, "rec": "declarado", "g": 26, "doc": "Australia's Critical Minerals List as viewed 29 June 2023 (Appendix C, Table C.1, Joint Standing Committee on Trade and Investment Growth, 'Green Energy Superpower' inquiry report); the Critical Minerals Strategy 2023-2030 (June 2023) states 26 minerals", "url": "https://www.aph.gov.au/Parliamentary_Business/Committees/Joint/Joint_Standing_Committee_on_Trade_and_Investment_Growth/GreenEnergySuperpower/Report/C_Australian_list_of_critical_minerals"},
  {"id": "AU_2023_12", "et": "Australia 2023 dic", "jur": "Australia", "anio": 2023, "fecha": 2023.95, "t": "c", "n": 30, "rec": "ítems enumerados", "g": 30, "doc": "Australian Critical Minerals Map 2023 (Geoscience Australia metadata record): 'As at December 2023, the Australian critical minerals list comprised ...'", "url": "https://ecat.ga.gov.au/geonetwork/srv/api/records/23ea6695-0342-45d2-a143-bad74be17f96"},
  {"id": "AU_2024_02", "et": "Australia 2024 feb", "jur": "Australia", "anio": 2024, "fecha": 2024.13, "t": "c", "n": 31, "rec": "declarado", "g": 31, "doc": "Australia's Critical Minerals List as updated 20 February 2024 (Parliamentary Library policy brief 'Critical minerals in Australia', Box 1; Geoscience Australia 'Critical minerals in Australia')", "url": "https://www.ga.gov.au/scientific-topics/minerals/critical-minerals/critical-minerals-in-australia"},
  {"id": "UK_2021", "et": "Reino Unido 2021", "jur": "Reino Unido", "anio": 2021, "fecha": 2021.9, "t": "c", "n": 18, "rec": "declarado", "g": 17, "doc": "UK criticality assessment of technology critical minerals and metals (BGS Commissioned Report CR/21/120N, Dec 2021): 'UK Critical Minerals List 2021'", "url": "https://nora.nerc.ac.uk/id/eprint/535664/"},
  {"id": "UK_2022", "et": "Reino Unido 2022", "jur": "Reino Unido", "anio": 2022, "fecha": 2022.55, "t": "c", "n": 18, "rec": "declarado", "g": 17, "doc": "Resilience for the Future: The United Kingdom's Critical Minerals Strategy (BEIS, 22 July 2022; withdrawn 22 Nov 2025), p.11: cohort 'with high criticality for the UK'", "url": "https://assets.publishing.service.gov.uk/media/62f36bafe90e07714288b188/resilience_for_the_future_the_uks_critical_minerals_strategy.pdf"},
  {"id": "UK_2024", "et": "Reino Unido 2024", "jur": "Reino Unido", "anio": 2024, "fecha": 2024.85, "t": "c", "n": 34, "rec": "declarado", "g": 31, "doc": "UK 2024 criticality assessment (BGS Open Report OR/24/059, Mudd et al., Nov 2024), Table 11 '2024 critical minerals list for the UK' (= Table 1)", "url": "https://nora.nerc.ac.uk/id/eprint/539735/"},
  {"id": "UK_2025_growth", "et": "Reino Unido 2025", "jur": "Reino Unido", "anio": 2025, "fecha": 2025.89, "t": "f", "n": 24, "rec": "ítems enumerados", "g": 23, "doc": "Vision 2035: Critical Minerals Strategy (DBT, 22 Nov 2025), Figure 1 (p.41): 'Critical & Growth Minerals' (19) + 'Growth Minerals' (5) = UK first growth minerals list", "url": "https://www.gov.uk/government/publications/uk-critical-minerals-strategy"},
  {"id": "IN_2023", "et": "India 2023", "jur": "India", "anio": 2023, "fecha": 2023.45, "t": "c", "n": 30, "rec": "declarado", "g": 30, "doc": "Critical Minerals for India: Report of the Committee on Identification of Critical Minerals (Ministry of Mines, June 2023), p.11 of PDF", "url": "https://mines.gov.in/admin/storage/app/uploads/649d4212cceb01688027666.pdf"},
  {"id": "IEA_2021_focus", "et": "AIE 2021", "jur": "AIE", "anio": 2021, "fecha": 2021.37, "t": "f", "n": 5, "rec": "declarado", "g": 5, "doc": "The Role of Critical Minerals in Clean Energy Transitions (IEA, May 2021; revised March 2022), Annex 'Minerals in scope': focus minerals", "url": "https://www.iea.org/reports/the-role-of-critical-minerals-in-clean-energy-transitions"},
  {"id": "IEA_2025_focus", "et": "AIE 2025", "jur": "AIE", "anio": 2025, "fecha": 2025.38, "t": "f", "n": 6, "rec": "declarado", "g": 6, "doc": "Global Critical Minerals Outlook 2025 (IEA, May 2025; revised June 2025), 'Scope of the analyses and scenarios' (p.14): key energy minerals", "url": "https://www.iea.org/reports/global-critical-minerals-outlook-2025"},
];
const SUBLISTAS = [
  {"id": "AU_2023_12_strategic", "col": "AU_2023_12", "et": "Australia 2023 dic: lista de materiales estratégicos (dic-2023)", "n": 6, "doc": "Australia's Strategic Materials List as first published (Dec 2023, 6 materials); text of Geoscience Australia 'Australia's Identified Mineral Resources 2024' (data year 2023), Introduction"},
  {"id": "AU_2024_02_strategic", "col": "AU_2024_02", "et": "Australia 2024 feb: lista de materiales estratégicos (feb-2024)", "n": 5, "doc": "Australia's Strategic Materials List (published Dec 2023 with 6 materials incl. nickel; 5 after nickel moved to the Critical Minerals List on 20 Feb 2024); text of Geoscience Australia 'Australia's Identified Mineral Resources 2023', Introduction"},
  {"id": "CA_2022_priority", "col": "CA_2021", "et": "Canadá 2021: seis minerales priorizados por la Estrategia de dic-2022 (sobre la lista de 2021)", "n": 6, "doc": "The Canadian Critical Minerals Strategy (Dec 2022): six critical minerals 'initially prioritized' (Critical minerals in Canada, p.9)"},
  {"id": "EU_2023_strategic", "col": "EU_2023_critical", "et": "UE 2023: materias primas estratégicas (Reglamento 2024/1252, anexo I)", "n": 17, "doc": "Regulation (EU) 2024/1252 (Critical Raw Materials Act), Annex I Section 1 'List of strategic raw materials' (OJ L 3.5.2024)"},
  {"id": "UK_2022_watchlist", "col": "UK_2022", "et": "Reino Unido 2022: lista de vigilancia de la Estrategia de 2022", "n": 5, "doc": "Resilience for the Future (2022), p.11: Critical Minerals Expert Committee's first 'watchlist' of minerals deemed to be increasing in criticality"},
];
// MATRIZ: [clave, nombre, listas principales (de 22), listas con sublistas (de 27), celdas en el orden de LISTAS]
// celda: . no está · L en la lista · B en la lista y en su sublista · S solo en la sublista
const MATRIZ = [
  ["cobalt", "Cobalto", 22, 24, "LLLLBLLLLLBLLLLLLLLLLL"],
  ["rare earth elements", "Tierras raras", 22, 24, "LLLLBLLLLLBLLLLLLLLLLL"],
  ["graphite", "Grafito", 21, 23, "LLLLBLLLLLBLLLLLLLLL.L"],
  ["tungsten", "Wolframio", 20, 21, "LLLLBLLLLLLLLLLLLLLL.."],
  ["antimony", "Antimonio", 20, 20, "LLLLLLLLLLLLLLLLLLLL.."],
  ["platinum group metals", "Grupo del platino", 19, 21, "LLLLBLLL.LLLLLLLBLLL.."],
  ["lithium", "Litio", 19, 21, "...LBLLLLLBLLLLLLLLLLL"],
  ["gallium", "Galio", 19, 20, "LLLLBLLL.LLLLLLLLLLL.."],
  ["niobium", "Niobio", 18, 18, "LLLLLLLL.LLLLLLLLL.L.."],
  ["tantalum", "Tántalo", 18, 18, "L.LLLLLL.LLLLLLLLLLL.."],
  ["germanium", "Germanio", 17, 18, "LLLLBLLL.LLLLLL..LLL.."],
  ["magnesium", "Magnesio", 17, 18, "LLLLBLLL.LLLLLLLLL...."],
  ["indium", "Indio", 17, 17, "LLLL.LLL.LLLLLLLLL.L.."],
  ["bismuth", "Bismuto", 16, 17, "..LLBLLL.LLLLLLLLL.L.."],
  ["vanadium", "Vanadio", 16, 16, "..LLLLLL.LLLLLLLLL.L.."],
  ["silicon", "Silicio", 15, 16, ".LLLB..L.L.LLLLLLLLL.."],
  ["titanium", "Titanio", 14, 15, "...LBLLL.LLLLLL..LLL.."],
  ["beryllium", "Berilio", 14, 14, "LLLLLLLL.L..LLL...LL.."],
  ["fluorspar", "Fluorita", 14, 14, "LLLLLLLLLLLL.LL......."],
  ["nickel", "Níquel", 13, 17, "....B.LLLLBL.SL.SLLLLL"],
  ["aluminium", "Aluminio y bauxita", 13, 16, "...LBLLLL.LLLBB..LL..."],
  ["hafnium", "Hafnio", 13, 13, "..LLLLLL.L..LLL..LLL.."],
  ["manganese", "Manganeso", 12, 14, "....BLLL.LLLLLL.SLL..."],
  ["chromium", "Cromo", 12, 12, ".L...LLLLLLLLLL...L..."],
  ["tellurium", "Telurio", 12, 12, ".....LLL.LLL.LLLLL.L.."],
  ["tin", "Estaño", 11, 13, ".....LLLL.LL.SSLLLLL.."],
  ["scandium", "Escandio", 11, 11, "..LLLLLL..LLLLL......."],
  ["copper", "Cobre", 9, 13, "....B..LL.BL.SS...LLLL"],
  ["zirconium", "Circonio", 9, 9, ".....LLLLL..LLL....L.."],
  ["rhenium", "Renio", 9, 9, ".....L.L.L..LLL..LLL.."],
  ["helium", "Helio", 8, 8, "..L.LL....LLL....LL..."],
  ["boron", "Boro", 7, 8, ".LLLB..L.L.......L...."],
  ["barite", "Barita", 7, 7, "..LLLLLL.L............"],
  ["molybdenum", "Molibdeno", 7, 7, "........LLLL.LL....L.."],
  ["phosphorus", "Fósforo", 6, 8, "..LLL......L.SS..L.L.."],
  ["phosphate rock", "Roca fosfórica", 6, 7, ".LLLL..LL.......S....."],
  ["arsenic", "Arsénico", 6, 6, "....LLLL.....LL......."],
  ["cesium", "Cesio", 6, 6, ".....LLL.LLL.........."],
  ["potash", "Potasa", 6, 6, ".....L.LL.LL.......L.."],
  ["uranium", "Uranio", 6, 6, ".....L.LL.LL......L..."],
  ["zinc", "Zinc", 5, 7, "......LL..LL.SS..L...."],
  ["coking coal", "Carbón de coque", 5, 5, ".LLLL..L.............."],
  ["strontium", "Estroncio", 5, 5, "...LLL...L.........L.."],
  ["rubidium", "Rubidio", 4, 4, ".....LLL.L............"],
  ["selenium", "Selenio", 4, 4, ".........L...LL....L.."],
  ["iron", "Hierro", 3, 3, "........L..L.....L...."],
  ["natural rubber", "Caucho natural", 2, 2, "..LL.................."],
  ["magnesite", "Magnesita", 2, 2, ".L...............L...."],
  ["cadmium", "Cadmio", 1, 1, "...................L.."],
  ["fossil_fuels_cn", "Combustibles fósiles", 1, 1, "........L............."],
  ["sodium compounds", "Compuestos de sodio", 1, 1, ".................L...."],
  ["feldspar", "Feldespato", 1, 1, "....L................."],
  ["gold", "Oro", 1, 1, "........L............."],
  ["silver", "Plata", 1, 1, ".......L.............."],
  ["lead", "Plomo", 1, 1, ".......L.............."],
  ["thallium", "Talio", 1, 1, ".........L............"],
];
// CAMBIOS: altas y bajas entre ediciones sucesivas (por materia; n = entradas, g = grupos)
const CAMBIOS = [
  {"de": "EU_2011", "a": "EU_2014", "nde": 14, "na": 20, "gde": 14, "ga": 19, "altas": ["Boro", "Cromo", "Carbón de coque", "Magnesita", "Roca fosfórica", "Silicio"], "bajas": ["Tántalo"], "mismo": true},
  {"de": "EU_2014", "a": "EU_2017", "nde": 20, "na": 27, "gde": 19, "ga": 26, "altas": ["Barita", "Bismuto", "Hafnio", "Helio", "Caucho natural", "Fósforo", "Escandio", "Tántalo", "Vanadio"], "bajas": ["Cromo", "Magnesita"], "mismo": true},
  {"de": "EU_2017", "a": "EU_2020", "nde": 27, "na": 30, "gde": 26, "ga": 29, "altas": ["Aluminio y bauxita", "Litio", "Estroncio", "Titanio"], "bajas": ["Helio"], "mismo": true},
  {"de": "EU_2020", "a": "EU_2023_critical", "nde": 30, "na": 34, "gde": 29, "ga": 33, "altas": ["Arsénico", "Cobre", "Feldespato", "Helio", "Manganeso", "Níquel"], "bajas": ["Indio", "Caucho natural"], "mismo": true},
  {"de": "US_2018", "a": "US_2022", "nde": 35, "na": 50, "gde": 35, "ga": 32, "altas": ["Níquel", "Zinc"], "bajas": ["Helio", "Potasa", "Renio", "Estroncio", "Uranio"], "mismo": true},
  {"de": "US_2022", "a": "US_2025", "nde": 50, "na": 60, "gde": 32, "ga": 42, "altas": ["Boro", "Carbón de coque", "Cobre", "Plomo", "Roca fosfórica", "Potasa", "Renio", "Silicio", "Plata", "Uranio"], "bajas": [], "mismo": true},
  {"de": "CA_2021", "a": "CA_2024", "nde": 31, "na": 34, "gde": 31, "ga": 34, "altas": ["Hierro", "Fósforo", "Silicio"], "bajas": [], "mismo": true},
  {"de": "AU_2023_06", "a": "AU_2023_12", "nde": 26, "na": 30, "gde": 26, "ga": 30, "altas": ["Arsénico", "Fluorita", "Molibdeno", "Selenio", "Telurio"], "bajas": ["Helio"], "mismo": true},
  {"de": "AU_2023_12", "a": "AU_2024_02", "nde": 30, "na": 31, "gde": 30, "ga": 31, "altas": ["Níquel"], "bajas": [], "mismo": true},
  {"de": "UK_2021", "a": "UK_2022", "nde": 18, "na": 18, "gde": 17, "ga": 17, "altas": [], "bajas": [], "mismo": true},
  {"de": "UK_2022", "a": "UK_2024", "nde": 18, "na": 34, "gde": 17, "ga": 31, "altas": ["Aluminio y bauxita", "Boro", "Germanio", "Hafnio", "Helio", "Hierro", "Magnesita", "Manganeso", "Níquel", "Fósforo", "Renio", "Compuestos de sodio", "Titanio", "Zinc"], "bajas": [], "mismo": true},
  {"de": "UK_2024", "a": "UK_2025_growth", "nde": 34, "na": 24, "gde": 31, "ga": 23, "altas": ["Berilio", "Cromo", "Cobre", "Uranio"], "bajas": ["Bismuto", "Boro", "Indio", "Hierro", "Magnesita", "Magnesio", "Niobio", "Fósforo", "Compuestos de sodio", "Telurio", "Vanadio", "Zinc"], "mismo": false},
  {"de": "IEA_2021_focus", "a": "IEA_2025_focus", "nde": 5, "na": 6, "gde": 5, "ga": 6, "altas": ["Grafito"], "bajas": [], "mismo": true},
];

// ───────── lo que dice la literatura sobre cada materia (solo afirmaciones verificadas) ─────────
const LIT = {
  cobalt: [
    ['La producción de la RD del Congo creció un 20 % anual compuesto entre 1995 y 2020; las interrupciones del pasado vinieron de daños en las rutas de transporte, de la falta de inversión en las minas nacionalizadas y de la desintegración de la economía a principios de los noventa.', 'gulley2022', 'resumen'],
    ['En 2025 la RD del Congo dio un 73 % del cobalto de mina del mundo; ese año prohibió temporalmente exportarlo y lo cambió por cuotas (hasta 96.600 t al año en 2026 y 2027).', 'usgs2026', 'Cobalt'],
    ['El 70 % de los recursos de cobalto está en contextos de alto riesgo ambiental, social y de gobierno.', 'lebre2020', 'resumen'],
  ],
  rare_earths: [
    ['De 1965 a mediados de los ochenta, la mina de Mountain Pass (California) fue la fuente dominante y EE. UU. se abastecía casi solo; desde 1985 la producción china creció mucho y hacia 2000 más del 90 % de las tierras raras separadas que usaba EE. UU. venían de China, directamente o a través de terceros países.', 'haxel2002', 'pp. 3-4'],
    ['China justificó sus cuotas y derechos de exportación de tierras raras, wolframio y molibdeno por la conservación y la contaminación; el panel (26-3-2014) y el Órgano de Apelación fallaron en su contra, y en mayo de 2015 China informó de que los retiraba.', 'wto431', 'resumen'],
    ['China produce más del 95 % del grafito de calidad batería y de las tierras raras, por geografía y por propiedad.', 'iea2025', 'p. 30'],
  ],
  lithium: [
    ['En 1973 EE. UU. era todavía el primer productor de litio del mundo; hoy va muy por detrás de Chile, Australia y otros países.', 'bradley2017', 'p. K1'],
    ['En Chile el litio se extrae desde los años setenta, cuando decretos y reformas constitucionales lo declararon recurso estratégico reservado al Estado.', 'vosko2022', 'p. 9'],
    ['El precio del litio se multiplicó por ocho en 2021-2022 y cayó más de un 80 % desde 2023.', 'iea2025', 'p. 6'],
    ['El 85 % de las reservas y recursos de litio está en tierras de pueblos indígenas o junto a ellas.', 'owen2022', 'p. 2'],
  ],
  vanadium: [['El yacimiento de Mina Ragra (Pasco, Perú), explotado de 1907 a 1955, fue la principal fuente de vanadio del mundo a principios del siglo XX.', 'kelley2017', 'p. U19']],
  tungsten: [['En España, la puja entre Alemania y los Aliados multiplicó por casi 13 el precio del wolframio: de 12.500 pesetas por tonelada en el segundo trimestre de 1941 a 160.000 en el de 1943.', 'caruana2001', 'p. 14']],
  copper: [
    ['La explotación de El Teniente empezó en 1904 con la Braden Copper (luego Kennecott) y la de Chuquicamata en 1910 con la Chile Exploration Company: empresas estadounidenses.', 'codelco', '«Historia»'],
    ['En julio de 1971 el Congreso chileno aprobó por unanimidad la nacionalización de la gran minería del cobre (ley 17.450).', 'codelco', '«Historia»'],
    ['El cobre era casi el 80 % de las exportaciones chilenas en los años sesenta y el 30 % en 1991.', 'loc1994', '«Mining»'],
    ['En el último cuarto del siglo XIX España llegó a encabezar el ranking mundial de productores y exportadores de mineral de cobre (las piritas de Huelva), explotado por grandes empresas extranjeras. Ojo: mineral, no contenido de cobre como esta serie.', 'pascual2008', 'pp. 57 y 59'],
  ],
  tin: [
    ['Hacia 1924 Simón Patiño tenía el 50 % de la producción boliviana de estaño y controlaba su refino en Europa; el 31 de octubre de 1952 el Gobierno nacionalizó las tres grandes compañías.', 'loc1989', '«The Liberal Party and the Rise of Tin»'],
    ['En octubre de 1985 el Consejo Internacional del Estaño dejó de comprar para su reserva reguladora y el precio mundial cayó a la mitad.', 'sutphin1990', 'p. 5'],
  ],
  lead: [['Entre 1820 y 1870 España fue el segundo productor mundial de plomo, con entre el 29 y el 39 % del total.', 'sanchez2005', 'pp. 21-22']],
  nickel: [
    ['Indonesia prohibió exportar mineral de níquel en enero de 2014, lo relajó entre 2017 y 2019 y lo prohíbe del todo desde enero de 2020, para quedarse con el valor añadido de la cadena.', 'iea2022id', null],
    ['En el refino de níquel, Indonesia tiene casi el 45 % de la producción por geografía, pero sus empresas solo el 10 %; las chinas, el 65 % por propiedad.', 'iea2025', 'pp. 30-31'],
  ],
  platinum_group: [['El 84 % de los recursos de platino está en contextos de alto riesgo ambiental, social y de gobierno.', 'lebre2020', 'resumen']],
  uranium: [['La mina de Shinkolobwe (Katanga, Congo belga) dio dos tercios del uranio del Proyecto Manhattan.', 'doe', null]],
  natural_rubber: [
    ['Según una estimación prudente, la Amazonia dio el 60 % del caucho del mundo en la era del caucho silvestre (1860-1910).', 'barham1994', 'p. 80'],
    ['Las exportaciones de caucho de plantación asiático pasaron de 7.000 t en 1910 a más de 50.000 t en 1913.', 'whitford1924', null],
  ],
  graphite: [['China produce más del 95 % del grafito de calidad batería, por geografía y por propiedad.', 'iea2025', 'p. 30']],
  gallium: [['En 2025 China dio el 99 % del galio primario de baja pureza del mundo.', 'usgs2026', 'Gallium, p. 82']],
  niobium: [['Brasil siguió siendo en 2025 el primer productor de niobio, con cerca del 93 % del total mundial, seguido de Canadá con el 5 %.', 'usgs2026', 'Niobium, p. 135']],
};

// ───────── colores ─────────
// Categóricos en orden fijo (validados con la skill dataviz; los cuatro claros piden rótulo o tabla, que llevan).
const CAT = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17', '#6a4ce2', '#ec4647'];
const OTROS = '#bdb7ab';
const TINTA = '#14181d', GRIS = '#5f6873', AVISO_BANDA = '#eeebe4', PARCIAL_BANDA = '#f1e7cc', FONDO_FILA = '#f6f4ef';
// Escala ordinal azul (validada: un tono, luz monótona, el paso claro supera 2:1 sobre blanco)
const ORD = ['#84b9f3', '#338ced', '#1b64be', '#0e3d7e'];
const LISTA_C = '#1b64be', LISTA_E = '#84b9f3';
function luminancia(hex) {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
const textoSobre = (c) => (1.05 / (luminancia(c) + 0.05) >= 3.5 ? '#ffffff' : TINTA);
const tinta = (p) => HEX.claro[p?.familia] || TINTA;

const CORTO = {
  DEU_W: 'RFA', DDR: 'RDA', MALAYA: 'Malaya', IND_BRITISH: 'India británica', HUN_TRANSLEITHANIA: 'Hungría (Transleitania)',
  AUT_CISLEITHANIA: 'Austria (Cisleitania)', PAK_PRE1972: 'Pakistán (hasta 1971)', DEU_PRE1949: 'Alemania (hasta 1948)',
  SDN_PRE2011: 'Sudán (hasta 2010)', ETH_PRE1993: 'Etiopía (hasta 1992)', COD: 'R. D. del Congo', KOR_UNDIVIDED: 'Corea (sin dividir)',
  AUSTRIA_HUNGARY: 'Austria-Hungría', SUN: 'URSS', USA: 'EE. UU.', USA_PRI: 'EE. UU. y Puerto Rico', RUS_EMPIRE: 'Imperio ruso',
  FRENCH_INDOCHINA: 'Indochina francesa', RHODESIA_NYASALAND: 'Rodesia y Nyasalandia', GBR: 'Reino Unido', ZAF: 'Sudáfrica',
  CHN: 'China', RUS: 'Rusia',
};

// ───────── estado ─────────
const E = {
  ctx: null, I: null, vista: 'def', def: 'nrc', lm: 'matriz', lf: null, lo: 'n', mat: 'copper', serie: null, panel: 'siglo',
  avisos: true, estimado: true, anio: null, escala: 'periodo', lit: 'top3', hm: 'top1', hs: 'est', ho: 'ley', desde: 1900,
  hhi: ['rare_earths', 'cobalt', 'tungsten', 'graphite', 'copper'], hhiCol: new Map(), apMat: 'rare_earths', apModo: 'abs',
  paMat: 'cobalt', pais: 'COD', cache: new Map(), play: null, turno: 0, mapaUpd: null,
  // parte B
  ultima: { A: 'def', B: 'matriz' }, bc: 'u65', bcorte: 0.65, bs: 'listas', bo: 'primera', bt: false, ep: 2010, eg: 'dec', my: null,
  datosB: null, calcB: null,
};
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const miles = (x) => (x == null || !isFinite(x) ? '—' : String(Math.round(x)).replace(/\B(?=(\d{3})+(?!\d))/g, ' '));
const pct0 = (x) => pct(x, x != null && x < 0.1 ? 1 : 0);
function nombreT(id, corto = true) {
  const t = E.I.terr.get(id);
  if (!t) return id;
  if (!corto) return t.nombre;
  return CORTO[id] || t.nombre.replace(/\s*\(.*?\)\s*/g, ' ').trim();
}
const esHistorica = (id) => { const t = E.I.terr.get(id); return !!t && t.tipo !== 'pais'; };
const tieneSerie = (m) => !!E.I.prod.get(m.nodo);

// ───────── lectura de una serie: cuotas, primero, tres primeros e HHI por año ─────────
// La cuota solo se calcula en años con cifra de al menos tres territorios (con uno o dos, mide la cobertura, no la
// concentración). La ventana acaba en el último año con cobertura suficiente de la base (a1_bueno).
function analizar(d, p) {
  const prod = d?.flujos?.produccion || {};
  const mw = d?.mundo?.produccion || null;
  let a0 = Infinity, a1 = -Infinity;
  for (const s of Object.values(prod)) s.v.forEach((x, i) => { if (x != null && x > 0) { a0 = Math.min(a0, s.a0 + i); a1 = Math.max(a1, s.a0 + i); } });
  if (!isFinite(a0)) return null;
  const bueno = d.a1_bueno?.produccion ?? p?.a1_bueno?.produccion ?? a1;
  const a1d = a1;
  a1 = Math.max(a0, Math.min(a1, bueno));
  const parcial = new Set(mw?.parcial || []);
  const anios = [];
  for (let a = a0; a <= a1; a++) {
    const filas = ranking(prod, a);
    const suma = d3.sum(filas, (f) => f.v);
    const m = valor(mw, a);
    const deMundo = m != null && m > 0 && !/visor/.test(d?.mundo?.produccion?.nota || '');
    const den = m != null && m > 0 ? m : suma;
    const o = { a, filas, suma, mundo: m, den, deMundo, n: filas.length, parcial: parcial.has(a) };
    if (den > 0 && filas.length) {
      o.est = d3.sum(filas.filter((f) => f.e === 'e'), (f) => f.v) / (suma || 1);
      o.dif = m && suma ? (suma - m) / m : 0;
      if (filas.length >= 3) {
        const c = filas.map((f) => f.v / den);
        o.top1 = c[0]; o.top3 = d3.sum(c.slice(0, 3)); o.hhi = d3.sum(c, (x) => (x * 100) ** 2); o.lider = filas[0].id;
      }
    }
    o.escasa = o.n > 0 && o.n < 3;
    anios.push(o);
  }
  anios.forEach((o, i) => {
    const prev = anios.slice(Math.max(0, i - 10), i).map((x) => x.n);
    o.maxPrev = prev.length ? Math.max(...prev) : 0;
    o.baja = o.n >= 3 && o.n < 0.6 * o.maxPrev;
    o.aviso = o.n > 0 && (o.parcial || o.escasa || o.baja);
  });
  const de = (a) => anios[a - a0];
  const ultimo = (f) => [...anios].reverse().find(f)?.a;
  const ref = ultimo((o) => o.top1 != null && !o.aviso && o.est < 0.5) ?? ultimo((o) => o.top1 != null && !o.aviso) ?? ultimo((o) => o.n) ?? a1;
  const conCifra = anios.filter((o) => o.n);
  return { a0, a1, a1d, anios, de, ref, desde: conCifra[0]?.a, nAnios: conCifra.length, nTerr: Object.keys(prod).length,
    conCuota: anios.filter((o) => o.top1 != null).length, sinMundo: conCifra.filter((o) => !o.deMundo).length };
}
async function cargarSerie(pid) {
  if (!E.cache.has(pid)) {
    E.cache.set(pid, producto(pid).then((d) => {
      const p = E.I.prod.get(pid);
      return { pid, p, d, A: analizar(d, p) };
    }).catch((err) => { console.warn('No se pudo cargar', pid, err); return { pid, p: E.I.prod.get(pid), d: null, A: null }; }));
  }
  return E.cache.get(pid);
}
const cargarMat = (id) => cargarSerie(MAT.get(id).nodo);
function coloresLideres(anios) {
  const cuenta = new Map(), primero = new Map();
  for (const o of anios) {
    if (!o.lider) continue;
    cuenta.set(o.lider, (cuenta.get(o.lider) || 0) + 1);
    if (!primero.has(o.lider)) primero.set(o.lider, o.a);
  }
  const top = [...cuenta.entries()].sort((p, q) => q[1] - p[1] || primero.get(p[0]) - primero.get(q[0])).slice(0, 8).map(([id]) => id);
  top.sort((p, q) => primero.get(p) - primero.get(q));
  const col = new Map(top.map((id, i) => [id, CAT[i]]));
  return { col, cuenta, primero, top, otros: [...cuenta.keys()].filter((id) => !col.has(id)) };
}
function alternativas(m) {
  const p0 = E.I.prod.get(m.nodo);
  if (!m.mats.length) return p0 ? [p0] : [];
  return E.I.productos
    .filter((p) => p.base === 'minerales' && m.mats.includes(p.material) && p.flujos.includes('produccion') && p.n_paises > 0)
    .sort((p, q) => (p.id === m.nodo ? -1 : q.id === m.nodo ? 1 : 0) || (p.etapa === q.etapa ? 0 : p.etapa === 'sin procesar' ? -1 : 1) || p.a0 - q.a0);
}

// ───────── ayudantes de dibujo ─────────
function lienzo(el, W, H) {
  return d3.select(el).append('svg').attr('width', W).attr('height', H).attr('viewBox', `0 0 ${W} ${H}`);
}
function rotulo(g, x, y, texto, anclaje = 'start', fuerte = true, tam = 11.5) {
  return g.append('text').attr('x', x).attr('y', y).attr('text-anchor', anclaje).attr('font-size', tam)
    .attr('font-weight', fuerte ? 600 : 400).attr('fill', fuerte ? TINTA : GRIS)
    .attr('paint-order', 'stroke').attr('stroke', '#ffffff').attr('stroke-width', 3.5).attr('stroke-linejoin', 'round').text(texto);
}
function tituloPanel(svg, x, y, texto) {
  return svg.append('text').attr('x', x).attr('y', y).attr('font-size', 11).attr('fill', GRIS).text(texto);
}
// Marcas de un eje de años: siempre el primero y el último del rango (regla de CHE), y entre medias las redondas que no
// choquen con ellos (separación mínima sep px). rango: [primer, último] si el dominio no es [a0 − 0,5, a1 + 0,5].
function ticksAnios(x, n, rango = null, sep = 36) {
  const [d0, d1] = x.domain();
  const a0 = rango ? rango[0] : Math.ceil(d0), a1 = rango ? rango[1] : Math.floor(d1);
  if (a1 <= a0) return [a0];
  const medio = x.ticks(n).filter((v) => Number.isInteger(v) && v > a0 && v < a1 && x(v) - x(a0) >= sep && x(a1) - x(v) >= sep);
  return [a0, ...medio, a1];
}
function ejeX(svg, x, y, n, rango = null) {
  const t = ticksAnios(x, n ?? clamp(Math.floor((x.range()[1] - x.range()[0]) / 70), 2, 12), rango);
  svg.append('g').attr('class', 'eje').attr('transform', `translate(0,${y})`)
    .call(d3.axisBottom(x).tickValues(t).tickFormat(d3.format('d')).tickSizeOuter(0).tickSize(4))
    .call((g) => g.select('.domain').remove());
}
function rejillaY(svg, y, ticks, x0, x1, fmt) {
  const gr = svg.append('g').attr('class', 'rejilla-g'), ge = svg.append('g').attr('class', 'eje');
  for (const t of ticks) {
    if (t > y.domain()[0]) gr.append('line').attr('x1', x0).attr('x2', x1).attr('y1', y(t)).attr('y2', y(t));
    ge.append('text').attr('x', x0 - 6).attr('y', y(t) + 4).attr('text-anchor', 'end').text(fmt(t));
  }
  ge.append('line').attr('x1', x0).attr('x2', x1).attr('y1', y(y.domain()[0])).attr('y2', y(y.domain()[0]));
}
function tramosDe(anios, pred) {
  const t = [];
  for (const o of anios) {
    if (!pred(o)) continue;
    const u = t[t.length - 1];
    if (u && u.a1 === o.a - 1) u.a1 = o.a; else t.push({ a0: o.a, a1: o.a });
  }
  return t;
}
function bandas(svg, x, anios, pred, y0, y1, color) {
  const g = svg.append('g');
  for (const t of tramosDe(anios, pred)) {
    g.append('rect').attr('x', x(t.a0 - 0.5)).attr('width', x(t.a1 + 0.5) - x(t.a0 - 0.5)).attr('y', y0).attr('height', y1 - y0).attr('fill', color);
  }
  return g;
}
// Cruz vertical que salta al año más cercano, ayuda emergente y clic.
function capaHover(svg, x, y0, y1, a0, a1, html, alPulsar) {
  const cruz = svg.append('line').attr('y1', y0).attr('y2', y1).attr('stroke', GRIS).attr('stroke-width', 1)
    .attr('pointer-events', 'none').style('display', 'none');
  const anioDe = (ev) => clamp(Math.round(x.invert(d3.pointer(ev)[0])), a0, a1);
  svg.append('rect').attr('x', x.range()[0]).attr('width', x.range()[1] - x.range()[0]).attr('y', y0).attr('height', y1 - y0)
    .attr('fill', 'transparent').style('cursor', alPulsar ? 'pointer' : 'crosshair')
    .on('pointermove', (ev) => { const a = anioDe(ev); cruz.attr('x1', x(a)).attr('x2', x(a)).style('display', null); tip(html(a), ev); })
    .on('pointerleave', () => { cruz.style('display', 'none'); tip(null); })
    .on('click', (ev) => alPulsar?.(anioDe(ev)));
}
function lineaSerie(svg, x, y, datos, color, ancho = 2, defn = (d) => d.v != null) {
  svg.append('path').datum(datos).attr('d', d3.line().defined(defn).x((d) => x(d.a)).y((d) => y(d.v)))
    .attr('fill', 'none').attr('stroke', color).attr('stroke-width', ancho).attr('stroke-linejoin', 'round').attr('stroke-linecap', 'round');
  datos.forEach((d, i) => {
    if (defn(d) && !(datos[i - 1] && defn(datos[i - 1])) && !(datos[i + 1] && defn(datos[i + 1]))) {
      svg.append('circle').attr('cx', x(d.a)).attr('cy', y(d.v)).attr('r', ancho + 0.5).attr('fill', color);
    }
  });
}
// Coloca rótulos en vertical sin que se pisen (separación mínima sep).
function separar(items, sep, ymin, ymax) {
  items.sort((p, q) => p.y - q.y);
  for (let i = 1; i < items.length; i++) if (items[i].y - items[i - 1].y < sep) items[i].y = items[i - 1].y + sep;
  const exceso = items.length ? items[items.length - 1].y - ymax : 0;
  if (exceso > 0) items.forEach((it) => { it.y -= exceso; });
  for (let i = items.length - 2; i >= 0; i--) if (items[i + 1].y - items[i].y < sep) items[i].y = items[i + 1].y - sep;
  items.forEach((it) => { it.y = Math.max(ymin, it.y); });
  return items;
}
const clave = (c, tipo = 'k') => `<i class="cr2-${tipo === 'k' ? 'k' : 'c'}" style="background:${c}"></i>`;
function textosAviso(o) {
  const t = [];
  if (o?.parcial) t.push('total parcial según la base');
  if (o?.escasa) t.push(`solo ${o.n} territorio${o.n > 1 ? 's' : ''} con cifra: sin cuota`);
  if (o?.baja) t.push(`cifra de solo ${o.n} territorios, frente a ${o.maxPrev} en el decenio anterior`);
  return t;
}
const notasAviso = (o) => { const t = textosAviso(o); return t.length ? `<br><span class="gris">${t.join(' · ')}</span>` : ''; };

// ───────── armazón del módulo ─────────
const PARTES = [
  ['A', 'Literatura y series', 'qué es crítico y según quién; las listas oficiales; la historia de cada materia'],
  ['B', 'Críticos en cada época', 'un criterio fijo y citado, aplicado a cada materia y año desde 1850'],
];
const VISTAS = [
  ['def', 'A', '1', 'Qué es crítico', 'definiciones y la matriz clásica'],
  ['listas', 'A', '2', 'Las listas', '56 materias en 22 listas oficiales'],
  ['historia', 'A', '3', 'Historia', 'producción, relevos y concentración desde 1850'],
  ['lit', 'A', '4', 'Gráficas de la literatura', 'rehechas con las series de la base'],
  ['matriz', 'B', '5', 'Materia por decenio', 'qué fue crítico en cada decenio y por qué país'],
  ['mapa', 'B', '6', 'Mapa en el tiempo', 'dónde estaban los críticos de cada año, en movimiento'],
  ['epoca', 'B', '7', 'La lista de una época', 'las críticas de un decenio o de un año, en fichas'],
  ['crono', 'B', '8', 'Entradas y salidas', 'cuándo entra y sale cada materia, año a año'],
  ['criterio', 'B', '9', 'El criterio y lo que no ve', 'de dónde sale, qué mide y qué deja fuera'],
];
const parteDe = (v) => VISTAS.find((x) => x[0] === v)?.[1] || 'A';
function cargarCss() {
  const ya = document.querySelector('link[data-cr2]');
  if (ya) return Promise.resolve();
  return new Promise((ok) => {
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = 'css/analisis_criticos.css'; l.dataset.cr2 = '1';
    l.onload = ok; l.onerror = ok;
    document.head.appendChild(l);
  });
}
function leerParams() {
  const P = E.ctx.param;
  const v = P('v'); if (VISTAS.some((x) => x[0] === v)) E.vista = v;
  const d = P('d'); if (DEFS.some((x) => x.id === d)) E.def = d;
  E.lm = P('lm') === 'cambios' ? 'cambios' : 'matriz';
  const lf = P('lf'); if (['todas', '5', '10', 'serie'].includes(lf)) E.lf = lf;
  const m = P('m'); if (MAT.has(m)) E.mat = m;
  E.serie = P('s');
  E.panel = P('p') === 'anio' ? 'anio' : 'siglo';
  const y = +P('y'); if (y > 1800 && y < 2100) E.anio = y;
  const g = P('g'); if (GRAFICAS.some((x) => x.id === g)) E.lit = g;
  // parte B
  const bc = P('bc'); if (CRIT[bc]) E.bc = bc;
  E.bcorte = CRIT[E.bc].def;
  const bk = +P('bk'); if (CRIT[E.bc].cortes.includes(bk)) E.bcorte = bk;
  if (P('bs') === 'todas') E.bs = 'todas';
  const bo = P('bo'); if (['primera', 'anios', 'alfa'].includes(bo)) E.bo = bo;
  E.bt = P('bt') === '1';
  if (P('eg') === 'anio') E.eg = 'anio';
  const ep = +P('ep'); if (ep >= 1850 && ep <= 2030) E.ep = ep;
  const my = +P('my'); if (my >= 1850 && my <= 2030) E.my = my;
  E.ultima[parteDe(E.vista)] = E.vista;
}
function guardar(k, v) { E.ctx.ponerParam(k, v); }

export async function montar(ctx) {
  E.ctx = ctx; E.I = ctx.I;
  await cargarCss();
  // Las medidas dependen de las tipografías: se espera a que estén (sin pasar de 2,5 s).
  await Promise.race([document.fonts?.ready, new Promise((ok) => setTimeout(ok, 2500))]);
  leerParams();
  await pintar();
  ctx.listo();
  return {
    redibujar: () => { tip(null); dibujar(); },
    destruir: () => { pararPlay(); tip(null); },
  };
}
// Pinta opciones, título y centro.
async function pintar() {
  pararPlay();
  tip(null);
  opciones();
  await dibujar();
}
// El título y el pie cambian de alto con su texto: si al acabar el centro tiene otro alto, se vuelve a dibujar una vez.
async function dibujar(otraVez = false) {
  const turno = ++E.turno;
  const el = E.ctx.grafica;
  E.mapaUpd = null;
  const h0 = el.clientHeight, w0 = el.clientWidth;
  try {
    if (E.vista === 'def') vistaDef(el, turno);
    else if (E.vista === 'listas') vistaListas(el, turno);
    else if (E.vista === 'historia') await vistaHistoria(el, turno);
    else if (E.vista === 'lit') await vistaLit(el, turno);
    else if (E.vista === 'matriz') await vistaMatriz(el, turno);
    else if (E.vista === 'mapa') await vistaMapa(el, turno);
    else if (E.vista === 'epoca') await vistaEpoca(el, turno);
    else if (E.vista === 'crono') await vistaCrono(el, turno);
    else await vistaCriterio(el, turno);
  } catch (err) {
    console.error(err);
    el.innerHTML = `<p class="nota" style="padding:18px">No se pudo dibujar esta vista: ${esc(err.message)}</p>`;
    return;
  }
  if (!otraVez && vigente(turno) && (Math.abs(el.clientHeight - h0) > 2 || Math.abs(el.clientWidth - w0) > 2)) {
    pararPlay();
    await dibujar(true);
  }
}
const vigente = (turno) => turno === E.turno;
function cabecera(ante, titulo, sub) {
  // antetítulo con la parte («Materiales críticos · A. Literatura y series»); el título ya dice la vista. Una línea.
  const p = parteDe(E.vista);
  const a = `Materiales críticos · ${p}. ${PARTES.find((x) => x[0] === p)[1]}`;
  E.ctx.titulo.innerHTML = `<p class="antetitulo" title="${esc(ante)}">${esc(a)}</p><h1>${titulo}</h1>${sub ? `<p>${sub}</p>` : ''}`;
}
function seg(id, items, actual) {
  return `<div class="seg cr2-seg" id="${id}">${items.map(([v, t]) => `<button data-v="${v}" class="${v === actual ? 'activo' : ''}" aria-pressed="${v === actual}">${t}</button>`).join('')}</div>`;
}
function alSeg(id, f) {
  E.ctx.opciones.querySelector(`#${id}`)?.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-v]');
    if (b) f(b.dataset.v);
  });
}
function opciones() {
  const o = E.ctx.opciones;
  const parte = parteDe(E.vista);
  E.ultima[parte] = E.vista;
  let h = `<h4>Parte</h4><div class="cr2-partes" id="cr2-partes">${PARTES.map(([p, t, s]) =>
    `<button data-v="${p}" class="${p === parte ? 'activo' : ''}"><i>${p}</i><b>${t}</b><small>${s}</small></button>`).join('')}</div>
    <h4>Vista</h4><div class="cr2-vistas" id="cr2-vistas">${VISTAS.filter((x) => x[1] === parte).map(([id, , n, t, s]) =>
    `<button data-v="${id}" class="${id === E.vista ? 'activo' : ''}"><i>${n}</i><b>${t}</b><small>${s}</small></button>`).join('')}</div>`;
  if (E.vista === 'def') h += opcionesDef();
  if (E.vista === 'listas') h += opcionesListas();
  if (E.vista === 'historia') h += opcionesHistoria();
  if (E.vista === 'lit') h += opcionesLit();
  if (parte === 'B') h += opcionesB();
  o.innerHTML = h;
  o.querySelector('#cr2-partes').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-v]');
    if (!b || b.dataset.v === parte) return;
    E.vista = E.ultima[b.dataset.v]; guardar('v', E.vista);
    pintar();
  });
  o.querySelector('#cr2-vistas').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-v]');
    if (!b || b.dataset.v === E.vista) return;
    E.vista = b.dataset.v; guardar('v', E.vista);
    pintar();
  });
  if (E.vista === 'def') enlazarDef();
  if (E.vista === 'listas') enlazarListas();
  if (E.vista === 'historia') enlazarHistoria();
  if (E.vista === 'lit') enlazarLit();
  if (parte === 'B') enlazarB();
}
function irAHistoria(mid) {
  if (!MAT.has(mid)) return;
  E.mat = mid; E.serie = null; E.vista = 'historia'; E.panel = 'siglo'; E.anio = null;
  guardar('v', 'historia'); guardar('m', mid); guardar('s', null); guardar('p', null); guardar('y', null);
  pintar();
}

// ════════════════════ 1. QUÉ ES CRÍTICO ════════════════════
const DEFS = [
  { id: 'nrc', corto: 'Dos ejes', quien: 'Consejo Nacional de Investigación de EE. UU., 2008', fig: 'nrc', refs: ['nrc2008', 'b10'],
    titulo: 'Esencial en el uso y expuesto en el suministro',
    html: () => `<p>El Consejo Nacional de Investigación de Estados Unidos definió en 2008 la criticidad con una matriz de dos ejes.
      Para ser crítico, un mineral tiene que ser a la vez esencial en el uso —difícil de sustituir— y estar
      sujeto a restricciones de suministro ${cita('nrc2008', 'resumen, p. 6')}. No es un sí o un no: «criticality is best regarded
      as a continuum of possible degrees» ${cita('nrc2008', 'cap. 4, p. 119')}.</p>
      <blockquote>«To be critical, a mineral must be both essential in use (represented on the vertical axis of the matrix) and
      subject to supply restriction (the horizontal axis of the matrix).»</blockquote>
      <p>De los once minerales que examinó, salieron críticos el grupo del platino, las tierras raras, el indio, el manganeso y el
      niobio; el cobre, el galio, el litio, el tántalo, el titanio y el vanadio no lo eran «at present» ${cita('nrc2008', 'resumen, pp. 10-11')}.
      Hoy el litio figura en 19 de las 22 listas oficiales recopiladas y el cobre en 9 ${cita('b10')}.</p>` },
  { id: 'ue', corto: 'Dos umbrales', quien: 'Unión Europea, 2010-2024', fig: 'ue', refs: ['ec2011', 'ec2010', 'ue2024', 'ec2020'],
    titulo: 'Dos umbrales fijados por ley',
    html: () => `<p>La primera lista europea (2011) reunía 14 materias: las que «display a particularly high risk of supply shortage in
      the next 10 years and which are particularly important for the value chain» ${cita('ec2011', '§4.1, p. 12')}. Los expertos que la
      prepararon admitieron que los umbrales se fijaron «pragmatically», sin un método inequívoco ${cita('ec2010', '§2.3.4, p. 32')}.</p>
      <p>Desde 2024 los umbrales están en la ley: es crítica toda materia que llegue a 1 en riesgo de suministro y a 2,8 en importancia
      económica, más las 17 estratégicas ${cita('ue2024', 'art. 4.2')}, y la lista se revisa al menos cada tres años ${cita('ue2024', 'art. 4.3')}.
      El riesgo de suministro parte de la concentración de la oferta (índice de Herfindahl-Hirschman), ponderada por la gobernanza del
      país proveedor y por sus impuestos, cuotas o prohibiciones de exportación ${cita('ue2024', 'anexo II, sección 2')}. La evaluación usa
      datos del pasado reciente: «It does not forecast future trends» ${cita('ec2020', 'p. 2')}.</p>` },
  { id: 'uk', corto: 'Una curva', quien: 'Reino Unido, 2021-2024', fig: 'uk', refs: ['lusty2021', 'mudd2024'],
    titulo: 'Una curva en lugar de dos rectas',
    html: () => `<p>La primera lista del Reino Unido (2021) usó dos rectas, como la UE: 18 de 26 candidatos llegaban a 1,4 tanto en
      vulnerabilidad económica como en riesgo de suministro ${cita('lusty2021', 'tabla 7')}. En 2024 el Servicio Geológico Británico pasó a
      una curva: la puntuación es la media geométrica de los dos ejes y el umbral, un «isocritical contour» de 4,0 ${cita('mudd2024', 'pp. 26-27 y 39')}.</p>
      <p>La forma del umbral decide: el hierro, con riesgo de suministro bajo y vulnerabilidad alta, es crítico en el Reino Unido,
      mientras que con las rectas de la UE «Fe fell outside the critical quadrant» ${cita('mudd2024', 'p. 40')}.</p>
      <blockquote>«The definition of a criticality threshold is the most subjective stage in the CA process.»</blockquote>
      <p>${cita('mudd2024', 'p. 27')}</p>` },
  { id: 'eeuu', corto: 'Concentración y escenarios', quien: 'Estados Unidos, 2018-2025', fig: 'tam', resaltar: ['EE. UU.'], refs: ['nassar2021', 'us2018', 'nassar2025', 'b10'],
    titulo: 'De la concentración a los escenarios',
    html: () => `<p>La ley de energía de 2020 pide tres condiciones a la vez: que el mineral sea esencial para la seguridad económica o
      nacional, que su cadena de suministro sea vulnerable y que cumpla una función esencial en un producto cuya ausencia tendría
      consecuencias significativas ${cita('nassar2021', 'p. 2')}.</p>
      <p>La lista de 2018 se hizo con dos criterios: la concentración de la producción por países, medida con el índice de
      Herfindahl-Hirschman, y la dependencia neta de importaciones ${cita('us2018', 'p. 23295')}. Por eso quedaron fuera el cobre, el cinc,
      el molibdeno, el oro, la plata y el fosfato: «the U.S. is not highly reliant on imports for these minerals» ${cita('us2018', 'p. 23296')}.
      En 2025 el Servicio Geológico cambió de método: un modelo económico de 1.205 escenarios de interrupción del comercio para 84
      minerales y 402 industrias ${cita('nassar2025', 'p. 1')}. La lista pasó de 35 entradas (2018) a 50 (2022) y 60 (2025); con las tierras
      raras y el grupo del platino como un solo grupo cada uno, de 35 a 32 y 42 ${cita('b10')}.</p>` },
  { id: 'prod', corto: 'Listas de productor', quien: 'Canadá y Australia', fig: 'tam', resaltar: ['Canadá', 'Australia'], refs: ['nrcan2021', 'nrcan2024', 'ga2026', 'irena2023', 'b10'],
    titulo: 'También hay listas de quien produce',
    html: () => `<p>No todas las listas son de importadores. Canadá presentó en 2021 una lista de 31 minerales «that can be produced in
      Canada» ${cita('nrcan2021', 'párr. 3')}, y exige que haya «a reasonable chance of the mineral being produced by Canada»
      ${cita('nrcan2024', '«What makes them critical»')}. Australia pide potencial geológico moderado o alto en su territorio y demanda de
      sus socios, y llama materiales estratégicos a los que no tienen la cadena de suministro en riesgo ${cita('ga2026')}.</p>
      <p>IRENA lo resume así: los países que importan quieren anticipar y compensar los riesgos de suministro; los países mineros,
      hacer competitiva su minería y atraer inversión ${cita('irena2023', 'cap. 4, p. 97')}.</p>` },
  { id: 'cambia', corto: 'Un concepto que cambia', quien: 'IRENA; Hayes y McCullough; listas sucesivas', fig: 'tam', resaltar: null, refs: ['irena2023', 'hayes2018', 'ec2020', 'ue2024', 'b10'],
    titulo: 'Un concepto que cambia con el tiempo',
    html: () => `<blockquote>«Presently there is no universally accepted definition of critical materials.»</blockquote>
      <p>${cita('irena2023', 'cap. 1, p. 23')}. Hayes y McCullough (2018) lo llaman un concepto subjetivo que ha cambiado con la historia;
      en 32 estudios de criticidad, las materias más señaladas son las tierras raras, el grupo del platino y el indio ${cita('hayes2018', 'resumen')}.</p>
      <p>Las listas crecen casi siempre: la de la UE pasó de 14 materias en 2011 a 20 (2014), 27 (2017) y 30 (2020) ${cita('ec2020', 'p. 3')},
      y a 34 críticas, 17 de ellas estratégicas, en el Reglamento de 2024 ${cita('ue2024', 'anexos I y II')}. La gráfica cuenta las entradas
      de cada documento; la vista «Las listas» dice qué entra y qué sale.</p>` },
];
// Rasgo de cada definición en una línea (sale de su ficha, que lo cita; o de la recopilación de listas b10).
const RASGO = {
  nrc: 'sin umbral: un continuo', ue: 'riesgo ≥ 1 e importancia ≥ 2,8', uk: 'una curva: √(V × S) ≥ 4,0',
  eeuu: 'de 35 a 60 entradas, 2018-2025', prod: '¿se puede producir aquí?', cambia: 'UE: de 14 a 34 materias',
};
function opcionesDef() {
  const D = DEFS.find((d) => d.id === E.def);
  return `<h4>Definición</h4><div class="cr2-lista-op" id="cr2-defs">${DEFS.map((d, i) =>
    `<button data-v="${d.id}" class="${d.id === E.def ? 'activo' : ''}"><i>${String.fromCharCode(97 + i)}</i><b>${esc(d.corto)}</b><small>${esc(d.quien)}</small></button>`).join('')}</div>
    <p class="cr2-op-nota">Cada ficha cita su fuente con la página. Las matrices son <b>esquemas</b>: no sitúan ninguna materia,
    porque ni la UE ni el Reino Unido publican aquí sus puntuaciones por materia.</p>
    <h4>Referencias de esta ficha</h4>${listaRefs(D.refs)}`;
}
function enlazarDef() {
  E.ctx.opciones.querySelector('#cr2-defs').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-v]');
    if (!b) return;
    elegirDef(b.dataset.v);
  });
}
function elegirDef(id) {
  if (id === E.def) return;
  E.def = id; guardar('d', E.def);
  opciones(); dibujar();
}
// Las seis definiciones en una tira para compararlas (cada una con su esquema en pequeño) y, debajo, la ficha elegida con
// su figura al lado del texto.
function vistaDef(el) {
  const D = DEFS.find((d) => d.id === E.def);
  cabecera('Materiales críticos · qué es crítico', '¿Qué hace crítico a un material?',
    'Seis maneras de definirlo, con su fuente exacta. Pulsa una para leerla.');
  const W = el.clientWidth, H = el.clientHeight;
  const movil = W < 560;
  const hTira = movil ? 0 : Math.round(clamp(H * 0.24, 112, 184));
  el.innerHTML = `<div class="cr2-def2${movil ? ' movil' : ''}">
    <div class="cr2-tira"${hTira ? ` style="height:${hTira}px"` : ''}>${DEFS.map((d, i) => `<button class="cr2-dt${d.id === E.def ? ' activo' : ''}" data-v="${d.id}" title="${esc(d.quien)}">
      <span class="dl">${'abcdef'[i]}</span><svg class="mini"></svg><b>${esc(d.corto)}</b><small>${esc(RASGO[d.id])}</small></button>`).join('')}</div>
    <article class="cr2-ficha2" id="cr2-ficha2"><div class="cr2-fig2" id="cr2-fig"></div>
      <p class="quien">${'abcdef'[DEFS.indexOf(D)]} · ${esc(D.quien)}</p><h3>${esc(D.titulo)}</h3>${D.html()}</article></div>`;
  el.querySelectorAll('.cr2-dt').forEach((b) => {
    miniDef(b.querySelector('svg'), DEFS.find((d) => d.id === b.dataset.v));
    b.addEventListener('click', () => elegirDef(b.dataset.v));
  });
  // figura flotando junto al texto: cuadrada para las matrices, apaisada para el tamaño de las listas
  const art = el.querySelector('#cr2-ficha2');
  const Hb = art.clientHeight - 24, Wb = art.clientWidth - 32;
  const fig = el.querySelector('#cr2-fig');
  let fw, fh;
  if (D.fig === 'tam') {
    fw = movil ? Wb : Math.round(clamp(Wb * 0.54, 340, 760));
    fh = movil ? 240 : Math.round(clamp(Math.min(Hb, fw * 0.72), 210, 560));
  } else {
    const extra = D.fig === 'uk' ? 46 : 0;
    fw = movil ? Math.min(Wb, 330) : Math.round(clamp(Math.min(Hb - extra, Wb * 0.42), 230, 560));
    fh = fw + extra;
  }
  fig.style.width = `${fw}px`; fig.style.height = `${fh}px`;
  if (D.fig === 'tam') grafTamanos(fig, D.resaltar); else matrizEsquema(fig, D.fig);
  // si sobra sitio bajo el texto (junto a la figura), la comparación de las seis en una tabla pulsable; si no cabe, fuera
  if (!movil) {
    art.insertAdjacentHTML('beforeend', tablaDefs());
    const t = art.querySelector('.cr2-comp');
    // ancho de la columna que deja la figura (si no, la tabla bajaría bajo la figura)
    t.style.width = `${Math.max(320, art.clientWidth - 32 - fw - 24)}px`;
    if (art.scrollHeight > art.clientHeight + 1) t.remove();
    else t.addEventListener('click', (ev) => { const f = ev.target.closest('[data-v]'); if (f) elegirDef(f.dataset.v); });
  }
  E.ctx.pie.innerHTML = D.fig === 'tam'
    ? 'Gráfica: entradas de cada lista según su documento (27 listas oficiales recopiladas en el documento de trabajo de materiales). El visor solo las dibuja. Referencias, en las opciones.'
    : 'Gráfica: esquema sin datos. Los ejes y los umbrales son los de la fuente citada en la ficha; la posición de las líneas es ilustrativa. Referencias, en las opciones.';
}
// Las seis, frente a frente: ejes, umbral y tamaño de la lista. Cada dato sale de su ficha (que da la cita) o de la
// recopilación de listas (b10: entradas de cada documento).
function tablaDefs() {
  const n = (id) => LISTAS.find((l) => l.id === id)?.n;
  const F = [
    ['nrc', 'importancia en el uso × restricción del suministro', 'ninguno: un continuo', '5 críticos de 11 minerales (2008)'],
    ['ue', 'riesgo de suministro × importancia económica', 'riesgo ≥ 1 e importancia ≥ 2,8 (ley de 2024)', `${n('EU_2011')} (2011) → ${n('EU_2023_critical')} (2023)`],
    ['uk', 'riesgo de suministro × vulnerabilidad económica', 'rectas de 1,4 (2021) → curva √(V × S) ≥ 4,0 (2024)', `${n('UK_2021')} (2021) → ${n('UK_2024')} (2024)`],
    ['eeuu', 'HHI y dependencia de importaciones (2018) → escenarios de interrupción (2025)', '—', `${n('US_2018')} (2018) → ${n('US_2025')} (2025)`],
    ['prod', 'potencial de producir en el propio país y demanda de los socios', '—', `Canadá ${n('CA_2021')} → ${n('CA_2024')}; Australia ${n('AU_2023_06')} → ${n('AU_2024_02')}`],
    ['cambia', 'ninguna definición aceptada por todos', 'fijado «pragmatically» (UE, 2010)', 'las listas crecen casi siempre'],
  ];
  return `<table class="cr2-comp"><thead><tr><th></th><th>Ejes o criterio</th><th>Umbral</th><th>Entradas de la lista</th></tr></thead><tbody>
    ${F.map(([id, ej, um, li]) => {
      const i = DEFS.findIndex((d) => d.id === id);
      return `<tr data-v="${id}" class="${id === E.def ? 'activo' : ''}"><td><b>${'abcdef'[i]}</b> ${esc(DEFS[i].corto)}</td><td>${esc(ej)}</td><td>${esc(um)}</td><td>${esc(li)}</td></tr>`;
    }).join('')}</tbody></table>`;
}
// El esquema de cada definición en pequeño, para la tira: matrices sin datos (NRC, UE, Reino Unido) o el número de
// entradas de las listas de su jurisdicción por fecha del documento (tabla b10).
function miniDef(el, d) {
  const w = el.clientWidth, h = el.clientHeight;
  if (w < 24 || h < 20) return;
  const svg = d3.select(el).attr('viewBox', `0 0 ${w} ${h}`);
  const met = HEX.claro.metales;
  if (d.fig !== 'tam') {
    // a la izquierda queda la letra de la ficha: el esquema se aparta
    const s = Math.min(w - 34, h - 4), x0 = Math.max(18, (w - s) / 2 + 6), y0 = (h - s) / 2;
    const fx = (u) => x0 + u * s, fy = (v) => y0 + s - v * s;
    if (d.fig === 'nrc') {
      const id = `cr2-mg-${d.id}`;
      const gr = svg.append('defs').append('linearGradient').attr('id', id).attr('x1', 0).attr('y1', 1).attr('x2', 1).attr('y2', 0);
      gr.append('stop').attr('offset', '0%').attr('stop-color', met).attr('stop-opacity', 0);
      gr.append('stop').attr('offset', '100%').attr('stop-color', met).attr('stop-opacity', 0.5);
      svg.append('rect').attr('x', x0).attr('y', y0).attr('width', s).attr('height', s).attr('fill', `url(#${id})`);
      svg.append('line').attr('x1', fx(0.15)).attr('y1', fy(0.15)).attr('x2', fx(0.85)).attr('y2', fy(0.85)).attr('stroke', TINTA).attr('stroke-width', 1.2).attr('stroke-dasharray', '3 2');
      svg.append('path').attr('d', `M${fx(0.85)},${fy(0.85)}l-5,1.5l3.5,3.5z`).attr('fill', TINTA);
    } else if (d.fig === 'ue') {
      svg.append('rect').attr('x', fx(0.38)).attr('y', y0).attr('width', fx(1) - fx(0.38)).attr('height', fy(0.46) - y0).attr('fill', met).attr('opacity', 0.28);
      svg.append('line').attr('x1', fx(0.38)).attr('x2', fx(0.38)).attr('y1', y0).attr('y2', y0 + s).attr('stroke', met).attr('stroke-width', 1.6);
      svg.append('line').attr('x1', x0).attr('x2', x0 + s).attr('y1', fy(0.46)).attr('y2', fy(0.46)).attr('stroke', met).attr('stroke-width', 1.6);
    } else {
      const k = 0.42 * 0.42;
      const pts = d3.range(0, 41).map((i) => { const u = k + (1 - k) * (i / 40); return [u, k / u]; }).filter(([, v]) => v <= 1);
      svg.append('path').attr('d', d3.line()([[fx(pts[0][0]), fy(1)], ...pts.map(([u, v]) => [fx(u), fy(v)]), [fx(1), fy(1)]]) + 'Z').attr('fill', met).attr('opacity', 0.28);
      svg.append('path').attr('d', d3.line()(pts.map(([u, v]) => [fx(u), fy(v)]))).attr('fill', 'none').attr('stroke', met).attr('stroke-width', 1.8);
    }
    svg.append('rect').attr('x', x0).attr('y', y0).attr('width', s).attr('height', s).attr('fill', 'none').attr('stroke', '#c9c4b8');
    return;
  }
  const jurs = d.id === 'eeuu' ? ['EE. UU.'] : d.id === 'prod' ? ['Canadá', 'Australia'] : ['UE'];
  const x = d3.scaleLinear([2010.5, 2026], [30, w - 16]);
  const y = d3.scaleLinear([0, 64], [h - 3, 4]);
  svg.append('line').attr('x1', 4).attr('x2', w - 4).attr('y1', y(0)).attr('y2', y(0)).attr('stroke', '#c9c4b8');
  for (const j of jurs) {
    const ls = LISTAS.filter((l) => l.jur === j && l.id !== 'UK_2025_growth');
    const c = JUR_COL[j];
    svg.append('path').datum(ls).attr('d', d3.line().x((l) => x(l.fecha)).y((l) => y(l.n))).attr('fill', 'none').attr('stroke', c).attr('stroke-width', 1.8);
    ls.forEach((l) => svg.append('circle').attr('cx', x(l.fecha)).attr('cy', y(l.n)).attr('r', 2.4).attr('fill', c));
    if (jurs.length > 1) continue; // dos líneas juntas: sin cifras (se pisarían); las da la ficha
    const a = ls[0], b = ls[ls.length - 1];
    svg.append('text').attr('x', x(a.fecha) - 3).attr('y', y(a.n) + 3).attr('text-anchor', 'end').attr('font-size', 9).attr('fill', GRIS).text(a.n);
    svg.append('text').attr('x', x(b.fecha) + 3).attr('y', y(b.n) + 3).attr('font-size', 9).attr('fill', TINTA).text(b.n);
  }
}
// La matriz de criticidad en esquema (sin materias).
function matrizEsquema(el, tipo) {
  const W = el.clientWidth, H = el.clientHeight;
  const abajo = tipo === 'uk' ? 96 : 50;
  const s = Math.max(160, Math.min(W - 70, H - 20 - abajo));
  const x0 = Math.round((W - s) / 2) + 18, y0 = Math.round((H - s - abajo + 14) / 2), x1 = x0 + s, y1 = y0 + s;
  const svg = lienzo(el, W, H);
  const fx = (u) => x0 + u * s, fy = (v) => y1 - v * s;
  const defs = svg.append('defs');
  const ejes = { nrc: ['restricción del suministro', 'importancia en el uso'], ue: ['riesgo de suministro (SR)', 'importancia económica (EI)'],
    uk: ['riesgo de suministro (S)', 'vulnerabilidad económica (V)'] }[tipo];
  const met = HEX.claro.metales;
  if (tipo === 'nrc') {
    const gr = defs.append('linearGradient').attr('id', 'cr2-grad').attr('x1', '0').attr('y1', '1').attr('x2', '1').attr('y2', '0');
    gr.append('stop').attr('offset', '0%').attr('stop-color', met).attr('stop-opacity', 0);
    gr.append('stop').attr('offset', '55%').attr('stop-color', met).attr('stop-opacity', 0.08);
    gr.append('stop').attr('offset', '100%').attr('stop-color', met).attr('stop-opacity', 0.42);
    svg.append('rect').attr('x', x0).attr('y', y0).attr('width', s).attr('height', s).attr('fill', 'url(#cr2-grad)');
    defs.append('marker').attr('id', 'cr2-flecha').attr('viewBox', '0 0 10 10').attr('refX', 8).attr('refY', 5).attr('markerWidth', 7)
      .attr('markerHeight', 7).attr('orient', 'auto').append('path').attr('d', 'M0,0L10,5L0,10z').attr('fill', TINTA);
    svg.append('line').attr('x1', fx(0.18)).attr('y1', fy(0.18)).attr('x2', fx(0.84)).attr('y2', fy(0.84)).attr('stroke', TINTA)
      .attr('stroke-width', 1.5).attr('stroke-dasharray', '5 4').attr('marker-end', 'url(#cr2-flecha)');
    rotulo(svg, fx(0.97), fy(0.93), 'más crítico', 'end');
    rotulo(svg, fx(0.03), fy(0.05), 'menos crítico', 'start', false);
    rotulo(svg, fx(0.5), fy(0.56), 'un continuo, sin umbral', 'middle', false).attr('transform', `rotate(-45 ${fx(0.5)} ${fy(0.56)})`);
  }
  if (tipo === 'ue') {
    const ux = 0.38, uy = 0.46;
    svg.append('rect').attr('x', fx(ux)).attr('y', y0).attr('width', fx(1) - fx(ux)).attr('height', fy(uy) - y0).attr('fill', met).attr('opacity', 0.16);
    svg.append('line').attr('x1', fx(ux)).attr('x2', fx(ux)).attr('y1', y0).attr('y2', y1).attr('stroke', met).attr('stroke-width', 2);
    svg.append('line').attr('x1', x0).attr('x2', x1).attr('y1', fy(uy)).attr('y2', fy(uy)).attr('stroke', met).attr('stroke-width', 2);
    svg.append('text').attr('x', fx(ux)).attr('y', y1 + 15).attr('text-anchor', 'middle').attr('font-size', 11.5).attr('font-weight', 600).text('1');
    svg.append('text').attr('x', x0 - 6).attr('y', fy(uy) + 4).attr('text-anchor', 'end').attr('font-size', 11.5).attr('font-weight', 600).text('2,8');
    rotulo(svg, fx(0.69), fy(0.76), 'crítica', 'middle', true, 14);
    rotulo(svg, fx(0.69), fy(0.76) + 16, 'SR ≥ 1 y EI ≥ 2,8', 'middle', false);
    rotulo(svg, fx(0.03), fy(0.04), 'las 17 estratégicas entran por ley', 'start', false);
  }
  if (tipo === 'uk') {
    const k = 0.42 * 0.42;
    const pts = d3.range(0, 121).map((i) => { const u = k + (1 - k) * (i / 120); return [u, k / u]; }).filter(([, v]) => v <= 1);
    const area = [[pts[0][0], 1], ...pts, [1, 1]];
    svg.append('path').attr('d', d3.line()(area.map(([u, v]) => [fx(u), fy(v)])) + 'Z').attr('fill', met).attr('opacity', 0.16);
    // zona que la curva da por crítica y las rectas no: riesgo bajo, vulnerabilidad alta (el caso del hierro)
    const zona = pts.filter(([u]) => u <= 0.42);
    svg.append('path').attr('d', d3.line()([[fx(zona[0][0]), fy(1)], ...zona.map(([u, v]) => [fx(u), fy(v)]), [fx(0.42), fy(0.42)], [fx(0.42), fy(1)]]) + 'Z')
      .attr('fill', met).attr('opacity', 0.22);
    svg.append('path').attr('d', d3.line()(pts.map(([u, v]) => [fx(u), fy(v)]))).attr('fill', 'none').attr('stroke', met).attr('stroke-width', 2.5);
    svg.append('line').attr('x1', fx(0.42)).attr('x2', fx(0.42)).attr('y1', y0).attr('y2', y1).attr('stroke', TINTA).attr('stroke-width', 1.2).attr('stroke-dasharray', '5 4');
    svg.append('line').attr('x1', x0).attr('x2', x1).attr('y1', fy(0.42)).attr('y2', fy(0.42)).attr('stroke', TINTA).attr('stroke-width', 1.2).attr('stroke-dasharray', '5 4');
    rotulo(svg, fx(0.97), fy(0.93), 'crítica: √(V × S) ≥ 4,0', 'end', true);
    rotulo(svg, fx(0.97), fy(0.42) + 15, 'rectas, como la UE', 'end', false, 11);
    rotulo(svg, fx(0.335), fy(0.66) + 5, 'A', 'middle', true, 14);
    ['A: crítica con la curva, no con', 'las rectas. Ahí cae el hierro,', 'según el Servicio Geológico Británico.'].forEach((tx, k) => {
      svg.append('text').attr('x', x0 - 20).attr('y', y1 + 52 + k * 14).attr('font-size', 11.5).style('font-family', 'var(--sans)').attr('fill', TINTA).text(tx);
    });
  }
  // marco y ejes
  svg.append('rect').attr('x', x0).attr('y', y0).attr('width', s).attr('height', s).attr('fill', 'none').attr('stroke', '#c9c4b8');
  svg.append('text').attr('x', (x0 + x1) / 2).attr('y', y1 + 32).attr('text-anchor', 'middle').attr('font-size', 12).attr('fill', TINTA).text(`${ejes[0]} →`);
  svg.append('text').attr('transform', `translate(${x0 - 24},${(y0 + y1) / 2}) rotate(-90)`).attr('text-anchor', 'middle').attr('font-size', 12).attr('fill', TINTA).text(`${ejes[1]} →`);
  svg.append('text').attr('x', x1).attr('y', y0 - 6).attr('text-anchor', 'end').attr('font-size', 10.5).attr('fill', GRIS).text('esquema, sin datos');
}
// Tamaño de las listas por fecha del documento (entradas), por jurisdicción.
const JUR_COL = { UE: CAT[0], 'EE. UU.': CAT[1], 'Canadá': CAT[2], Australia: CAT[3], 'Reino Unido': CAT[4], AIE: CAT[6] };
function grafTamanos(el, resaltar) {
  const W = el.clientWidth, H = el.clientHeight;
  el.innerHTML = '';
  const svg = lienzo(el, W, H);
  const mg = { l: 40, r: W < 360 ? 70 : W < 520 ? 88 : 104, t: 22, b: 26 };
  const x = d3.scaleLinear([2010.5, 2026.3], [mg.l, W - mg.r]);
  const y = d3.scaleLinear([0, 64], [H - mg.b, mg.t]);
  rejillaY(svg, y, [0, 20, 40, 60], mg.l, W - mg.r, (t) => t);
  tituloPanel(svg, mg.l, 12, W < 520 ? 'Entradas de cada lista, por fecha' : 'Entradas de cada lista oficial, por fecha del documento');
  ejeX(svg, x, H - mg.b + 4, clamp(Math.floor((W - mg.l - mg.r) / 60), 3, 16), [2011, 2025]);
  const fuerte = (j) => !resaltar || resaltar.includes(j);
  const grupos = d3.groups(LISTAS.filter((l) => l.id !== 'UK_2025_growth'), (l) => l.jur);
  const fin = [];
  const puntos = [];
  for (const [jur, ls] of grupos) {
    const c = JUR_COL[jur] || '#8d96a0';
    const op = fuerte(jur) ? 1 : 0.22;
    if (ls.length > 1) {
      svg.append('path').datum(ls).attr('d', d3.line().x((l) => x(l.fecha)).y((l) => y(l.n))).attr('fill', 'none').attr('stroke', c)
        .attr('stroke-width', 2).attr('opacity', op);
    }
    if (jur === 'EE. UU.') {
      svg.append('path').datum(ls).attr('d', d3.line().x((l) => x(l.fecha)).y((l) => y(l.g))).attr('fill', 'none').attr('stroke', c)
        .attr('stroke-width', 1.5).attr('stroke-dasharray', '4 3').attr('opacity', op);
      const u = ls[ls.length - 1];
      if (fuerte(jur)) fin.push({ y: y(u.g), t: 'por grupos', c, x: x(u.fecha), debil: true });
    }
    for (const l of ls) puntos.push({ l, c, op });
    const u = ls[ls.length - 1];
    fin.push({ y: y(u.n), t: jur, c, x: x(u.fecha), op });
  }
  const uk25 = LISTAS.find((l) => l.id === 'UK_2025_growth');
  if (uk25) puntos.push({ l: uk25, c: JUR_COL['Reino Unido'], op: fuerte('Reino Unido') ? 1 : 0.22, hueco: true });
  const g = svg.append('g');
  for (const pt of puntos) {
    g.append('circle').attr('cx', x(pt.l.fecha)).attr('cy', y(pt.l.n)).attr('r', 4.5).attr('fill', pt.hueco ? '#fff' : pt.c)
      .attr('stroke', pt.hueco ? pt.c : '#fff').attr('stroke-width', pt.hueco ? 2 : 1.5).attr('opacity', pt.op).style('cursor', 'default')
      .on('pointermove', (ev) => tip(htmlLista(pt.l), ev)).on('pointerleave', () => tip(null));
  }
  // rótulos: jurisdicciones con varias listas al final de su línea; las de una sola, junto al punto
  const solos = grupos.filter(([, ls]) => ls.length === 1).map(([j]) => j);
  const items = fin.filter((f) => !solos.includes(f.t)).map((f) => ({ ...f }));
  separar(items, 13, mg.t, H - mg.b - 2);
  for (const f of items) {
    rotulo(svg, W - mg.r + 8, f.y + 4, f.t, 'start', !f.debil, 11).attr('fill', f.debil ? GRIS : TINTA).attr('opacity', f.op ?? 1);
    svg.append('line').attr('x1', f.x + 6).attr('x2', W - mg.r + 5).attr('y1', f.y).attr('y2', f.y).attr('stroke', f.c).attr('stroke-width', 0.8)
      .attr('opacity', (f.op ?? 1) * 0.6);
  }
  for (const [jur, ls] of grupos.filter(([, ls]) => ls.length === 1)) {
    const l = ls[0];
    rotulo(svg, x(l.fecha), y(l.n) - 9, jur, 'middle', false, 10.5).attr('opacity', fuerte(jur) ? 1 : 0.4);
  }
  if (uk25 && fuerte('Reino Unido')) rotulo(svg, x(uk25.fecha) - 7, y(uk25.n) + 4, 'críticos y de crecimiento', 'end', false, 10);
}
function htmlLista(l) {
  const c = CAMBIOS.find((x) => x.a === l.id);
  let t = `<b>${esc(l.et)}</b><br><span class="n">${l.n}</span> <span class="gris">entradas${l.rec !== 'declarado' ? ' (recuento de las enumeradas: el documento no da cifra)' : ''}</span>`;
  if (l.g !== l.n) t += `<br><span class="gris">${l.g} materias o grupos</span>`;
  t += `<br><span class="gris">${{ c: 'lista de criticidad', e: 'lista estratégica o de reserva', f: 'lista de foco o de crecimiento' }[l.t]}</span>`;
  if (c) {
    t += c.altas.length ? `<br>+ ${esc(c.altas.join(', '))}` : '';
    t += c.bajas.length ? `<br>− ${esc(c.bajas.join(', '))}` : '';
    if (!c.altas.length && !c.bajas.length) t += '<br><span class="gris">sin cambios frente a la anterior</span>';
  }
  return t + `<br><span class="gris">${esc(l.doc.slice(0, 140))}${l.doc.length > 140 ? '…' : ''}</span>`;
}

// ════════════════════ 2. LAS LISTAS ════════════════════
const JUR_ORDEN = ['UE', 'EE. UU.', 'China', 'Japón', 'Canadá', 'Australia', 'Reino Unido', 'India', 'AIE'];
const FILTROS = [['todas', 'Todas (56)'], ['5', 'En 5 listas o más'], ['10', 'En 10 o más'], ['serie', 'Con serie en VETA']];
function filasMatriz(filtro) {
  let filas = MATRIZ.map((r, i) => ({ fila: r[0], nombre: r[1], n: r[2], nt: r[3], celdas: r[4], orden: i, mat: FILA_MAT[r[0]] || null }));
  filas.forEach((f) => { f.primera = f.celdas.search(/[LBS]/); f.serie = !!(f.mat && tieneSerie(MAT.get(f.mat))); });
  if (filtro === '5') filas = filas.filter((f) => f.n >= 5);
  if (filtro === '10') filas = filas.filter((f) => f.n >= 10);
  if (filtro === 'serie') filas = filas.filter((f) => f.serie);
  if (E.lo === 'alfa') filas.sort((p, q) => p.nombre.localeCompare(q.nombre, 'es'));
  if (E.lo === 'primera') filas.sort((p, q) => LISTAS[p.primera].fecha - LISTAS[q.primera].fecha || q.n - p.n);
  return filas;
}
function opcionesListas() {
  return `<h4>Mostrar</h4>${seg('cr2-lm', [['matriz', 'Materia por lista'], ['cambios', 'Altas y bajas']], E.lm)}
    ${E.lm === 'matriz' ? `<h4>Materias</h4><select id="cr2-lf">${FILTROS.map(([v, t]) => `<option value="${v}"${v === E.lfReal ? ' selected' : ''}>${t}</option>`).join('')}</select>
    <h4>Orden</h4>${seg('cr2-lo', [['n', 'Más listas'], ['primera', 'Primera lista'], ['alfa', 'A-Z']], E.lo)}` : ''}
    <p class="cr2-op-nota">Contar en cuántas listas figura cada materia es lo que hacen Hayes y McCullough (2018) con 32 estudios de
    criticidad: las más señaladas son las tierras raras, el grupo del platino y el indio ${cita('hayes2018', 'resumen')}.</p>
    <p class="cr2-op-nota">No todas las listas miden lo mismo: China (catálogo de un plan) y Japón (alcance de una reserva) no evalúan
    criticidad; la AIE delimita un informe; Canadá y Australia usan un criterio de productor. Pulsa una materia con serie en VETA para ver
    su historia. Sin serie en ninguna base: ${SIN_SERIE}.</p>${listaRefs(['b10', 'hayes2018'])}`;
}
function enlazarListas() {
  alSeg('cr2-lm', (v) => { E.lm = v; guardar('lm', v === 'matriz' ? null : v); opciones(); dibujar(); });
  alSeg('cr2-lo', (v) => { E.lo = v; opciones(); dibujar(); });
  E.ctx.opciones.querySelector('#cr2-lf')?.addEventListener('change', (ev) => { E.lf = ev.target.value; guardar('lf', E.lf); dibujar(); });
}
function vistaListas(el) {
  if (E.lm === 'cambios') return vistaCambios(el);
  cabecera('Materiales críticos · las listas', `${MATRIZ.length} materias en ${LISTAS.length} listas oficiales, 2011-2025`,
    'Cada fila, una materia; cada columna, una lista de un país o de la AIE por fecha. Oscuro: lista de criticidad; claro: lista estratégica, de reserva o de foco.');
  const W = el.clientWidth, H = el.clientHeight;
  el.innerHTML = `<div class="cr2-llena"><div class="cr2-leyenda">
    <span class="k"><i style="background:${LISTA_C}"></i>en una lista de criticidad</span>
    <span class="k"><i style="background:${LISTA_E}"></i>en una lista estratégica, de reserva o de foco</span>
    <span class="k"><i class="o" style="background:#fff;border:2px solid ${TINTA}"></i>también (o solo) en su sublista</span>
    <span class="k"><i class="o" style="background:${HEX.claro.metales}"></i>con serie en VETA</span></div>
    <div class="cr2-fig desliza" id="cr2-fig"></div></div>`;
  const fig = el.querySelector('#cr2-fig');
  const Hf = fig.clientHeight;
  const cab = 64, pie = 6;
  // Filas que caben a 12 px como mínimo; si no caben todas, se empieza con las de 5 listas o más (y se dice).
  const caben = Math.floor((Hf - cab - pie) / 12);
  if (!E.lf) E.lfReal = MATRIZ.length <= caben ? 'todas' : filasMatriz('5').length <= caben ? '5' : '10';
  else E.lfReal = E.lf;
  const sel = E.ctx.opciones.querySelector('#cr2-lf');
  if (sel) sel.value = E.lfReal;
  const filas = filasMatriz(E.lfReal);
  const lblW = Math.min(150, Math.max(104, W * 0.17)), derW = 76;
  const nCol = LISTAS.length;
  const huecos = JUR_ORDEN.length - 1;
  const cw = clamp(Math.floor((W - lblW - derW - 16 - huecos * 6) / nCol), 10, 34);
  const rh = clamp(Math.floor((Hf - cab - pie) / Math.max(1, filas.length)), 8, 22);
  const anchoTot = lblW + nCol * cw + huecos * 6 + derW;
  const ox = Math.max(8, Math.floor((W - anchoTot) / 2));
  const svg = lienzo(fig, W, Math.max(Hf, cab + filas.length * rh + pie));
  // x de cada columna, con un hueco entre jurisdicciones
  const cx = []; let xx = ox + lblW, prevJ = null;
  LISTAS.forEach((l) => { if (prevJ && l.jur !== prevJ) xx += 6; cx.push(xx); xx += cw; prevJ = l.jur; });
  const xDer = xx + 10;
  // cabecera: jurisdicción, año y barra del tamaño (entradas)
  const maxN = d3.max(LISTAS, (l) => l.n);
  for (const j of JUR_ORDEN) {
    const idx = LISTAS.map((l, i) => (l.jur === j ? i : -1)).filter((i) => i >= 0);
    const xa = cx[idx[0]], xb = cx[idx[idx.length - 1]] + cw;
    const t = svg.append('text').attr('x', (xa + xb) / 2).attr('y', 11).attr('text-anchor', 'middle').attr('font-size', 10.5).attr('font-weight', 600)
      .attr('fill', TINTA).text(j);
    if (t.node().getComputedTextLength() > xb - xa + 4) t.text({ 'EE. UU.': 'EUA', 'Reino Unido': 'R. U.', Australia: 'Aus.', 'Canadá': 'Can.', 'Japón': 'Jap.', China: 'Chi.', India: 'Ind.' }[j] || j);
    svg.append('line').attr('x1', xa).attr('x2', xb).attr('y1', 15).attr('y2', 15).attr('stroke', TINTA).attr('stroke-width', 1);
  }
  LISTAS.forEach((l, i) => {
    const etiqueta = /AU_2023_06/.test(l.id) ? 'jun' : /AU_2023_12/.test(l.id) ? 'dic' : /AU_2024/.test(l.id) ? '24' : `${String(l.anio).slice(2)}`;
    svg.append('text').attr('x', cx[i] + cw / 2).attr('y', 27).attr('text-anchor', 'middle').attr('font-size', cw < 14 ? 8.5 : 10).attr('fill', GRIS).text(etiqueta);
    const hb = 26 * (l.n / maxN);
    svg.append('rect').attr('x', cx[i] + 1).attr('width', cw - 2).attr('y', cab - 6 - hb).attr('height', hb).attr('fill', l.t === 'c' ? LISTA_C : LISTA_E).attr('opacity', 0.55);
    svg.append('rect').attr('x', cx[i]).attr('width', cw).attr('y', 30).attr('height', cab - 34).attr('fill', 'transparent')
      .on('pointermove', (ev) => tip(htmlLista(l), ev)).on('pointerleave', () => tip(null));
  });
  svg.append('text').attr('x', xDer).attr('y', 27).attr('font-size', 10).attr('fill', GRIS).text('listas');
  svg.append('text').attr('x', ox + lblW - 6).attr('y', cab - 8).attr('text-anchor', 'end').attr('font-size', 10).attr('fill', GRIS).text('entradas ↑');
  // filas
  const fs = rh >= 13 ? 11.5 : rh >= 11 ? 10.5 : 9.5;
  filas.forEach((f, r) => {
    const y0 = cab + r * rh;
    const g = svg.append('g').attr('class', 'cr2-fila').style('cursor', f.serie ? 'pointer' : 'default');
    g.append('rect').attr('x', ox).attr('width', xDer + derW - ox - 10).attr('y', y0).attr('height', rh).attr('fill', r % 2 ? '#ffffff' : FONDO_FILA);
    g.append('text').attr('x', ox + lblW - 6).attr('y', y0 + rh / 2 + fs * 0.35).attr('text-anchor', 'end').attr('font-size', fs)
      .style('font-family', 'var(--sans)').attr('fill', TINTA).text(f.nombre);
    if (f.serie) g.append('circle').attr('cx', ox + 4).attr('cy', y0 + rh / 2).attr('r', Math.min(3.5, rh / 3)).attr('fill', HEX.claro.metales);
    [...f.celdas].forEach((c, i) => {
      if (c === '.') return;
      const l = LISTAS[i];
      const pad = rh > 10 ? 1 : 0.5;
      if (c === 'L' || c === 'B') {
        g.append('rect').attr('x', cx[i] + 1).attr('y', y0 + pad).attr('width', cw - 2).attr('height', rh - 2 * pad).attr('rx', 1.5)
          .attr('fill', l.t === 'c' ? LISTA_C : LISTA_E);
      }
      if (c === 'B' || c === 'S') {
        g.append('circle').attr('cx', cx[i] + cw / 2).attr('cy', y0 + rh / 2).attr('r', Math.max(1.6, Math.min(3.4, rh / 3.6)))
          .attr('fill', c === 'B' ? '#ffffff' : 'none').attr('stroke', c === 'B' ? 'none' : TINTA).attr('stroke-width', 1.4);
      }
    });
    // número de listas (de 22)
    const bw = (derW - 30) * (f.n / nCol);
    g.append('rect').attr('x', xDer).attr('y', y0 + rh * 0.25).attr('width', bw).attr('height', rh * 0.5).attr('fill', '#a9a296');
    g.append('text').attr('x', xDer + bw + 4).attr('y', y0 + rh / 2 + fs * 0.35).attr('font-size', fs - 0.5).attr('fill', TINTA).text(f.n);
    g.append('rect').attr('x', ox).attr('width', xDer + derW - ox - 10).attr('y', y0).attr('height', rh).attr('fill', 'transparent')
      .on('pointermove', (ev) => {
        const [mx] = d3.pointer(ev, svg.node());
        const i = cx.findIndex((c0) => mx >= c0 && mx < c0 + cw);
        let t = `<b>${esc(f.nombre)}</b> · en ${f.n} de ${nCol} listas${f.nt > f.n ? ` (${f.nt} con las sublistas)` : ''}`;
        if (i >= 0) {
          const c = f.celdas[i], l = LISTAS[i];
          const sub = SUBLISTAS.find((s) => s.col === l.id);
          t += `<br>${esc(l.et)}: ${c === '.' ? '<span class="gris">no está</span>' : c === 'L' ? 'en la lista' : c === 'B' ? `en la lista y en su sublista${sub ? ` (${esc(sub.et.split(': ')[1] || sub.et)})` : ''}` : `solo en la sublista${sub ? ` (${esc(sub.et.split(': ')[1] || sub.et)})` : ''}`}`;
        }
        t += f.serie ? '<br><span class="gris">pulsa para ver su historia en la base</span>' : '<br><span class="gris">sin serie en las bases de VETA</span>';
        tip(t, ev);
      })
      .on('pointerleave', () => tip(null))
      .on('click', () => { if (f.serie) { tip(null); irAHistoria(f.mat); } });
  });
  const vistas = filas.length < MATRIZ.length ? `Se ven ${filas.length} de las ${MATRIZ.length} materias (${FILTROS.find((x) => x[0] === E.lfReal)[1].toLowerCase()}); las demás, con «Materias» en las opciones. ` : '';
  E.ctx.pie.innerHTML = `${vistas}Fuente: 27 listas oficiales, tomadas de sus documentos y recopiladas en el documento de trabajo de materiales (referencia en las opciones). Cada materia cuenta una vez por lista.`;
}
function vistaCambios(el) {
  cabecera('Materiales críticos · las listas', 'Qué entra y qué sale en cada edición',
    'Altas y bajas entre ediciones sucesivas de la misma lista. Pulsa una materia con serie en VETA para ver su historia.');
  const porEs = new Map(MATRIZ.map((r) => [r[1], FILA_MAT[r[0]]]));
  const chip = (t, tipo) => {
    const mid = porEs.get(t);
    const ok = mid && MAT.has(mid) && tieneSerie(MAT.get(mid));
    return `<span class="cr2-chip ${tipo}"${ok ? ` data-m="${mid}" title="Ver su historia"` : ''}>${tipo === 'alta' ? '+' : '−'} ${esc(t)}</span>`;
  };
  const L = new Map(LISTAS.map((l) => [l.id, l]));
  el.innerHTML = `<div class="cr2-llena"><div class="cr2-leyenda"><span class="k"><span class="cr2-chip baja">− sale</span></span>
    <span class="k"><span class="cr2-chip alta">+ entra</span></span><span class="k">debajo de cada paso, entradas del documento antes y después (y por grupos, si cambia)</span></div>
    <div class="cr2-cambios"><table><tbody>${CAMBIOS.map((c) => {
      const a = L.get(c.de), b = L.get(c.a);
      const nota = !c.mismo ? ' · otra lista: críticos y de crecimiento' : c.gde !== c.nde || c.ga !== c.na ? ` · grupos ${c.gde} → ${c.ga}` : '';
      const chips = [...c.bajas.map((t) => chip(t, 'baja')), ...c.altas.map((t) => chip(t, 'alta'))].join('');
      return `<tr><td class="paso">${esc(a.et)} → ${esc(b.et.replace(b.jur + " ", ""))}<span>${c.nde} → ${c.na}${nota}</span></td>
        <td>${chips || '<span class="nota">sin cambios</span>'}</td></tr>`;
    }).join('')}</tbody></table></div></div>`;
  el.querySelector('.cr2-cambios').addEventListener('click', (ev) => {
    const c = ev.target.closest('[data-m]');
    if (c) irAHistoria(c.dataset.m);
  });
  E.ctx.pie.innerHTML = `Fuente: listas oficiales recopiladas en el documento de trabajo de materiales (altas y bajas por materia entre ediciones sucesivas). EE. UU. cuenta desde 2022 cada tierra rara y cada metal
    del grupo del platino: por eso pasa de 35 a 50 entradas con menos grupos (35 → 32).`;
}

// ════════════════════ 3. HISTORIA ════════════════════
function grupoMat(m) { return ESTRATEGICA.has(m.id) ? 'est' : CRITICA_UE.has(m.id) ? 'fun' : 'otra'; }
function opcionesHistoria() {
  const m = MAT.get(E.mat);
  const og = (g, t) => `<optgroup label="${t}">${MATERIALES.filter((x) => grupoMat(x) === g && tieneSerie(x))
    .sort((p, q) => p.nombre.localeCompare(q.nombre, 'es')).map((x) => `<option value="${x.id}"${x.id === m.id ? ' selected' : ''}>${esc(x.nombre)}</option>`).join('')}</optgroup>`;
  const alts = alternativas(m);
  const pid = alts.some((p) => p.id === E.serie) ? E.serie : m.nodo;
  const fila = MATRIZ.find((r) => FILA_MAT[r[0]] === m.id);
  const ins = [
    ESTRATEGICA.has(m.id) ? '<span class="cr2-ins est">Estratégica UE</span>' : '',
    CRITICA_UE.has(m.id) ? '<span class="cr2-ins">Crítica UE</span>' : '',
    fila ? `<span class="cr2-ins">en ${fila[2]} de 22 listas</span>` : '',
    E.I.prod.get(pid)?.etapa === 'procesado' ? '<span class="cr2-ins proc">serie procesada</span>' : '',
  ].join('');
  const lit = LIT[m.id];
  return `<h4>Materia</h4><select id="cr2-mat">${og('est', 'Estratégicas de la UE (anexo I)')}${og('fun', 'Críticas de la UE (anexo II)')}${og('otra', 'En otras listas')}</select>
    <div class="cr2-insignias">${ins}</div>
    <h4>Serie de la base</h4><select id="cr2-serie">${alts.map((p) => `<option value="${p.id}"${p.id === pid ? ' selected' : ''}>${esc(p.nombre)} · ${esc(p.detalle || p.base_fisica || '')}${p.id === m.nodo ? ' (la usada)' : ''}</option>`).join('')}</select>
    <p class="cr2-op-nota">${pid === m.nodo ? esc(m.porque) : 'Otra serie de la base para la misma materia: cambia la etapa o la base física (masa bruta, contenido de elemento u óxido).'}</p>
    <h4>Gráfica</h4>${seg('cr2-panel', [['siglo', 'Siglo y medio'], ['anio', 'Un año, en el mapa']], E.panel)}
    <h4>Señalar</h4><div class="cr2-checks">
      <label><input type="checkbox" id="cr2-av"${E.avisos ? ' checked' : ''}> años con aviso (total parcial o pocos territorios)</label>
      <label><input type="checkbox" id="cr2-es"${E.estimado ? ' checked' : ''}> lo estimado por la base</label></div>
    ${E.panel === 'anio' ? `<h4>Círculos</h4>${seg('cr2-esc', [['periodo', 'Escala fija'], ['anio', 'Del año']], E.escala)}` : ''}
    <h4>La literatura sobre esta materia</h4>
    ${lit ? `<ul class="cr2-lit">${lit.map(([t, r, l]) => `<li>${esc(t)}<span class="ref">${esc(REF[r][0])}${l ? `, ${esc(l)}` : ''}. ${esc(REF[r][1])}.</span></li>`).join('')}</ul>`
    : '<p class="cr2-op-nota">El documento de trabajo no tiene afirmaciones verificadas sobre esta materia.</p>'}
    <h4>Cómo se calcula</h4><p class="cr2-op-nota" id="cr2-calc"></p>`;
}
function enlazarHistoria() {
  const o = E.ctx.opciones;
  o.querySelector('#cr2-mat').addEventListener('change', (ev) => { E.mat = ev.target.value; E.serie = null; E.anio = null; guardar('m', E.mat); guardar('s', null); guardar('y', null); pintar(); });
  o.querySelector('#cr2-serie').addEventListener('change', (ev) => {
    E.serie = ev.target.value === MAT.get(E.mat).nodo ? null : ev.target.value; E.anio = null; guardar('s', E.serie); guardar('y', null); pintar();
  });
  alSeg('cr2-panel', (v) => { E.panel = v; guardar('p', v === 'siglo' ? null : v); pintar(); });
  alSeg('cr2-esc', (v) => { E.escala = v; o.querySelectorAll('#cr2-esc [data-v]').forEach((b) => b.classList.toggle('activo', b.dataset.v === v)); E.mapaUpd?.(E.anio); });
  o.querySelector('#cr2-av').addEventListener('change', (ev) => { E.avisos = ev.target.checked; dibujar(); });
  o.querySelector('#cr2-es').addEventListener('change', (ev) => { E.estimado = ev.target.checked; dibujar(); });
}
async function vistaHistoria(el, turno) {
  const m = MAT.get(E.mat);
  const alts = alternativas(m);
  const pid = alts.some((p) => p.id === E.serie) ? E.serie : m.nodo;
  const C = await cargarSerie(pid);
  if (!vigente(turno)) return;
  const { p, A } = C;
  cabecera('Materiales críticos · historia', `${esc(m.nombre)}: quién lo ha extraído${A ? ` desde ${A.desde}` : ''}`,
    p ? [p.nombre, p.detalle || p.base_fisica, p.unidad === 't' ? 'toneladas' : p.unidad, A ? `${A.desde}-${A.a1}` : '', A ? `${A.nTerr} territorios con alguna cifra` : '']
      .filter(Boolean).map(esc).join(' · ') : '');
  if (!A) {
    el.innerHTML = '<p class="nota" style="padding:18px">Esta serie no trae producción por territorio.</p>';
    E.ctx.pie.textContent = '';
    return;
  }
  C.tinta = tinta(p);
  C.L = coloresLideres(A.anios);
  if (E.anio == null || E.anio < A.a0 || E.anio > A.a1) E.anio = A.ref;
  if (E.panel === 'anio') await panelAnio(el, C, turno); else panelSiglo(el, C);
  const den = A.sinMundo ? `La base no trae total mundial en ${A.sinMundo} de sus ${A.nAnios} años con cifra: esos años la cuota se calcula sobre la suma de los territorios.` : 'La cuota se calcula sobre el total mundial que publica la base.';
  const calc = document.getElementById('cr2-calc');
  if (calc) {
    calc.innerHTML = `${den} Cuota, primero, tres primeros e índice de Herfindahl-Hirschman (suma de los cuadrados de las cuotas en %) solo en
      años con al menos tres territorios con cifra: con uno o dos miden la cobertura, no la concentración. Avisos: total parcial según la base,
      o cifra de menos del 60 % de los territorios del decenio anterior. Las entidades históricas (URSS, India británica…) cuentan por sí
      mismas y no se reparten: en 1992 una cuota grande se parte en varias aunque no cambie ninguna mina. El visor no estima nada.`;
  }
  E.ctx.pie.innerHTML = `Fuente: ${p.base === 'agricultura' ? 'base agraria' : 'base de minerales'} de VETA, producción por territorio y total mundial, hasta ${A.a1}
    (último año con cobertura suficiente${A.a1d > A.a1 ? `; la base llega a ${A.a1d} con pocos territorios` : ''}). Cómo se calcula: en las opciones.`;
}
function cifrasHtml(C) {
  const { A, p } = C;
  const o = A.de(A.ref);
  const eqv = o?.hhi ? 10000 / o.hhi : null;
  return `<div class="cr2-cifras">
    <div><span class="t">Producción, ${A.ref}</span><span class="v">${cantidad(o?.mundo ?? o?.suma, p.unidad)}</span><span class="u">${o?.deMundo ? 'total de la base' : 'suma de los territorios'}</span></div>
    <div><span class="t">1.º en ${A.ref}</span><span class="v txt" title="${esc(nombreT(o?.lider, false))}">${esc(o?.lider ? nombreT(o.lider) : '—')}</span><span class="u">${pct(o?.top1)} del total</span></div>
    <div><span class="t">Tres primeros, ${A.ref}</span><span class="v">${pct0(o?.top3)}</span><span class="u" title="${o?.filas.slice(0, 3).map((f) => esc(nombreT(f.id))).join(', ')}">${o?.filas.slice(0, 3).map((f) => esc(nombreT(f.id))).join(', ')}</span></div>
    <div><span class="t">HHI, ${A.ref}</span><span class="v">${miles(o?.hhi)}</span><span class="u">${eqv ? `= ${num(eqv, eqv < 10 ? 1 : 0)} iguales` : ''}</span></div>
    <div><span class="t">Años con cuota</span><span class="v">${A.conCuota}</span><span class="u">${C.L.cuenta.size} líder${C.L.cuenta.size === 1 ? "" : "es"} distinto${C.L.cuenta.size === 1 ? "" : "s"}</span></div></div>`;
}
function leyendaRelevos(L) {
  const k = (id) => `<span class="k" title="${esc(nombreT(id, false))}"><i style="background:${L.col.get(id)}"></i>${esc(nombreT(id))} <span class="n">${L.cuenta.get(id)}</span></span>`;
  const otros = L.otros.length ? `<span class="k" title="${esc(L.otros.map((id) => nombreT(id)).join(', '))}"><i style="background:${OTROS}"></i>otros (${L.otros.length})</span>` : '';
  return `<div class="cr2-leyenda"><span class="k">Primer productor (años en cabeza):</span>${L.top.map(k).join('')}${otros}</div>`;
}
// Siglo y medio: producción, cobertura, relevos, cuotas e HHI en paneles alineados sobre el mismo eje de años.
function panelSiglo(el, C) {
  const { A, p, L } = C;
  el.innerHTML = `<div class="cr2-llena">${cifrasHtml(C)}${leyendaRelevos(L)}<div class="cr2-fig" id="cr2-fig"></div></div>`;
  const fig = el.querySelector('#cr2-fig');
  const W = fig.clientWidth, H = fig.clientHeight;
  const svg = lienzo(fig, W, H);
  const estrecho = W < 520;
  const mg = { l: 50, r: estrecho ? 14 : 84 };
  const x = d3.scaleLinear([A.a0 - 0.5, A.a1 + 0.5], [mg.l, W - mg.r]);
  const tt = 14, gap = 10, hStrip = 14, hRel = 24, ejeH = 20;
  const fijo = 6 + (tt + hStrip) * (E.estimado ? 2 : 1) + (tt + hRel) + 3 * tt + 5 * gap + ejeH;
  const flex = Math.max(120, H - fijo);
  const hP = Math.round(flex * 0.4), hC = Math.round(flex * 0.32), hH = flex - hP - hC;
  let yy = 6;
  const bloques = {};
  const sig = (nombre, h) => { bloques[nombre] = { t: yy, y0: yy + tt, y1: yy + tt + h }; yy += tt + h + gap; };
  sig('prod', hP); sig('n', hStrip); if (E.estimado) sig('est', hStrip); sig('rel', hRel); sig('cuo', hC); sig('hhi', hH);
  const yEje = yy - gap + 4;
  const avisoPred = (o) => o.aviso;
  // producción mundial
  const b = bloques.prod;
  const serie = A.anios.map((o) => ({ a: o.a, v: o.mundo != null ? o.mundo : o.n ? o.suma : null, o }));
  const yP = d3.scaleLinear([0, d3.max(serie, (d) => d.v) || 1], [b.y1, b.y0 + 4]).nice(3);
  const u = escalaUnidad(yP.domain()[1], p.unidad);
  const ticks = yP.ticks(3);
  const paso = ticks.length > 1 ? (ticks[1] - ticks[0]) / u.k : 1;
  const dec = paso >= 1 ? 0 : Math.min(3, Math.ceil(-Math.log10(paso) - 1e-9));
  tituloPanel(svg, mg.l, b.t + 10, `Producción mundial · ${u.u} · ${p.base_fisica || ''}`);
  if (E.avisos) bandas(svg, x, A.anios, (o) => o.parcial, b.y0, b.y1, PARCIAL_BANDA);
  rejillaY(svg, yP, ticks, mg.l, W - mg.r, (t) => num(t / u.k, dec));
  svg.append('path').datum(serie).attr('d', d3.area().defined((d) => d.v != null).x((d) => x(d.a)).y0(yP(0)).y1((d) => yP(d.v))).attr('fill', C.tinta).attr('opacity', 0.1);
  lineaSerie(svg, x, yP, serie, C.tinta, 2);
  const r = serie.find((d) => d.a === A.ref);
  if (r?.v != null && !estrecho) {
    svg.append('circle').attr('cx', x(r.a)).attr('cy', yP(r.v)).attr('r', 4).attr('fill', C.tinta).attr('stroke', '#fff').attr('stroke-width', 2);
    const izq = x(r.a) > mg.l + 170;
    rotulo(svg, x(r.a) + (izq ? -9 : 9), Math.max(yP(r.v) - 6, b.y0 + 12), `${r.a}: ${cantidad(r.v, p.unidad)}`, izq ? 'end' : 'start');
  }
  // territorios con cifra y parte estimada
  const ancho = Math.max(1, x(A.a0 + 0.5) - x(A.a0 - 0.5));
  const hueco = ancho > 4 ? 1 : 0;
  const maxN = d3.max(A.anios, (o) => o.n) || 1;
  const bn = bloques.n;
  tituloPanel(svg, mg.l, bn.t + 10, `Territorios con cifra (hasta ${maxN}); en blanco, menos de tres: sin cuota`);
  for (const o of A.anios) {
    if (!o.n) continue;
    const hh = Math.max(1, (hStrip * o.n) / maxN);
    svg.append('rect').attr('x', x(o.a - 0.5) + hueco / 2).attr('width', ancho - hueco).attr('y', bn.y1 - hh).attr('height', hh).attr('fill', o.n < 3 ? '#e6e1d6' : '#b9b2a5');
  }
  if (E.estimado) {
    const be = bloques.est;
    tituloPanel(svg, mg.l, be.t + 10, 'Parte del total estimada por la base (0-100 %)');
    svg.append('rect').attr('x', mg.l).attr('width', W - mg.r - mg.l).attr('y', be.y0).attr('height', hStrip).attr('fill', '#f7f5f0');
    for (const o of A.anios) {
      if (!o.est) continue;
      const hh = Math.max(1, hStrip * o.est);
      svg.append('rect').attr('x', x(o.a - 0.5) + hueco / 2).attr('width', ancho - hueco).attr('y', be.y1 - hh).attr('height', hh).attr('fill', '#a3abb4');
    }
  }
  // relevos
  const br = bloques.rel;
  tituloPanel(svg, mg.l, br.t + 10, 'Primer productor de cada año');
  bandaRelevos(svg, x, A.anios, br.y0, hRel, L.col, E.avisos);
  // cuotas
  const bc = bloques.cuo;
  const yC = d3.scaleLinear([0, 1], [bc.y1, bc.y0 + 2]);
  tituloPanel(svg, mg.l, bc.t + 10, 'Cuota del primero y de los tres primeros (% del total mundial)');
  if (E.avisos) bandas(svg, x, A.anios, avisoPred, bc.y0, bc.y1, AVISO_BANDA);
  rejillaY(svg, yC, [0, 0.5, 1], mg.l, W - mg.r, (t) => `${t * 100} %`);
  const s3 = A.anios.map((o) => ({ a: o.a, v: o.top3 ?? null })), s1 = A.anios.map((o) => ({ a: o.a, v: o.top1 ?? null }));
  lineaSerie(svg, x, yC, s3, C.tinta, 2);
  lineaSerie(svg, x, yC, s1, TINTA, 1.6);
  // HHI
  const bh = bloques.hhi;
  const yH = d3.scaleLinear([0, 10000], [bh.y1, bh.y0 + 2]);
  tituloPanel(svg, mg.l, bh.t + 10, 'Índice de Herfindahl-Hirschman (0-10 000)');
  if (E.avisos) bandas(svg, x, A.anios, avisoPred, bh.y0, bh.y1, AVISO_BANDA);
  rejillaY(svg, yH, [0, 5000, 10000], mg.l, W - mg.r, (t) => miles(t));
  for (const n of [2, 5]) {
    svg.append('line').attr('x1', mg.l).attr('x2', W - mg.r).attr('y1', yH(10000 / n)).attr('y2', yH(10000 / n)).attr('stroke', '#b9b2a5').attr('stroke-dasharray', '2 3');
  }
  lineaSerie(svg, x, yH, A.anios.map((o) => ({ a: o.a, v: o.hhi ?? null })), TINTA, 1.8);
  // rótulos al final (último año sin aviso)
  if (!estrecho) {
    const ult = (f) => [...A.anios].reverse().find((o) => !o.aviso && f(o) != null);
    const items = [];
    const u3 = ult((o) => o.top3), u1 = ult((o) => o.top1), uh = ult((o) => o.hhi);
    if (u3) items.push({ y: yC(u3.top3), t: `tres ${pct0(u3.top3)}`, c: C.tinta, cx: x(u3.a), cy: yC(u3.top3) });
    if (u1) items.push({ y: yC(u1.top1), t: `1.º ${pct0(u1.top1)}`, c: TINTA, cx: x(u1.a), cy: yC(u1.top1) });
    separar(items, 13, bc.y0 + 4, bc.y1);
    for (const it of items) {
      svg.append('circle').attr('cx', it.cx).attr('cy', it.cy).attr('r', 3.5).attr('fill', it.c).attr('stroke', '#fff').attr('stroke-width', 1.5);
      rotulo(svg, W - mg.r + 7, it.y + 4, it.t, 'start', true, 11);
    }
    if (uh) {
      svg.append('circle').attr('cx', x(uh.a)).attr('cy', yH(uh.hhi)).attr('r', 3.5).attr('fill', TINTA).attr('stroke', '#fff').attr('stroke-width', 1.5);
      rotulo(svg, W - mg.r + 7, yH(uh.hhi) + 4, miles(uh.hhi), 'start', true, 11);
    }
    for (const n of [2, 5]) {
      if (!uh || Math.abs(yH(10000 / n) - yH(uh.hhi)) > 12) rotulo(svg, W - mg.r + 7, yH(10000 / n) + 4, `= ${n} iguales`, 'start', false, 10);
    }
  }
  ejeX(svg, x, yEje);
  capaHover(svg, x, bloques.prod.y0, bh.y1, A.a0, A.a1, (a) => htmlAnio(C, a), (a) => {
    tip(null); E.anio = a; E.panel = 'anio'; guardar('p', 'anio'); guardar('y', a); pintar();
  });
}
function bandaRelevos(svg, x, anios, y0, h, col, conAviso, rotular = true) {
  const tramos = [];
  for (const o of anios) {
    if (!o.lider) continue;
    const u = tramos[tramos.length - 1];
    if (u && u.id === o.lider && u.a1 === o.a - 1) u.a1 = o.a; else tramos.push({ id: o.lider, a0: o.a, a1: o.a });
  }
  const g = svg.append('g').attr('pointer-events', 'none');
  for (const t of tramos) {
    const x0 = x(t.a0 - 0.5) + 0.5, w = Math.max(1, x(t.a1 + 0.5) - x(t.a0 - 0.5) - 1);
    g.append('rect').attr('x', x0).attr('y', y0).attr('width', w).attr('height', h).attr('fill', col.get(t.id) || OTROS);
  }
  if (conAviso) {
    for (const t of tramosDe(anios, (o) => o.lider && o.aviso)) {
      g.append('rect').attr('x', x(t.a0 - 0.5)).attr('width', x(t.a1 + 0.5) - x(t.a0 - 0.5)).attr('y', y0).attr('height', h).attr('fill', '#fff').attr('opacity', 0.55);
    }
  }
  if (!rotular || h < 12) return;
  for (const t of tramos) {
    const x0 = x(t.a0 - 0.5), w = x(t.a1 + 0.5) - x0;
    if (w < 26) continue;
    const c = col.get(t.id) || OTROS;
    const tx = g.append('text').attr('x', x0 + w / 2).attr('y', y0 + h / 2 + 4).attr('text-anchor', 'middle').attr('font-size', Math.min(11.5, h - 3))
      .attr('font-weight', 500).attr('fill', textoSobre(c)).text(nombreT(t.id));
    if (tx.node().getComputedTextLength() + 8 > w) tx.remove();
  }
}
function htmlAnio(C, a) {
  const { A, p } = C;
  const o = A.de(a);
  if (!o || !o.n) return `<b>${a}</b><br><span class="gris">sin cifra en la base</span>`;
  const v = o.mundo != null ? o.mundo : o.suma;
  let t = `<b>${a}</b><br>${clave(C.tinta)}<span class="n">${cantidad(v, p.unidad)}</span> <span class="gris">${o.deMundo ? 'total mundial de la base' : 'suma de territorios'}</span>`;
  t += `<br><span class="gris">${o.n} territorio${o.n > 1 ? 's' : ''} con cifra · ${pct0(o.est)} estimado por la base</span>`;
  if (o.lider) {
    t += `<br>${clave(C.L.col.get(o.lider) || OTROS, 'c')}1.º ${esc(nombreT(o.lider))} <span class="n">${pct(o.top1)}</span>`;
    t += `<br><span class="gris">tres primeros</span> <span class="n">${pct(o.top3)}</span> <span class="gris">(${o.filas.slice(0, 3).map((f) => esc(nombreT(f.id))).join(', ')})</span>`;
    t += `<br><span class="gris">HHI</span> <span class="n">${miles(o.hhi)}</span> <span class="gris">· como ${num(10000 / o.hhi, 10000 / o.hhi < 10 ? 1 : 0)} productores iguales</span>`;
  }
  return t + notasAviso(o) + '<br><span class="gris">pulsa para ver ese año en el mapa</span>';
}
// Un año: mapa de círculos, tabla de los diez primeros y barra de años.
async function panelAnio(el, C, turno) {
  const { A } = C;
  const W = el.clientWidth;
  const lado = W >= 900;
  el.innerHTML = `<div class="cr2-llena"><div class="cr2-anio ${lado ? 'lado' : ''}"><div class="cr2-fig" id="cr2-mapa"></div><div class="cr2-tabla" id="cr2-tabla"></div></div>
    <div class="cr2-barra-anios"><button id="cr2-play" title="Reproducir">▶</button><span class="a" id="cr2-a">${E.anio}</span>
    <input type="range" id="cr2-r" min="${A.a0}" max="${A.a1}" step="1" value="${E.anio}" aria-label="Año">
    <span class="r">${A.a0}-${A.a1}</span></div></div>`;
  const geo = await geoMundo();
  if (!vigente(turno)) return;
  const fig = el.querySelector('#cr2-mapa');
  // Qué territorios se pueden dibujar (los históricos y los que no tienen geometría van en la lista): antes de medir el mapa,
  // para que la tabla tenga ya su alto.
  C.conGeo = new Set(Object.keys(C.d.flujos.produccion || {}).filter((tid) => !esHistorica(tid) && (geo.porIso.has(tid) || PUNTOS_EXTRA[tid])));
  tablaAnio(C, E.anio);
  mapaAnio(fig, C, geo);
  const r = el.querySelector('#cr2-r');
  r.addEventListener('input', () => fijarAnio(C, +r.value));
  el.querySelector('#cr2-play').addEventListener('click', () => alternarPlay(C));
  fijarAnio(C, E.anio);
}
function fijarAnio(C, a) {
  const A = C.A;
  a = clamp(Math.round(a), A.a0, A.a1);
  E.anio = a;
  guardar('y', a);
  const r = document.getElementById('cr2-r');
  if (r && +r.value !== a) r.value = a;
  const t = document.getElementById('cr2-a');
  if (t) t.textContent = a;
  E.mapaUpd?.(a);
  tablaAnio(C, a);
}
function pararPlay() {
  if (E.play) { clearInterval(E.play); E.play = null; }
  const b = document.getElementById('cr2-play');
  if (b) b.textContent = '▶';
}
function alternarPlay(C) {
  if (E.play) return pararPlay();
  if (E.anio >= C.A.a1) fijarAnio(C, C.A.a0);
  document.getElementById('cr2-play').textContent = '❚❚';
  E.play = setInterval(() => { if (E.anio >= C.A.a1) pararPlay(); else fijarAnio(C, E.anio + 1); }, 180);
}
function mapaAnio(el, C, geo) {
  el.innerHTML = '';
  const W = Math.max(240, el.clientWidth), H = Math.max(160, el.clientHeight);
  const svg = lienzo(el, W, H);
  const proj = d3.geoEqualEarth().fitExtent([[4, 4], [W - 4, H - 4]], { type: 'Sphere' });
  const path = d3.geoPath(proj);
  svg.append('path').datum({ type: 'Sphere' }).attr('d', path).attr('fill', '#fbfaf7').attr('stroke', '#e1dcd1');
  svg.append('g').selectAll('path').data(geo.fc.features).join('path').attr('d', path).attr('fill', '#e6e1d6');
  svg.append('path').datum(geo.borde).attr('d', path).attr('fill', 'none').attr('stroke', '#fbfaf7').attr('stroke-width', 0.6);
  const pos = new Map();
  for (const tid of Object.keys(C.d.flujos.produccion || {})) {
    if (esHistorica(tid)) continue;
    const f = geo.porIso.get(tid);
    const ll = f ? centroidePrincipal(f) : PUNTOS_EXTRA[tid];
    const xy = ll && proj(ll);
    if (xy) pos.set(tid, xy);
  }
  C.pos = pos;
  const gC = svg.append('g'), gR = svg.append('g').attr('pointer-events', 'none'), gL = svg.append('g').attr('pointer-events', 'none');
  const rMax = clamp(Math.min(W, H * 2) / 22, 10, 40);
  const maxPeriodo = d3.max(C.A.anios, (o) => o.filas[0]?.v) || 1;
  E.mapaUpd = (a) => {
    const o = C.A.de(a);
    const filas = (o?.filas || []).filter((f) => pos.has(f.id));
    const maxV = E.escala === 'periodo' ? maxPeriodo : d3.max(filas, (f) => f.v) || 1;
    const r = d3.scaleSqrt([0, maxV], [0, rMax]);
    gC.selectAll('circle').data(filas, (f) => f.id).join('circle')
      .attr('cx', (f) => pos.get(f.id)[0]).attr('cy', (f) => pos.get(f.id)[1]).attr('r', (f) => Math.max(1.8, r(f.v)))
      .attr('fill', C.tinta).attr('fill-opacity', (f) => (f.e === 'e' && E.estimado ? 0.35 : 0.75)).attr('stroke', '#fff').attr('stroke-width', 1)
      .on('pointermove', (ev, f) => tip(htmlTerr(C, f, o), ev))
      .on('pointerleave', () => tip(null))
      .sort((p, q) => q.v - p.v);
    gR.selectAll('*').remove();
    const cajas = [];
    const choca = (b, c) => !(b.x1 < c.x0 || b.x0 > c.x1 || b.y1 < c.y0 || b.y0 > c.y1);
    for (const f of filas.slice(0, 3)) {
      const [cx, cy] = pos.get(f.id), rr = Math.max(1.8, r(f.v));
      const t = rotulo(gR, 0, 0, `${nombreT(f.id)} ${pct0(f.v / o.den)}`, 'start', true, 11).attr('stroke', '#fbfaf7');
      const w = t.node().getComputedTextLength();
      const sitios = [{ x: cx + rr + 5, y: cy + 4, anc: 'start' }, { x: cx - rr - 5, y: cy + 4, anc: 'end' },
        { x: cx, y: cy - rr - 6, anc: 'middle' }, { x: cx, y: cy + rr + 14, anc: 'middle' }].map((s) => {
        const x0 = s.anc === 'start' ? s.x : s.anc === 'end' ? s.x - w : s.x - w / 2;
        const b = { x0, x1: x0 + w, y0: s.y - 10, y1: s.y + 3 };
        return { ...s, b, vale: !(b.x0 < 2 || b.x1 > W - 2 || b.y0 < 2 || b.y1 > H - 2) && !cajas.some((c) => choca(b, c)) };
      }).filter((s) => s.vale);
      if (!sitios.length) { t.remove(); continue; }
      t.attr('x', sitios[0].x).attr('y', sitios[0].y).attr('text-anchor', sitios[0].anc);
      cajas.push(sitios[0].b);
    }
    gL.selectAll('*').remove();
    const red = (v) => { const e = 10 ** Math.floor(Math.log10(v)); const q = v / e; return (q >= 5 ? 5 : q >= 2 ? 2 : 1) * e; };
    const vMax = maxV > 0 ? red(maxV) : 0;
    [vMax, vMax > 0 ? red(vMax / 5) : 0].filter((v) => v > 0).forEach((v, i) => {
      const rr = r(v), bx = rMax + 8, by = H - 8;
      gL.append('circle').attr('cx', bx).attr('cy', by - rr).attr('r', rr).attr('fill', 'none').attr('stroke', '#8d867a');
      gL.append('line').attr('x1', bx).attr('x2', bx + rMax + 8).attr('y1', by - 2 * rr).attr('y2', by - 2 * rr).attr('stroke', '#b9b2a5');
      gL.append('text').attr('x', bx + rMax + 11).attr('y', by - 2 * rr + 4 + (i ? 4 : 0)).attr('font-size', 10.5).attr('fill', GRIS).text(cantidad(v, C.p.unidad));
    });
  };
}
function htmlTerr(C, f, o) {
  const st = ESTADO[f.e] || ESTADO['.'];
  return `<b>${esc(nombreT(f.id, false))}</b> · ${o.a}<br><span class="n">${cantidad(f.v, C.p.unidad)}</span>`
    + (o.n >= 3 ? ` <span class="gris">·</span> <span class="n">${pct(f.v / o.den)}</span> <span class="gris">del total</span>` : '')
    + `<br><span class="gris">${esc(st.t)}</span>`;
}
function tablaAnio(C, a) {
  const el = document.getElementById('cr2-tabla');
  if (!el) return;
  const o = C.A.de(a);
  if (!o?.n) { el.innerHTML = `<p class="aviso"><b>${a}</b>: la base no trae cifras de producción este año.</p>`; return; }
  const alerta = textosAviso(o);
  if (o.deMundo && Math.abs(o.dif) > 0.005) alerta.push(`la suma de los territorios difiere del total de la base en ${pct(o.dif)}`);
  const lado = el.parentElement.classList.contains('lado');
  const k = lado ? 12 : 10;
  const filas = o.filas.slice(0, k);
  const conCuota = o.n >= 3;
  const maxC = filas[0].v / o.den;
  const resto = o.filas.slice(k);
  const sinGeo = o.filas.filter((f) => !C.conGeo?.has(f.id));
  el.innerHTML = `<p class="aviso"><b>${a}</b> · ${o.n} territorio${o.n > 1 ? 's' : ''} con cifra · ${pct0(o.est)} del total estimado por la base${conCuota ? ` · cuotas sobre ${o.deMundo ? 'el total mundial de la base' : 'la suma de los territorios'}` : ''}${alerta.length ? `<br><span class="ojo">Ojo: ${alerta.join('; ')}.</span>` : ''}</p>
    <div class="${lado ? '' : 'cr2-dos'}"><table><thead><tr><th>#</th><th>Territorio</th><th class="n">Cantidad</th>${conCuota ? '<th>Cuota</th>' : ''}<th title="estado de la cifra en la base">${lado ? 'Estado' : 'Est.'}</th></tr></thead><tbody>
    ${filas.map((f, i) => {
      const c = f.v / o.den, sw = C.L.col.get(f.id), st = ESTADO[f.e] || ESTADO['.'];
      return `<tr><td class="n">${i + 1}</td><td class="terr" title="${esc(nombreT(f.id, false))}">${sw ? `<i class="sw" style="background:${sw}"></i>` : ''}${esc(nombreT(f.id))}${esHistorica(f.id) ? '<span class="hist">hist.</span>' : ''}</td>
        <td class="n">${cantidad(f.v, C.p.unidad)}</td>${conCuota ? `<td class="n" style="text-align:left"><span class="barra" style="width:${Math.max(1, (40 * c) / maxC)}px;background:${C.tinta}"></span>${pct0(c)}</td>` : ''}
        <td title="${esc(st.t)}"><span class="punto" style="background:${st.c}"></span>${lado ? esc(st.t.split(' ')[0]) : ''}</td></tr>`;
    }).join('')}</tbody></table></div>
    <p class="aviso">${resto.length ? `Y ${resto.length} territorio${resto.length > 1 ? 's' : ''} más${conCuota ? `: ${pct(d3.sum(resto, (f) => f.v) / o.den)} del total` : ''}. ` : ''}${sinGeo.length ? `Sin dibujo en el mapa (históricos o sin geometría): ${sinGeo.map((f) => `${esc(nombreT(f.id))}${conCuota ? ` ${pct0(f.v / o.den)}` : ''}`).join(', ')}.` : ''}</p>`;
}

// ════════════════════ 4. GRÁFICAS DE LA LITERATURA ════════════════════
const SEIS_AIE = ['copper', 'lithium', 'nickel', 'cobalt', 'graphite', 'rare_earths'];
const GRAFICAS = [
  { id: 'top3', t: 'Cuota de los tres primeros', q: 'AIE (2025), seis minerales energéticos clave', refs: ['iea2025'] },
  { id: 'calor', t: 'El primero frente al 65 %', q: 'Reglamento (UE) 2024/1252, art. 5.1.b', refs: ['ue2024'] },
  { id: 'hhi', t: 'Índice de Herfindahl-Hirschman', q: 'lista de EE. UU. de 2018; riesgo de suministro de la UE', refs: ['us2018', 'ue2024'] },
  { id: 'apil', t: 'Producción por país, apilada', q: 'Haxel, Hedrick y Orris (2002), fig. 1', refs: ['haxel2002'] },
  { id: 'pais', t: 'Un productor en un siglo', q: 'Gulley (2022), el cobalto del Congo', refs: ['gulley2022'] },
  { id: 'relevos', t: 'Relevos en todas las materias', q: 'Haxel et al. (2002); Bradley et al. (2017)', refs: ['haxel2002', 'bradley2017'] },
];
const CONJUNTOS = [['est', 'Estratégicas de la UE'], ['ue', 'Críticas de la UE (34)'], ['todas', 'Todas las de las listas con serie']];
function matsConjunto(c) {
  const orden = [...ANEXO_I.map((x) => x[2]), ...ANEXO_II.map((x) => x[2])].filter(Boolean);
  let ids = c === 'est' ? ANEXO_I.map((x) => x[2]) : c === 'ue' ? orden : [...orden, ...MATERIALES.map((m) => m.id)];
  ids = [...new Set(ids)].filter((id) => MAT.has(id) && tieneSerie(MAT.get(id)));
  return ids;
}
function opcionesLit() {
  const G = GRAFICAS.find((g) => g.id === E.lit);
  let h = `<h4>Gráfica</h4><div class="cr2-lista-op" id="cr2-g">${GRAFICAS.map((g, i) =>
    `<button data-v="${g.id}" class="${g.id === E.lit ? 'activo' : ''}"><i>${String.fromCharCode(97 + i)}</i><b>${esc(g.t)}</b><small>${esc(g.q)}</small></button>`).join('')}</div>`;
  const desde = `<h4>Desde</h4>${seg('cr2-desde', [['1850', '1850'], ['1900', '1900'], ['1950', '1950'], ['1990', '1990']], String(E.desde))}`;
  const matSel = (id, actual, lista) => `<select id="${id}">${(lista || MATERIALES.filter(tieneSerie).map((m) => m.id))
    .map((mid) => MAT.get(mid)).sort((p, q) => p.nombre.localeCompare(q.nombre, 'es'))
    .map((m) => `<option value="${m.id}"${m.id === actual ? ' selected' : ''}>${esc(m.nombre)}</option>`).join('')}</select>`;
  if (G.id === 'top3') h += desde;
  if (G.id === 'calor' || G.id === 'relevos') {
    h += `<h4>Materias</h4>${seg('cr2-hs', CONJUNTOS.map(([v, t]) => [v, t.split(' ')[0] === 'Todas' ? 'Todas' : v === 'est' ? 'Estratégicas' : 'Críticas UE']), E.hs)}`;
    if (G.id === 'calor') h += `<h4>Medida</h4>${seg('cr2-hm', [['top1', 'Primero'], ['top3', 'Tres primeros'], ['hhi', 'HHI']], E.hm)}`;
    h += `<h4>Orden</h4>${seg('cr2-ho', [['ley', 'Como la ley'], ['inicio', 'Por inicio'], ['conc', 'Más concentradas']], E.ho)}`;
    h += desde;
  }
  if (G.id === 'hhi') {
    h += `<h4>Materias (hasta ${CAT.length})</h4><div class="cr2-marcas" id="cr2-hhi">${MATERIALES.filter(tieneSerie).sort((p, q) => p.nombre.localeCompare(q.nombre, 'es')).map((m) => {
      const c = E.hhiCol.get(m.id);
      return `<label><input type="checkbox" value="${m.id}"${E.hhi.includes(m.id) ? ' checked' : ''}><i style="background:${E.hhi.includes(m.id) && c ? c : 'transparent'}"></i>${esc(m.nombre)}</label>`;
    }).join('')}</div>` + desde;
  }
  if (G.id === 'apil') h += `<h4>Materia</h4>${matSel('cr2-apm', E.apMat)}<h4>Escala</h4>${seg('cr2-apmodo', [['abs', 'Toneladas'], ['cuota', '% del total']], E.apModo)}` + desde;
  if (G.id === 'pais') h += `<h4>Materia</h4>${matSel('cr2-pam', E.paMat)}<h4>Productor</h4><select id="cr2-pais"></select>` + desde;
  h += `<h4>Señalar</h4><div class="cr2-checks"><label><input type="checkbox" id="cr2-av2"${E.avisos ? ' checked' : ''}> años con aviso (total parcial o pocos territorios)</label>
    ${G.id === 'pais' ? `<label><input type="checkbox" id="cr2-es2"${E.estimado ? ' checked' : ''}> lo estimado por la base</label>` : ''}</div>`;
  h += `<h4>De dónde viene</h4><div class="cr2-op-nota" id="cr2-gnota"></div>${listaRefs(G.refs)}`;
  return h;
}
function enlazarLit() {
  const o = E.ctx.opciones;
  o.querySelector('#cr2-g').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-v]');
    if (!b) return;
    E.lit = b.dataset.v; guardar('g', E.lit); opciones(); dibujar();
  });
  alSeg('cr2-desde', (v) => { E.desde = +v; o.querySelectorAll('#cr2-desde [data-v]').forEach((b) => b.classList.toggle('activo', b.dataset.v === v)); dibujar(); });
  alSeg('cr2-hs', (v) => { E.hs = v; opciones(); dibujar(); });
  alSeg('cr2-hm', (v) => { E.hm = v; opciones(); dibujar(); });
  alSeg('cr2-ho', (v) => { E.ho = v; opciones(); dibujar(); });
  alSeg('cr2-apmodo', (v) => { E.apModo = v; opciones(); dibujar(); });
  o.querySelector('#cr2-apm')?.addEventListener('change', (ev) => { E.apMat = ev.target.value; dibujar(); });
  o.querySelector('#cr2-pam')?.addEventListener('change', (ev) => { E.paMat = ev.target.value; E.pais = null; dibujar(); });
  o.querySelector('#cr2-pais')?.addEventListener('change', (ev) => { E.pais = ev.target.value; dibujar(); });
  o.querySelector('#cr2-av2')?.addEventListener('change', (ev) => { E.avisos = ev.target.checked; dibujar(); });
  o.querySelector('#cr2-es2')?.addEventListener('change', (ev) => { E.estimado = ev.target.checked; dibujar(); });
  o.querySelector('#cr2-hhi')?.addEventListener('change', (ev) => {
    const id = ev.target.value;
    if (ev.target.checked) {
      if (E.hhi.length >= CAT.length) { ev.target.checked = false; return; }
      E.hhi.push(id);
    } else E.hhi = E.hhi.filter((x) => x !== id);
    opciones(); dibujar();
  });
}
function notaLit(html) { const n = document.getElementById('cr2-gnota'); if (n) n.innerHTML = html; }
async function vistaLit(el, turno) {
  const G = GRAFICAS.find((g) => g.id === E.lit);
  el.innerHTML = '<p class="nota" style="padding:18px">Cargando las series…</p>';
  if (G.id === 'top3') return litTop3(el, turno, G);
  if (G.id === 'calor') return litCalor(el, turno, G);
  if (G.id === 'hhi') return litHHI(el, turno, G);
  if (G.id === 'apil') return litApilada(el, turno, G);
  if (G.id === 'pais') return litPais(el, turno, G);
  return litRelevos(el, turno, G);
}
function pieLit(G, extra) {
  E.ctx.pie.innerHTML = `${extra} De dónde viene la gráfica: ${G.refs.map((k) => esc(REF[k][0])).join('; ')} (referencias en las opciones).`;
}
// a) Cuota de los tres primeros, seis minerales de la AIE, en pequeños múltiplos, con su media.
async function litTop3(el, turno, G) {
  const series = await Promise.all(SEIS_AIE.map(cargarMat));
  if (!vigente(turno)) return;
  cabecera('Materiales críticos · gráficas de la literatura', 'La cuota de los tres primeros, siglo y medio atrás',
    'La AIE mide la concentración con la cuota media de los tres primeros países en sus seis minerales energéticos clave. Aquí, con la extracción de la base.');
  notaLit(`La AIE (2025) cuenta la cuota media de los tres primeros países mineros de sus minerales energéticos clave: «rose from 73% in 2020
    to 77% in 2024» ${cita('iea2025', 'p. 7')}; en el refino, de en torno al 82 % al 86 % ${cita('iea2025', 'p. 6')}. Sus seis minerales son
    el cobre, el litio, el níquel, el cobalto, el grafito y las tierras raras ${cita('iea2025', 'p. 14')}. Las marcas «AIE» de la media son
    esas dos cifras de minería; la AIE usa otras fuentes y otra definición de cada mineral, así que se comparan solo como referencia.`);
  const W = el.clientWidth, H = el.clientHeight;
  el.innerHTML = '<div class="cr2-llena"><div class="cr2-fig" id="cr2-fig"></div></div>';
  const fig = el.querySelector('#cr2-fig');
  const svg = lienzo(fig, W, fig.clientHeight);
  const Hf = fig.clientHeight;
  const cols = W >= 560 ? 4 : 2, filasG = Math.ceil(7 / cols);
  const pw = (W - 16) / cols, ph = (Hf - 8) / filasG;
  const a1 = d3.max(series, (s) => s.A?.a1) || 2024;
  const desde = Math.min(E.desde, 2000);
  const media = [];
  for (let a = desde; a <= a1; a++) {
    const v = series.map((s) => { const o = s.A?.de(a); return o && o.top3 != null && !o.aviso ? o.top3 : null; });
    media.push({ a, v: v.every((x) => x != null) ? d3.mean(v) : null });
  }
  const paneles = [...series.map((s, i) => ({ s, nombre: MAT.get(SEIS_AIE[i]).nombre })), { media: true, nombre: 'Media de los seis' }];
  const primeraMedia = media.find((m) => m.v != null)?.a ?? desde;
  paneles.forEach((P, i) => {
    const ox = 8 + (i % cols) * pw, oy = 4 + Math.floor(i / cols) * ph;
    const mg = { l: 36, r: 10, t: 18, b: 20 };
    // La media solo existe desde que los seis tienen cuota: su panel lleva su propio eje de años (dicho en el título).
    const d0 = P.media ? Math.max(desde, Math.min(primeraMedia - 2, 2014)) : desde;
    const x = d3.scaleLinear([d0 - 0.5, a1 + 0.5], [ox + mg.l, ox + pw - mg.r]);
    const y = d3.scaleLinear([0, 1], [oy + ph - mg.b, oy + mg.t]);
    const g = svg.append('g');
    g.append('text').attr('x', ox + mg.l).attr('y', oy + 12).attr('font-size', 11.5).attr('font-weight', 600).attr('fill', TINTA)
      .text(P.nombre);
    rejillaY(g, y, [0, 0.5, 1], ox + mg.l, ox + pw - mg.r, (t) => `${t * 100}`);
    const tk = ticksAnios(x, Math.max(2, Math.floor((pw - 50) / 55)), null, 30);
    g.append('g').attr('class', 'eje').attr('transform', `translate(0,${oy + ph - mg.b + 3})`)
      .call(d3.axisBottom(x).tickValues(tk).tickFormat(d3.format('d')).tickSize(3).tickSizeOuter(0)).call((q) => q.select('.domain').remove());
    let datos, color;
    if (P.media) {
      datos = media.filter((m) => m.a >= d0); color = TINTA;
      for (const [a, v] of [[2020, 0.73], [2024, 0.77]]) {
        g.append('path').attr('d', d3.symbol(d3.symbolDiamond, 52)()).attr('transform', `translate(${x(a)},${y(v)})`).attr('fill', '#fff').attr('stroke', '#ee7a40').attr('stroke-width', 2);
      }
      rotulo(g, x(2020), y(0.58), 'AIE: 73 % y 77 %', 'middle', false, 10);
    } else {
      const A = P.s.A;
      if (!A) return;
      if (E.avisos) bandas(g, x, A.anios.filter((o) => o.a >= desde), (o) => o.aviso, oy + mg.t, oy + ph - mg.b, AVISO_BANDA);
      datos = d3.range(desde, a1 + 1).map((a) => { const o = A.de(a); return { a, v: o?.top3 ?? null }; });
      color = tinta(P.s.p);
    }
    lineaSerie(g, x, y, datos, color, 1.8);
    const u = [...datos].reverse().find((d) => d.v != null);
    if (u) {
      g.append('circle').attr('cx', x(u.a)).attr('cy', y(u.v)).attr('r', 3).attr('fill', color);
      rotulo(g, x(u.a) - 4, y(u.v) - 7, pct0(u.v), 'end', true, 10.5);
    }
    capaHover(g, x, oy + mg.t, oy + ph - mg.b, d0, a1, (a) => {
      if (P.media) {
        const d = media.find((m) => m.a === a);
        return `<b>Media de los seis · ${a}</b><br>${d?.v != null ? `<span class="n">${pct(d.v)}</span>` : '<span class="gris">no todos tienen cuota sin aviso este año</span>'}`;
      }
      const o = P.s.A.de(a);
      if (!o?.n) return `<b>${esc(P.nombre)} · ${a}</b><br><span class="gris">sin cifra</span>`;
      return `<b>${esc(P.nombre)} · ${a}</b><br>${o.top3 != null ? `<span class="n">${pct(o.top3)}</span> <span class="gris">tres primeros:</span> ${o.filas.slice(0, 3).map((f) => esc(nombreT(f.id))).join(', ')}` : '<span class="gris">sin cuota (menos de tres territorios con cifra)</span>'}${notasAviso(o)}`;
    });
  });
  // casilla libre: cómo se lee
  if (paneles.length < cols * filasG) {
    const ox = 8 + (paneles.length % cols) * pw + 14, oy = 4 + Math.floor(paneles.length / cols) * ph + 18;
    const lineas = ['Cuota de los tres primeros', '(% del total mundial', 'de la base).', '', 'Gris: años con aviso', '(total parcial o pocos', 'territorios con cifra).', '', 'Rombos: media de la AIE', 'en minería, 2020 y 2024.'];
    lineas.forEach((t, k) => svg.append('text').attr('x', ox).attr('y', oy + k * 14).attr('font-size', 11).style('font-family', 'var(--sans)').attr('fill', GRIS).text(t));
  }
  pieLit(G, `Cuota de los tres primeros territorios en la extracción de la base (series de la vista Historia); la media solo en años en que los seis tienen cuota sin aviso. Bandas grises: años con aviso.`);
}
// b) Mapa de calor materia × año de la concentración, con el 65 % del art. 5.1.b.
const MEDIDAS = {
  top1: { t: 'cuota del primer productor', cortes: [0.25, 0.5, 0.65], et: ['< 25 %', '25-50 %', '50-65 %', '≥ 65 %'], v: (o) => o.top1, f: (v) => pct0(v) },
  top3: { t: 'cuota de los tres primeros', cortes: [0.5, 0.75, 0.9], et: ['< 50 %', '50-75 %', '75-90 %', '≥ 90 %'], v: (o) => o.top3, f: (v) => pct0(v) },
  hhi: { t: 'índice HHI', cortes: [2000, 3334, 5000], et: ['más de 5 iguales', '3 a 5', '2 a 3', 'menos de 2'], v: (o) => o.hhi, f: (v) => miles(v) },
};
function ordenar(ids, datos, med) {
  if (E.ho === 'inicio') return [...ids].sort((p, q) => (datos.get(p).A?.anios.find((o) => o.top1 != null)?.a ?? 9999) - (datos.get(q).A?.anios.find((o) => o.top1 != null)?.a ?? 9999));
  if (E.ho === 'conc') {
    const n = (id) => (datos.get(id).A?.anios || []).filter((o) => o.a >= E.desde && !o.aviso && med.v(o) != null && med.v(o) >= med.cortes[2]).length;
    return [...ids].sort((p, q) => n(q) - n(p));
  }
  return ids;
}
async function litCalor(el, turno, G) {
  const ids = matsConjunto(E.hs);
  const datos = new Map((await Promise.all(ids.map(cargarMat))).map((s, i) => [ids[i], s]));
  if (!vigente(turno)) return;
  const med = MEDIDAS[E.hm];
  cabecera('Materiales críticos · gráficas de la literatura', `La ${med.t}, materia por materia y año por año`,
    E.hm === 'top1' ? 'El tono más oscuro marca los años en que un solo territorio dio el 65 % o más de la extracción mundial.' : 'Cuatro tramos de un mismo tono; la ayuda emergente da la cifra.');
  notaLit(`La Ley de Materias Primas Críticas fija como referencia para 2030 que ningún tercer país dé «more than 65 % of the Union’s annual
    consumption» de cada materia estratégica, en cualquier etapa de transformación ${cita('ue2024', 'art. 5.1.b')}. Ese 65 % mide el peso de un
    proveedor en el consumo de la UE, no en la producción mundial: aquí se usa solo como referencia sobre la cuota mundial del primer
    productor. En el HHI, los tramos son 10 000 / n: el índice de n productores del mismo tamaño.`);
  const ord = ordenar(ids, datos, med);
  const W = el.clientWidth;
  el.innerHTML = `<div class="cr2-llena"><div class="cr2-leyenda">${med.et.map((t, i) => `<span class="k"><i style="background:${ORD[i]}"></i>${t}</span>`).join('')}
    <span class="k"><i style="background:${ORD[3]};opacity:.3"></i>año con aviso (tono pálido)</span><span class="k"><i style="background:${FONDO_FILA};border:1px solid #ddd"></i>sin cuota</span></div>
    <div class="cr2-fig desliza" id="cr2-fig"></div></div>`;
  const fig = el.querySelector('#cr2-fig');
  const Hf = fig.clientHeight;
  const a1 = d3.max(ord, (id) => datos.get(id).A?.a1) || 2024;
  const lblW = Math.min(140, Math.max(96, W * 0.16)), mgR = 12, top = 4, ejeH = 22;
  const rh = clamp(Math.floor((Hf - top - ejeH) / ord.length), 6, 24);
  const svg = lienzo(fig, W, Math.max(Hf, top + rh * ord.length + ejeH));
  const x = d3.scaleLinear([E.desde - 0.5, a1 + 0.5], [lblW, W - mgR]);
  const cw = Math.max(1, x(E.desde + 1) - x(E.desde));
  const color = (v) => ORD[med.cortes.filter((c) => v >= c).length];
  const fs = rh >= 13 ? 11.5 : rh >= 10 ? 10 : 8.5;
  ord.forEach((id, r) => {
    const { A } = datos.get(id);
    const y0 = top + r * rh;
    svg.append('rect').attr('x', lblW).attr('y', y0 + 0.5).attr('width', W - mgR - lblW).attr('height', rh - 1).attr('fill', FONDO_FILA);
    svg.append('text').attr('x', lblW - 6).attr('y', y0 + rh / 2 + fs * 0.35).attr('text-anchor', 'end').attr('font-size', fs)
      .style('font-family', 'var(--sans)').attr('fill', TINTA).style('cursor', 'pointer').text(MAT.get(id).nombre)
      .on('click', () => irAHistoria(id));
    if (!A) return;
    for (const o of A.anios) {
      if (o.a < E.desde) continue;
      const v = med.v(o);
      if (v == null) continue;
      svg.append('rect').attr('x', x(o.a - 0.5)).attr('y', y0 + (rh > 8 ? 1 : 0.5)).attr('width', cw + 0.3).attr('height', rh - (rh > 8 ? 2 : 1))
        .attr('fill', color(v)).attr('opacity', o.aviso && E.avisos ? 0.3 : 1);
    }
  });
  ejeX(svg, x, top + ord.length * rh + 3);
  // lectura por celda
  svg.append('rect').attr('x', lblW).attr('y', top).attr('width', W - mgR - lblW).attr('height', ord.length * rh).attr('fill', 'transparent')
    .on('pointermove', (ev) => {
      const [mx, my] = d3.pointer(ev);
      const r = Math.floor((my - top) / rh), a = Math.round(x.invert(mx));
      const id = ord[r];
      if (!id) return tip(null);
      const o = datos.get(id).A?.de(a);
      const m = MAT.get(id);
      if (!o?.n) return tip(`<b>${esc(m.nombre)} · ${a}</b><br><span class="gris">sin cifra en la base</span>`, ev);
      tip(`<b>${esc(m.nombre)} · ${a}</b><br>${med.v(o) != null ? `<span class="n">${med.f(med.v(o))}</span> <span class="gris">${med.t}</span><br>1.º ${esc(nombreT(o.lider))} <span class="n">${pct(o.top1)}</span>` : '<span class="gris">sin cuota (menos de tres territorios)</span>'}${notasAviso(o)}`, ev);
    })
    .on('pointerleave', () => tip(null))
    .on('click', (ev) => { const r = Math.floor((d3.pointer(ev)[1] - top) / rh); if (ord[r]) irAHistoria(ord[r]); });
  pieLit(G, `Cada celda, un año de la serie usada para la materia (vista Historia). Cuota sobre el total mundial de la base, solo con tres territorios o más. Pulsa una fila para ver su historia.`);
}
// c) HHI de varias materias, con las líneas de n productores iguales.
async function litHHI(el, turno, G) {
  // color por materia mientras esté elegida (no cambia al quitar otra)
  for (const id of [...E.hhiCol.keys()]) if (!E.hhi.includes(id)) E.hhiCol.delete(id);
  for (const id of E.hhi) if (!E.hhiCol.has(id)) E.hhiCol.set(id, CAT.find((c) => ![...E.hhiCol.values()].includes(c)));
  const series = await Promise.all(E.hhi.map(cargarMat));
  if (!vigente(turno)) return;
  opcionesMarcasColor();
  cabecera('Materiales críticos · gráficas de la literatura', 'La concentración medida con el índice de Herfindahl-Hirschman',
    'Suma de los cuadrados de las cuotas (en %): 10 000 si produce un solo territorio; 10 000 / n si producen n del mismo tamaño.');
  notaLit(`El índice de Herfindahl-Hirschman fue uno de los dos criterios principales de la lista de EE. UU. de 2018, junto a la dependencia
    neta de importaciones ${cita('us2018', 'p. 23295')}. En la UE entra dentro del riesgo de suministro, ponderado por la gobernanza del país
    proveedor y por sus restricciones a la exportación ${cita('ue2024', 'anexo II, sección 2')}; los umbrales de la ley son los del riesgo de
    suministro y la importancia económica ${cita('ue2024', 'art. 4.2')}. Las líneas de puntos no son umbrales de ninguna fuente: marcan el índice de 2, 3, 5 y 10 productores iguales.`);
  const W = el.clientWidth;
  el.innerHTML = `<div class="cr2-llena"><div class="cr2-leyenda">${E.hhi.map((id) => `<span class="k"><i class="l" style="background:${E.hhiCol.get(id)}"></i>${esc(MAT.get(id).nombre)}</span>`).join('')}
    <span class="k"><i class="l" style="background:${GRIS};opacity:.5"></i>trazo fino: años con aviso</span></div><div class="cr2-fig" id="cr2-fig"></div></div>`;
  const fig = el.querySelector('#cr2-fig');
  const H = fig.clientHeight;
  const svg = lienzo(fig, W, H);
  const mg = { l: 52, r: W < 520 ? 14 : 120, t: 12, b: 24 };
  const a1 = d3.max(series, (s) => s.A?.a1) || 2024;
  const x = d3.scaleLinear([E.desde - 0.5, a1 + 0.5], [mg.l, W - mg.r]);
  const y = d3.scaleLinear([0, 10000], [H - mg.b, mg.t]);
  rejillaY(svg, y, [0, 2500, 5000, 7500, 10000], mg.l, W - mg.r, miles);
  for (const n of [2, 3, 5, 10]) {
    svg.append('line').attr('x1', mg.l).attr('x2', W - mg.r).attr('y1', y(10000 / n)).attr('y2', y(10000 / n)).attr('stroke', '#a9a296').attr('stroke-dasharray', '2 3');
  }
  ejeX(svg, x, H - mg.b + 4);
  const fin = [];
  series.forEach((s, i) => {
    if (!s.A) return;
    const id = E.hhi[i], c = E.hhiCol.get(id);
    const datos = d3.range(E.desde, a1 + 1).map((a) => { const o = s.A.de(a); return { a, v: o?.hhi ?? null, av: !!o?.aviso }; });
    svg.append('path').datum(datos).attr('d', d3.line().defined((d) => d.v != null).x((d) => x(d.a)).y((d) => y(d.v)))
      .attr('fill', 'none').attr('stroke', c).attr('stroke-width', 1).attr('opacity', 0.55);
    lineaSerie(svg, x, y, datos, c, 2, (d) => d.v != null && !(d.av && E.avisos));
    const u = [...datos].reverse().find((d) => d.v != null && !d.av);
    if (u) fin.push({ y: y(u.v), t: MAT.get(id).nombre, c, cx: x(u.a), cy: y(u.v) });
  });
  if (W >= 520) {
    separar(fin, 13, mg.t + 4, H - mg.b);
    for (const f of fin) {
      svg.append('circle').attr('cx', f.cx).attr('cy', f.cy).attr('r', 3.5).attr('fill', f.c).attr('stroke', '#fff').attr('stroke-width', 1.5);
      rotulo(svg, W - mg.r + 8, f.y + 4, f.t, 'start', true, 11);
    }
    const ocupados = fin.map((f) => f.y);
    for (const n of [2, 3, 5, 10]) {
      const yy = y(10000 / n);
      if (ocupados.every((q) => Math.abs(q - yy) > 12)) rotulo(svg, W - mg.r + 8, yy + 4, `${n} iguales`, 'start', false, 10);
    }
  }
  capaHover(svg, x, mg.t, H - mg.b, E.desde, a1, (a) => `<b>${a}</b>${series.map((s, i) => {
    const o = s.A?.de(a);
    return `<br>${clave(E.hhiCol.get(E.hhi[i]))}${esc(MAT.get(E.hhi[i]).nombre)} <span class="n">${o?.hhi != null ? miles(o.hhi) : '—'}</span>${o?.aviso ? ' <span class="gris">(aviso)</span>' : ''}`;
  }).join('')}`);
  pieLit(G, 'HHI con las cuotas de cada territorio sobre el total mundial de la base, solo en años con tres territorios o más; sin ponderar por gobernanza.');
}
function opcionesMarcasColor() {
  document.querySelectorAll('#cr2-hhi label').forEach((l) => {
    const id = l.querySelector('input').value;
    l.querySelector('i').style.background = E.hhi.includes(id) ? E.hhiCol.get(id) : 'transparent';
  });
}
// d) Producción por país apilada (como la fig. 1 de Haxel et al. para las tierras raras).
async function litApilada(el, turno, G) {
  const S = await cargarMat(E.apMat);
  if (!vigente(turno)) return;
  const m = MAT.get(E.apMat);
  const { A, p } = S;
  cabecera('Materiales críticos · gráficas de la literatura', `${esc(m.nombre)}: la producción mundial, territorio a territorio`,
    `${[p.nombre, p.detalle || p.base_fisica].filter(Boolean).map(esc).join(' · ')}. Los siete mayores del periodo y el resto.`);
  notaLit(`Es la gráfica con que Haxel, Hedrick y Orris (2002) cuentan las tierras raras: la producción mundial apilada por país, donde se ve
    la era de Mountain Pass (EE. UU., de 1965 a mediados de los ochenta) y el ascenso de China desde 1985 ${cita('haxel2002', 'fig. 1 y p. 3')}.
    La serie de óxidos de la base empieza en 1975; los concentrados en masa bruta llegan a 1902, pero sin China (otra serie en Historia).`);
  if (!A) { el.innerHTML = '<p class="nota" style="padding:18px">Sin datos.</p>'; return; }
  const desde = Math.max(E.desde, A.a0);
  const anios = A.anios.filter((o) => o.a >= desde);
  const tot = new Map();
  for (const o of anios) for (const f of o.filas) tot.set(f.id, (tot.get(f.id) || 0) + f.v);
  const primero = new Map();
  for (const o of anios) for (const f of o.filas) if (!primero.has(f.id)) primero.set(f.id, o.a);
  const top = [...tot.entries()].sort((p1, q) => q[1] - p1[1]).slice(0, 7).map(([id]) => id).sort((p1, q) => primero.get(p1) - primero.get(q));
  const cuota = E.apModo === 'cuota';
  const claves = [...top, 'resto'];
  const filas = anios.map((o) => {
    const r = { a: o.a, o };
    const den = cuota ? (o.n >= 3 ? o.den : null) : 1;
    for (const k of top) { const f = o.filas.find((q) => q.id === k); r[k] = den && f ? f.v / den : 0; }
    r.resto = den ? d3.sum(o.filas.filter((f) => !top.includes(f.id)), (f) => f.v) / den : 0;
    r.vacio = !o.n || (cuota && o.n < 3);
    return r;
  });
  const col = new Map(top.map((id, i) => [id, CAT[i]]));
  col.set('resto', OTROS);
  const W = el.clientWidth;
  el.innerHTML = `<div class="cr2-llena"><div class="cr2-leyenda">${claves.map((k) => `<span class="k"><i style="background:${col.get(k)}"></i>${k === 'resto' ? 'resto de territorios' : esc(nombreT(k))}</span>`).join('')}
    ${!cuota && A.sinMundo < A.nAnios ? '<span class="k"><i class="l" style="background:#14181d"></i>total mundial de la base</span>' : ''}</div><div class="cr2-fig" id="cr2-fig"></div></div>`;
  const fig = el.querySelector('#cr2-fig');
  const H = fig.clientHeight;
  const svg = lienzo(fig, W, H);
  const mg = { l: 52, r: 14, t: 14, b: 24 };
  const x = d3.scaleLinear([desde - 0.5, A.a1 + 0.5], [mg.l, W - mg.r]);
  const pila = d3.stack().keys(claves)(filas.map((r) => (r.vacio ? Object.fromEntries([['a', r.a], ...claves.map((k) => [k, 0])]) : r)));
  const maxV = cuota ? 1 : Math.max(d3.max(filas, (r) => d3.sum(claves, (k) => r[k])) || 1, d3.max(anios, (o) => o.mundo || 0) || 0);
  const y = d3.scaleLinear([0, maxV], [H - mg.b, mg.t]).nice(4);
  const u = escalaUnidad(y.domain()[1], p.unidad);
  rejillaY(svg, y, y.ticks(4), mg.l, W - mg.r, (t) => (cuota ? `${Math.round(t * 100)} %` : num(t / u.k, (y.ticks(4)[1] - y.ticks(4)[0]) / u.k >= 1 ? 0 : 1)));
  if (!cuota) tituloPanel(svg, mg.l, 10, `${u.u} · ${p.base_fisica || ''}`);
  const def = (d) => !filas[d.i].vacio;
  pila.forEach((capa) => {
    const k = capa.key;
    const pts = capa.map((d, i) => Object.assign(d, { i }));
    svg.append('path').datum(pts).attr('d', d3.area().defined(def).x((d) => x(filas[d.i].a)).y0((d) => y(d[0])).y1((d) => y(d[1])))
      .attr('fill', col.get(k)).attr('stroke', '#fff').attr('stroke-width', 0.6);
    // rótulo donde la capa es más gruesa a lo largo del ancho del texto (± 40 px)
    const vent = Math.max(1, Math.ceil(40 / Math.max(1, x(desde + 1) - x(desde))));
    const grosor = (i) => (pts[i] && def(pts[i]) ? y(pts[i][0]) - y(pts[i][1]) : 0);
    let mejor = null;
    pts.forEach((d, i) => {
      if (!def(d)) return;
      let h = Infinity;
      for (let j = i - vent; j <= i + vent; j++) h = Math.min(h, grosor(j));
      if (!mejor || h > mejor.h) mejor = { h, d };
    });
    if (mejor && mejor.h > 14 && k !== 'resto') {
      const xa = clamp(x(filas[mejor.d.i].a), mg.l + 40, W - mg.r - 40);
      const t = svg.append('text').attr('x', xa).attr('y', (y(mejor.d[0]) + y(mejor.d[1])) / 2 + 4).attr('text-anchor', 'middle').attr('font-size', 11)
        .attr('font-weight', 600).attr('fill', textoSobre(col.get(k))).attr('pointer-events', 'none').text(nombreT(k));
      if (t.node().getComputedTextLength() > 160) t.remove();
    }
  });
  if (!cuota) {
    const tw = anios.map((o) => ({ a: o.a, v: o.deMundo ? o.mundo : null }));
    svg.append('path').datum(tw).attr('d', d3.line().defined((d) => d.v != null).x((d) => x(d.a)).y((d) => y(d.v))).attr('fill', 'none').attr('stroke', TINTA).attr('stroke-width', 1.2).attr('stroke-dasharray', '4 3');
  }
  if (E.avisos) bandas(svg, x, anios, (o) => o.aviso, H - mg.b + 1, H - mg.b + 4, '#b9b2a5');
  ejeX(svg, x, H - mg.b + 4);
  capaHover(svg, x, mg.t, H - mg.b, desde, A.a1, (a) => {
    const o = A.de(a);
    if (!o?.n) return `<b>${a}</b><br><span class="gris">sin cifra</span>`;
    const r = filas.find((q) => q.a === a);
    return `<b>${a}</b>${[...claves].reverse().map((k) => `<br>${clave(col.get(k), 'c')}${k === 'resto' ? 'resto' : esc(nombreT(k))} <span class="n">${cuota ? (r.vacio ? '—' : pct0(r[k])) : cantidad(r[k], p.unidad)}</span>`).join('')}`
      + `<br><span class="gris">${o.n} territorios con cifra${cuota && o.n < 3 ? ': sin cuota' : ''}</span>${notasAviso(o)}`;
  });
  pieLit(G, `Producción por territorio de la base, ${cuota ? 'en % del total mundial de la base (solo con tres territorios o más)' : 'en toneladas; la línea de trazos es el total mundial que publica la base'}. Raya bajo el eje: años con aviso.`);
}
// e) Un productor a lo largo de un siglo: su producción y su cuota.
async function litPais(el, turno, G) {
  const S = await cargarMat(E.paMat);
  if (!vigente(turno)) return;
  const m = MAT.get(E.paMat);
  const { A, p, d } = S;
  const prod = d?.flujos?.produccion || {};
  const ranking0 = Object.entries(prod).map(([id, s]) => [id, d3.sum(s.v.filter((v) => v > 0))]).sort((a, b) => b[1] - a[1]);
  if (!E.pais || !prod[E.pais]) E.pais = ranking0[0]?.[0];
  const sel = document.getElementById('cr2-pais');
  if (sel) sel.innerHTML = ranking0.slice(0, 40).map(([id]) => `<option value="${id}"${id === E.pais ? ' selected' : ''}>${esc(nombreT(id, false))}</option>`).join('');
  const pid = E.pais;
  cabecera('Materiales críticos · gráficas de la literatura', `${esc(nombreT(pid, false))} en el ${esc(m.nombre.toLowerCase())}: producción y cuota`,
    `${[p.nombre, p.detalle || p.base_fisica].filter(Boolean).map(esc).join(' · ')}. Arriba, lo que extrae; abajo, qué parte del total mundial es.`);
  notaLit(`Gulley (2022) sigue cien años de producción de cobalto de la RD del Congo: creció un 20 % anual compuesto entre 1995 y 2020, y sus
    interrupciones vinieron de daños en el transporte, de la falta de inversión en las minas nacionalizadas y de la desintegración de la
    economía a principios de los noventa ${cita('gulley2022', 'resumen')}. La misma lectura sirve para cualquier productor y materia de la base.`);
  if (!A) { el.innerHTML = '<p class="nota" style="padding:18px">Sin datos.</p>'; return; }
  const s = prod[pid];
  const desde = Math.max(E.desde, A.a0);
  const W = el.clientWidth;
  el.innerHTML = `<div class="cr2-llena"><div class="cr2-leyenda"><span class="k"><i class="l" style="background:${tinta(p)}"></i>producción</span>
    <span class="k"><i style="background:${tinta(p)};opacity:.35"></i>años estimados por la base</span><span class="k"><i class="l" style="background:${TINTA}"></i>cuota del total mundial</span>
    <span class="k"><i style="background:${AVISO_BANDA}"></i>año con aviso</span></div><div class="cr2-fig" id="cr2-fig"></div></div>`;
  const fig = el.querySelector('#cr2-fig');
  const H = fig.clientHeight;
  const svg = lienzo(fig, W, H);
  const mg = { l: 52, r: 16 };
  const x = d3.scaleLinear([desde - 0.5, A.a1 + 0.5], [mg.l, W - mg.r]);
  const h1 = (H - 24 - 40) * 0.55, h2 = (H - 24 - 40) * 0.45;
  const y1a = 18, y1b = y1a + h1, y2a = y1b + 26, y2b = y2a + h2;
  const datos = d3.range(desde, A.a1 + 1).map((a) => ({ a, v: valor(s, a), e: (s.e || '')[a - s.a0] }));
  const yP = d3.scaleLinear([0, d3.max(datos, (q) => q.v) || 1], [y1b, y1a + 4]).nice(3);
  const u = escalaUnidad(yP.domain()[1], p.unidad);
  tituloPanel(svg, mg.l, y1a - 6, `Producción · ${u.u}`);
  rejillaY(svg, yP, yP.ticks(3), mg.l, W - mg.r, (t) => num(t / u.k, (yP.ticks(3)[1] - yP.ticks(3)[0]) / u.k >= 1 ? 0 : 1));
  const ancho = Math.max(1, x(desde + 1) - x(desde));
  for (const q of datos) {
    if (q.v == null || q.v <= 0) continue;
    svg.append('rect').attr('x', x(q.a - 0.5) + (ancho > 4 ? 0.5 : 0)).attr('width', Math.max(0.8, ancho - (ancho > 4 ? 1 : 0))).attr('y', yP(q.v)).attr('height', y1b - yP(q.v))
      .attr('fill', tinta(p)).attr('opacity', q.e === 'e' && E.estimado ? 0.35 : 0.85);
  }
  const yC = d3.scaleLinear([0, 1], [y2b, y2a + 2]);
  tituloPanel(svg, mg.l, y2a - 6, 'Cuota del total mundial (%)');
  if (E.avisos) bandas(svg, x, A.anios.filter((o) => o.a >= desde), (o) => o.aviso, y2a, y2b, AVISO_BANDA);
  rejillaY(svg, yC, [0, 0.25, 0.5, 0.75, 1], mg.l, W - mg.r, (t) => `${t * 100}`);
  const cu = datos.map((q) => { const o = A.de(q.a); return { a: q.a, v: o && o.n >= 3 && q.v != null ? q.v / o.den : null }; });
  lineaSerie(svg, x, yC, cu, TINTA, 2);
  ejeX(svg, x, y2b + 4);
  capaHover(svg, x, y1a, y2b, desde, A.a1, (a) => {
    const q = datos.find((z) => z.a === a), o = A.de(a);
    if (q?.v == null) return `<b>${a}</b><br><span class="gris">sin cifra de ${esc(nombreT(pid))}</span>`;
    const rk = o?.filas.findIndex((f) => f.id === pid);
    return `<b>${esc(nombreT(pid))} · ${a}</b><br><span class="n">${cantidad(q.v, p.unidad)}</span> <span class="gris">${esc((ESTADO[q.e] || ESTADO['.']).t)}</span>`
      + (o?.n >= 3 ? `<br><span class="n">${pct(q.v / o.den)}</span> <span class="gris">del total mundial · puesto ${rk + 1} de ${o.n}</span>` : '<br><span class="gris">sin cuota (menos de tres territorios con cifra)</span>') + notasAviso(o);
  });
  pieLit(G, `Producción del territorio en la base, con su estado por año; cuota sobre el total mundial de la base, solo con tres territorios o más. Los territorios históricos no se reparten: la URSS no es Rusia.`);
}
// f) Relevos del primer productor en todas las materias.
async function litRelevos(el, turno, G) {
  const ids = matsConjunto(E.hs);
  const datos = new Map((await Promise.all(ids.map(cargarMat))).map((s, i) => [ids[i], s]));
  if (!vigente(turno)) return;
  const med = MEDIDAS.top1;
  const ord = ordenar(ids, datos, med);
  cabecera('Materiales críticos · gráficas de la literatura', 'Quién iba primero en cada materia, año a año',
    'Cada fila, una materia; cada color, el territorio que más extraía ese año. Los ocho que más años encabezan llevan color; el resto, gris.');
  notaLit(`La literatura cuenta los relevos materia a materia: las tierras raras pasaron de Mountain Pass (EE. UU.) a China desde 1985
    ${cita('haxel2002', 'p. 3')}; en 1973 EE. UU. era todavía el primer productor de litio y hoy va muy por detrás de Chile y Australia
    ${cita('bradley2017', 'p. K1')}. Aquí, todas las materias a la vez con la base. Pulsa una fila para ver su historia.`);
  const cuenta = new Map(), primero = new Map();
  for (const id of ord) for (const o of datos.get(id).A?.anios || []) {
    if (!o.lider || o.a < E.desde) continue;
    cuenta.set(o.lider, (cuenta.get(o.lider) || 0) + 1);
    if (!primero.has(o.lider) || o.a < primero.get(o.lider)) primero.set(o.lider, o.a);
  }
  const top = [...cuenta.entries()].sort((p, q) => q[1] - p[1]).slice(0, 8).map(([id]) => id).sort((p, q) => primero.get(p) - primero.get(q));
  const col = new Map(top.map((id, i) => [id, CAT[i]]));
  const W = el.clientWidth;
  const otros = [...cuenta.keys()].filter((id) => !col.has(id));
  el.innerHTML = `<div class="cr2-llena"><div class="cr2-leyenda">${top.map((id) => `<span class="k"><i style="background:${col.get(id)}"></i>${esc(nombreT(id))}</span>`).join('')}
    ${otros.length ? `<span class="k" title="${esc(otros.map((id) => nombreT(id)).join(', '))}"><i style="background:${OTROS}"></i>otros (${otros.length})</span>` : ''}
    <span class="k"><i style="background:#ddd;opacity:.6"></i>tono pálido: año con aviso</span></div><div class="cr2-fig desliza" id="cr2-fig"></div></div>`;
  const fig = el.querySelector('#cr2-fig');
  const Hf = fig.clientHeight;
  const a1 = d3.max(ord, (id) => datos.get(id).A?.a1) || 2024;
  const lblW = Math.min(140, Math.max(96, W * 0.16)), mgR = 12, top0 = 4, ejeH = 22;
  const rh = clamp(Math.floor((Hf - top0 - ejeH) / ord.length), 6, 26);
  const svg = lienzo(fig, W, Math.max(Hf, top0 + rh * ord.length + ejeH));
  const x = d3.scaleLinear([E.desde - 0.5, a1 + 0.5], [lblW, W - mgR]);
  const fs = rh >= 13 ? 11.5 : rh >= 10 ? 10 : 8.5;
  ord.forEach((id, r) => {
    const y0 = top0 + r * rh;
    svg.append('rect').attr('x', lblW).attr('y', y0 + 0.5).attr('width', W - mgR - lblW).attr('height', rh - 1).attr('fill', FONDO_FILA);
    svg.append('text').attr('x', lblW - 6).attr('y', y0 + rh / 2 + fs * 0.35).attr('text-anchor', 'end').attr('font-size', fs)
      .style('font-family', 'var(--sans)').attr('fill', TINTA).text(MAT.get(id).nombre);
    const A = datos.get(id).A;
    if (!A) return;
    bandaRelevos(svg, x, A.anios.filter((o) => o.a >= E.desde), y0 + (rh > 8 ? 1 : 0.5), rh - (rh > 8 ? 2 : 1), col, E.avisos, rh >= 13);
  });
  ejeX(svg, x, top0 + ord.length * rh + 3);
  svg.append('rect').attr('x', 0).attr('y', top0).attr('width', W - mgR).attr('height', ord.length * rh).attr('fill', 'transparent').style('cursor', 'pointer')
    .on('pointermove', (ev) => {
      const [mx, my] = d3.pointer(ev);
      const r = Math.floor((my - top0) / rh), a = clamp(Math.round(x.invert(mx)), E.desde, a1);
      const id = ord[r];
      if (!id) return tip(null);
      const o = datos.get(id).A?.de(a);
      const m = MAT.get(id);
      if (!o?.lider) return tip(`<b>${esc(m.nombre)} · ${a}</b><br><span class="gris">${o?.n ? 'menos de tres territorios con cifra: sin primero' : 'sin cifra en la base'}</span>`, ev);
      const f2 = o.filas[1];
      tip(`<b>${esc(m.nombre)} · ${a}</b><br>${clave(col.get(o.lider) || OTROS, 'c')}1.º ${esc(nombreT(o.lider, false))} <span class="n">${pct(o.top1)}</span>`
        + (f2 ? `<br><span class="gris">2.º ${esc(nombreT(f2.id))} ${pct(f2.v / o.den)}</span>` : '') + notasAviso(o) + '<br><span class="gris">pulsa para ver su historia</span>', ev);
    })
    .on('pointerleave', () => tip(null))
    .on('click', (ev) => { const r = Math.floor((d3.pointer(ev)[1] - top0) / rh); if (ord[r]) { tip(null); irAHistoria(ord[r]); } });
  pieLit(G, `Primer productor de cada año en la serie usada para cada materia, solo con tres territorios o más con cifra. Los territorios históricos (URSS, India británica…) cuentan por sí mismos.`);
}

// ════════════════════ B. CRÍTICOS EN CADA ÉPOCA ════════════════════
// Un solo criterio, declarado, citado y constante, aplicado igual a cada materia con serie en las bases y a cada año desde
// 1850. Mide la concentración del suministro, lo único que estas series permiten medir. Por defecto, la referencia de la
// Ley de Materias Primas Críticas (Reglamento (UE) 2024/1252, art. 5.1.b: ningún tercer país por encima del 65 % del
// consumo anual de la Unión de cada materia estratégica), trasladada al total mundial: un territorio da más del 65 %.
// Alternativas: la cuota de los tres primeros (la medida de la AIE) y el índice HHI, con cortes que pone el visor (la UE no
// fija umbral de HHI). Solo se juzgan los años con cifra de al menos tres territorios y sin total parcial según la base,
// hasta el último año con cobertura suficiente (a1_bueno). Un decenio es crítico si lo es la mitad o más de sus años
// juzgados. Una racha sigue mientras la materia es crítica con el mismo primer productor y salta hasta tres años sin juzgar.
const MANUFACTURAS = new Set(['cement', 'lime', 'ferroalloys', 'phosphorus']);
const FOSILES_B = ['fos:coal', 'fos:oil', 'fos:gas'];
const IGUALES = { 2500: 4, 3334: 3, 5000: 2 };
// Cuota sin decimales, salvo cerca del corte (un 89,6 % no puede leerse «90 %» si el corte es 90 %).
const fCuota = (v) => pct(v, Math.abs(v - E.bcorte) < 0.01 ? 1 : 0);
const CRIT = {
  u65: {
    id: 'u65', corto: 'Un territorio da más del 65 %', quien: 'referencia de la UE (Reglamento 2024/1252, art. 5.1.b), trasladada al total mundial',
    medida: 'cuota del primero', cortes: [0.65], def: 0.65, v: (o) => o.top1, f: (v) => fCuota(v), estricto: true, max: 1,
  },
  t3: {
    id: 't3', corto: 'Los tres primeros dan casi todo', quien: 'la medida de la AIE; el corte lo pone el visor',
    medida: 'cuota de los tres primeros', cortes: [0.75, 0.9], def: 0.9, v: (o) => o.top3, f: (v) => fCuota(v), max: 1,
    etCorte: (c) => `${Math.round(c * 100)} % o más`,
  },
  hhi: {
    id: 'hhi', corto: 'Índice de Herfindahl-Hirschman alto', quien: 'EE. UU. 2018 y riesgo de suministro de la UE; sin umbral legal',
    medida: 'índice HHI', cortes: [2500, 3334, 5000], def: 5000, v: (o) => o.hhi, f: (v) => (Math.abs(v - E.bcorte) < 1 ? num(v, 1) : miles(v)), max: 10000,
    etCorte: (c) => `${miles(c)} (${IGUALES[c]})`,
  },
};
const NO_CRIT = '#dbd5c8';
const LINEA_B = '#cfc9bd';
// Número de listas (de 22) en que figura cada materia de la página (tabla b10).
const NLISTAS = new Map();
for (const r of MATRIZ) { const mid = FILA_MAT[r[0]]; if (mid) NLISTAS.set(mid, Math.max(NLISTAS.get(mid) || 0, r[2])); }
// Códigos cortos de las entidades históricas (los países llevan su código ISO de tres letras).
const COD = {
  SUN: 'URSS', DEU_PRE1949: 'ALE', DEU_W: 'RFA', DDR: 'RDA', IND_BRITISH: 'INB', RUS_EMPIRE: 'IRU', AUSTRIA_HUNGARY: 'AUH',
  MALAYA: 'MLY', RHODESIA_NYASALAND: 'RHN', FRENCH_INDOCHINA: 'IDF', KOR_UNDIVIDED: 'COR', USA_PRI: 'USP', YUG: 'YUG', CSK: 'CSK',
};
const codigo = (id) => COD[id] || (/^[A-Z]{3}$/.test(id) ? id : `${id.slice(0, 3)}*`);

function textoCriterio(corto = false) {
  const c = E.bcorte;
  if (E.bc === 'u65') return corto ? 'un territorio, más del 65 %' : 'un solo territorio da más del 65 % del total mundial';
  if (E.bc === 't3') return corto ? `tres primeros, ${Math.round(c * 100)} % o más` : `los tres primeros territorios dan el ${Math.round(c * 100)} % o más del total mundial`;
  return corto ? `HHI de ${miles(c)} o más` : `índice de Herfindahl-Hirschman de ${miles(c)} o más (el de ${IGUALES[c]} productores iguales)`;
}
function formulaCriterio() {
  if (E.bc === 'u65') return 'cuota del primer territorio &gt; 65 % del total mundial';
  if (E.bc === 't3') return `cuota de los tres primeros ≥ ${Math.round(E.bcorte * 100)} % del total mundial, con cuatro territorios o más`;
  return `Σ (cuota de cada territorio, en %)² ≥ ${miles(E.bcorte)}`;
}
function notaCriterio() {
  if (E.bc === 'u65') {
    return `La Ley de Materias Primas Críticas fija como referencia para 2030 que ningún tercer país dé «more than 65 % of the Union’s
      annual consumption» de cada materia estratégica, en cualquier etapa de transformación ${cita('ue2024', 'art. 5.1.b')}. Aquí se
      traslada al total mundial: mide cuánto pesa un solo territorio en la producción del mundo, no la dependencia de la UE. No es
      la definición legal de crítica, que pide riesgo de suministro de 1 e importancia económica de 2,8 ${cita('ue2024', 'art. 4.2')}.`;
  }
  if (E.bc === 't3') {
    return `La AIE mide la concentración con la cuota media de los tres primeros países: en la minería de sus minerales energéticos
      clave, del 73 % en 2020 al 77 % en 2024 ${cita('iea2025', 'p. 7')}. No fija ningún umbral: el corte del 75 o del 90 % es una
      opción del visor. Con esta medida se piden <b>cuatro</b> territorios con cifra: con tres, la cuota es del 100 % por construcción.`;
  }
  return `El índice de Herfindahl-Hirschman fue uno de los dos criterios de la lista de EE. UU. de 2018 ${cita('us2018', 'p. 23295')};
    en la UE entra en el riesgo de suministro, ponderado por la gobernanza del país proveedor ${cita('ue2024', 'anexo II, sección 2')}.
    <b>La UE no fija ningún umbral para el HHI</b>: los umbrales legales son los del riesgo de suministro y la importancia
    económica ${cita('ue2024', 'art. 4.2')}. Los cortes de 2 500, 3 334 y 5 000 (el índice de 4, 3 o 2 productores iguales) son
    opciones del visor, no umbrales de ninguna ley.`;
}

// Las materias de esta parte: una serie por materia. Las de las listas, con la serie de la vista Historia; las demás de la
// base de minerales, con la de extracción que llega más lejos con tres territorios o más; y carbón, petróleo y gas.
let MATS_B = null;
function materiasB() {
  if (MATS_B) return MATS_B;
  const filas = [], nodos = new Set(), cubiertos = new Set();
  for (const m of MATERIALES) {
    const p = E.I.prod.get(m.nodo);
    cubiertos.add(m.id);
    if (p?.material) cubiertos.add(p.material);
    if (!p || nodos.has(m.nodo)) continue;
    nodos.add(m.nodo);
    filas.push({ id: m.id, nombre: m.nombre, nodo: m.nodo, p, listas: true, nl: NLISTAS.get(m.id) || 0, porque: m.porque, procesado: !!m.procesado });
  }
  const fin = (p) => p.a1_bueno?.produccion ?? p.a1;
  const porMat = d3.group(E.I.productos.filter((p) => p.base === 'minerales' && !p.agregado_visor && p.flujos.includes('produccion') && p.n_paises >= 3), (p) => p.material);
  const otras = [];
  for (const [mat, ps] of porMat) {
    if (cubiertos.has(mat) || MANUFACTURAS.has(mat)) continue;
    const sp = ps.filter((p) => p.etapa === 'sin procesar');
    const p = [...(sp.length ? sp : ps)].sort((a, b) => fin(b) - fin(a) || a.a0 - b.a0 || b.n_paises - a.n_paises)[0];
    otras.push({ id: mat, nombre: p.nombre, nodo: p.id, p, listas: false, nl: 0, procesado: p.etapa !== 'sin procesar',
      porque: sp.length ? 'La serie de extracción de la base (etapa sin procesar) que llega más lejos con tres territorios o más.' : 'La base solo trae la etapa procesada.' });
  }
  otras.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
  const fos = FOSILES_B.map((pid) => E.I.prod.get(pid)).filter(Boolean).map((p) => ({
    id: p.id.split(':')[1], nombre: p.nombre, nodo: p.id, p, listas: false, nl: 0, fosil: true,
    porque: 'Producción de energía primaria de la base de fósiles (petajulios); el total mundial es la suma de los países más lo sin asignar.',
  }));
  MATS_B = [...filas, ...otras, ...fos];
  return MATS_B;
}
const enConjunto = (m) => E.bs === 'todas' || m.listas;
async function datosB(el, turno) {
  if (!E.datosB) {
    const filas = materiasB();
    let hechas = 0;
    el.innerHTML = `<div class="cr2-carga"><p>Cargando las ${filas.length} series de las tres bases… <b id="cr2-prog">0 de ${filas.length}</b></p>
      <div class="cr2-carga-b"><i id="cr2-progb"></i></div></div>`;
    const res = await Promise.all(filas.map((f) => cargarSerie(f.nodo).then((s) => {
      hechas++;
      const b = document.getElementById('cr2-prog'); if (b) b.textContent = `${hechas} de ${filas.length}`;
      const i = document.getElementById('cr2-progb'); if (i) i.style.width = `${(100 * hechas) / filas.length}%`;
      return s;
    })));
    E.datosB = filas.map((f, i) => ({ ...f, S: res[i] }));
  }
  return vigente(turno) ? E.datosB : null;
}
const evaluable = (o) => !!o && o.n >= 3 && !o.parcial && o.top1 != null;
// Con la cuota de los tres primeros hacen falta cuatro territorios: con tres, la cuota es del 100 % por construcción.
const juzgable = (o) => evaluable(o) && (E.bc !== 't3' || o.n >= 4);
const valorB = (o) => CRIT[E.bc].v(o);
function esCritico(o) {
  if (!juzgable(o)) return false;
  const c = CRIT[E.bc], v = c.v(o);
  return v != null && (c.estricto ? v > E.bcorte : v >= E.bcorte);
}
// Aplica el criterio a todas las materias: años juzgados, rachas, decenios y colores de país (fijos para cada criterio).
function calcularB() {
  const clave = `${E.bc}|${E.bcorte}`;
  if (E.calcB?.clave === clave) return E.calcB;
  // Último año: el último con materias juzgables en número suficiente (≥ 60 % del máximo de los diez años anteriores, la
  // regla de a1_bueno), para no acabar en un año casi vacío.
  const amax = d3.max(E.datosB, (f) => f.S.A?.a1) || 2024;
  const nAnio = new Array(amax - 1849).fill(0);
  for (const f of E.datosB) for (const o of f.S.A?.anios || []) if (o.a >= 1850 && o.a <= amax && evaluable(o)) nAnio[o.a - 1850]++;
  let a1 = amax;
  while (a1 > 1870) {
    const i = a1 - 1850;
    if (nAnio[i] >= 0.6 * (d3.max(nAnio.slice(i - 10, i)) || 0)) break;
    a1--;
  }
  const decs = d3.range(1850, a1 + 1, 10);
  const mats = E.datosB.map((f) => {
    const A = f.S.A;
    const ev = new Array(a1 - 1849).fill(null);
    if (A) for (const o of A.anios) if (o.a >= 1850 && o.a <= a1 && juzgable(o)) ev[o.a - 1850] = { o, si: esCritico(o) };
    const crit = ev.filter((x) => x?.si).map((x) => x.o);
    const rachas = [];
    let r = null, hueco = 0;
    ev.forEach((x, i) => {
      const a = 1850 + i;
      if (!x) { if (r && ++hueco > 3) { rachas.push(r); r = null; } return; }
      if (x.si) {
        if (r && r.lider === x.o.lider) { r.a1 = a; r.os.push(x.o); r.sinEval += hueco; } else {
          if (r) rachas.push(r);
          r = { lider: x.o.lider, a0: a, a1: a, os: [x.o], sinEval: 0 };
        }
      } else if (r) { rachas.push(r); r = null; }
      hueco = 0;
    });
    if (r) rachas.push(r);
    const dec = decs.map((d0) => {
      let nEv = 0, nCr = 0, nEst = 0;
      const cuenta = new Map(), ultimo = new Map(), os = [];
      for (let a = d0; a < d0 + 10 && a <= a1; a++) {
        const x = ev[a - 1850];
        if (!x) continue;
        nEv++;
        if (!x.si) continue;
        nCr++; os.push(x.o);
        cuenta.set(x.o.lider, (cuenta.get(x.o.lider) || 0) + 1); ultimo.set(x.o.lider, a);
        if (x.o.filas[0]?.e === 'e') nEst++;
      }
      const lider = [...cuenta.keys()].sort((p, q) => cuenta.get(q) - cuenta.get(p) || ultimo.get(q) - ultimo.get(p))[0] || null;
      const st = !nEv ? 'nd' : !nCr ? 'no' : nCr * 2 >= nEv ? 'pleno' : 'algun';
      return { d0, nEv, nCr, nEst, lider, st, os, os1: os.filter((o) => o.lider === lider) };
    });
    let ultEv = null;
    ev.forEach((x, i) => { if (x) ultEv = 1850 + i; });
    return { ...f, A, ev, crit, rachas, dec, nEv: ev.filter(Boolean).length, ultEv,
      primera: crit[0]?.a ?? null, ultima: crit[crit.length - 1]?.a ?? null };
  });
  // Colores fijos por territorio (el color sigue al país, no cambia con el criterio): los ocho con más materia-años de más del
  // 65 % en todas las materias, en orden de primera aparición. Los demás, gris con su código.
  if (!E.colPais) {
    const c0 = new Map(), p0 = new Map();
    for (const f of E.datosB) for (const o of f.S.A?.anios || []) {
      if (o.a > a1 || !evaluable(o) || !(o.top1 > 0.65)) continue;
      c0.set(o.lider, (c0.get(o.lider) || 0) + 1);
      if (!p0.has(o.lider) || o.a < p0.get(o.lider)) p0.set(o.lider, o.a);
    }
    const top = [...c0.keys()].sort((p, q) => c0.get(q) - c0.get(p)).slice(0, CAT.length).sort((p, q) => p0.get(p) - p0.get(q));
    E.colPais = new Map(top.map((id, i) => [id, CAT[i]]));
  }
  const cuenta = new Map();
  for (const m of mats) for (const o of m.crit) cuenta.set(o.lider, (cuenta.get(o.lider) || 0) + 1);
  E.calcB = { clave, a1, decs, mats, col: E.colPais, cuenta };
  return E.calcB;
}
const colorB = (C, id) => C.col.get(id) || OTROS;
function ordenarB(ms) {
  const r = [...ms];
  if (E.bo === 'alfa') return r.sort((p, q) => p.nombre.localeCompare(q.nombre, 'es'));
  if (E.bo === 'anios') return r.sort((p, q) => q.crit.length - p.crit.length || (p.primera ?? 9999) - (q.primera ?? 9999));
  return r.sort((p, q) => (p.primera ?? 9999) - (q.primera ?? 9999) || q.crit.length - p.crit.length || p.nombre.localeCompare(q.nombre, 'es'));
}
function conjuntoB(C) {
  const todas = C.mats.filter(enConjunto);
  const evaluables = todas.filter((m) => m.nEv);
  const el = document.getElementById('cr2-nunca');
  if (el) {
    const nunca = evaluables.filter((m) => !m.crit.length).map((m) => m.nombre).sort((a, b) => a.localeCompare(b, 'es'));
    const sin = todas.filter((m) => !m.nEv).map((m) => m.nombre);
    el.innerHTML = `${nunca.length ? `${esc(nunca.join(', '))}.` : 'Ninguna: todas lo son algún año.'}${sin.length ? `<br>Sin ningún año que juzgar: ${esc(sin.join(', '))}.` : ''}`;
  }
  return { todas, evaluables, criticas: evaluables.filter((m) => m.crit.length) };
}
function tramosTexto(anios) {
  const t = [];
  for (const a of anios) { const u = t[t.length - 1]; if (u && u[1] === a - 1) u[1] = a; else t.push([a, a]); }
  return t.map(([a, b]) => (a === b ? a : `${a}-${b}`)).join(', ');
}
function recortar(t, maxW) {
  let s = t.text();
  while (s.length > 3 && t.node().getComputedTextLength() > maxW) { s = s.slice(0, -1); t.text(`${s.trimEnd()}…`); }
}
function abrirMateria(m) {
  tip(null);
  if (MAT.has(m.id)) irAHistoria(m.id);
  else location.href = `producto.html?p=${encodeURIComponent(m.nodo)}`;
}
function listasTexto(m) {
  if (m.fosil) return 'de los fósiles, las listas solo recogen el carbón de coque (5 de las 22) y, en la de China de 2016, los combustibles fósiles';
  return m.nl ? `en ${m.nl} de las 22 listas oficiales` : 'en ninguna de las 22 listas oficiales';
}
function htmlMatB(m) {
  const p = m.p;
  return `<b>${esc(m.nombre)}</b><br><span class="gris">${esc([p.nombre, p.detalle].filter(Boolean).join(' · '))}</span>`
    + `<br>${m.nEv} años juzgados${m.crit.length ? `, ${m.crit.length} críticos (${m.primera}-${m.ultima})` : ', ninguno crítico'}`
    + `<br><span class="gris">${esc(listasTexto(m))}</span>`
    + `<br><span class="gris">${MAT.has(m.id) ? 'pulsa para ver su historia (parte A)' : 'pulsa para abrir su ficha de producto'}</span>`;
}
function motivoSinJuzgar(m, a0, a1) {
  const A = m.A;
  if (!A) return 'sin serie de producción por territorio';
  if (a1 < A.a0) return `sin juzgar: la serie empieza en ${A.a0}`;
  if (a0 > A.a1) return `sin juzgar: la serie llega con cobertura suficiente hasta ${A.a1}`;
  const os = d3.range(a0, a1 + 1).map((a) => A.de(a)).filter((o) => o?.n);
  if (!os.length) return 'sin juzgar: sin cifra en la base';
  const minimo = E.bc === 't3' ? 4 : 3;
  const pocos = os.filter((o) => o.n < minimo).length, parc = os.filter((o) => o.parcial).length;
  return `sin juzgar: ${[pocos ? `${pocos} año${pocos > 1 ? 's' : ''} con menos de ${minimo === 4 ? 'cuatro' : 'tres'} territorios con cifra` : '', parc ? `${parc} con total parcial según la base` : ''].filter(Boolean).join('; ')}`;
}
function htmlCeldaB(C, m, d) {
  const a1 = Math.min(d.d0 + 9, C.a1), c = CRIT[E.bc];
  let t = `<b>${esc(m.nombre)} · ${d.d0}-${a1}</b>`;
  if (d.st === 'nd') return `${t}<br><span class="gris">${motivoSinJuzgar(m, d.d0, a1)}</span>`;
  if (!d.nCr) {
    const os = d3.range(d.d0, a1 + 1).map((a) => m.ev[a - 1850]?.o).filter(Boolean);
    const mx = d3.greatest(os, valorB);
    return `${t}<br>${d.nEv} año${d.nEv > 1 ? 's' : ''} juzgado${d.nEv > 1 ? 's' : ''}, ninguno crítico`
      + (mx ? `<br><span class="gris">máximo de la ${c.medida}:</span> <span class="n">${c.f(valorB(mx))}</span> <span class="gris">(1.º ${esc(nombreT(mx.lider))}, ${mx.a})</span>` : '');
  }
  const vs = d.os1.map(valorB);
  t += `<br>${clave(colorB(C, d.lider), 'c')}<b>${esc(nombreT(d.lider, false))}</b> <span class="gris">(${codigo(d.lider)})</span>`;
  t += `<br>crítica ${d.nCr} de ${d.nEv} años juzgados${d.os1.length < d.nCr ? ` (${d.os1.length} por este territorio)` : ''}`;
  t += `<br><span class="gris">${c.medida}:</span> <span class="n">${c.f(d3.mean(vs))}</span> <span class="gris">de media${vs.length > 1 ? ` (${c.f(d3.min(vs))} a ${c.f(d3.max(vs))})` : ''}</span>`;
  t += `<br><span class="gris">años críticos: ${tramosTexto(d.os.map((o) => o.a))}</span>`;
  const nMin = d3.min(d.os, (o) => o.n), nMax = d3.max(d.os, (o) => o.n);
  t += `<br><span class="gris">territorios con cifra esos años: ${nMin === nMax ? nMin : `${nMin} a ${nMax}`}${nMin < 6 ? ' (pocos: la cuota puede medir la cobertura de la fuente)' : ''}</span>`;
  const otros = [...new Set(d.os.map((o) => o.lider))].filter((id) => id !== d.lider);
  if (otros.length) t += `<br><span class="gris">también por ${otros.map((id) => esc(nombreT(id))).join(', ')}</span>`;
  if (d.nEst) t += `<br><span class="gris">cifra del primero estimada por la base en ${d.nEst} de esos años</span>`;
  return `${t}<br><span class="gris">pulsa para ver la lista de ese decenio</span>`;
}
// Leyenda de una línea o dos: claves de la vista y países con color (código y nombre corto); los demás, «otros».
function leyendaPaises(C, presentes, antes = '') {
  const ids = [...C.col.keys()].filter((id) => presentes.has(id));
  const otros = [...presentes].filter((id) => !C.col.has(id)).sort((p, q) => (C.cuenta.get(q) || 0) - (C.cuenta.get(p) || 0));
  return `<div class="cr2-leyenda cr2-ley-b">${antes}${antes ? '<span class="sep"></span>' : ''}${ids.map((id) => `<span class="k" title="${esc(nombreT(id, false))}"><i style="background:${C.col.get(id)}"></i><span class="n">${codigo(id)}</span> ${esc(nombreT(id))}</span>`).join('')}
    ${otros.length ? `<span class="k" title="${esc(otros.map((id) => `${codigo(id)}: ${nombreT(id, false)}`).join(' · '))}"><i style="background:${OTROS}"></i>otros (${otros.length})</span>` : ''}</div>`;
}
function pieB(extra) {
  E.ctx.pie.innerHTML = `${extra} Fuente: bases de VETA; el visor solo divide, ordena y cuenta. * etapa procesada.`;
}

function opcionesB() {
  const c = CRIT[E.bc];
  const M = materiasB();
  const nL = M.filter((f) => f.listas).length;
  let h = `<h4>Criterio</h4><div class="cr2-lista-op" id="cr2-bc">${Object.values(CRIT).map((k, i) =>
    `<button data-v="${k.id}" class="${k.id === E.bc ? 'activo' : ''}"><i>${'abc'[i]}</i><b>${esc(k.corto)}</b><small>${esc(k.quien)}</small></button>`).join('')}</div>`;
  if (c.cortes.length > 1) h += `<h4>Corte · ${E.bc === 'hhi' ? 'productores iguales' : 'opción del visor'}</h4>${seg('cr2-bk', c.cortes.map((v) => [String(v), c.etCorte(v)]), String(E.bcorte))}`;
  h += `<p class="cr2-op-nota">${notaCriterio()}</p>`;
  h += `<h4>Materias</h4>${seg('cr2-bs', [['listas', `De las listas (${nL})`], ['todas', `Todas (${M.length})`]], E.bs)}`;
  if (E.vista === 'matriz' || E.vista === 'crono') h += `<h4>Orden</h4>${seg('cr2-bo', [['primera', 'Primera vez'], ['anios', 'Más años'], ['alfa', 'A-Z']], E.bo)}`;
  if (E.vista === 'epoca') h += `<h4>Época</h4>${seg('cr2-eg', [['dec', 'Un decenio'], ['anio', 'Un año']], E.eg)}`;
  h += `<h4>Señalar</h4><div class="cr2-checks">${E.vista === 'matriz' ? `<label><input type="checkbox" id="cr2-bt"${E.bt ? ' checked' : ''}> también las materias nunca críticas</label>` : ''}
    <label><input type="checkbox" id="cr2-bes"${E.estimado ? ' checked' : ''}> cifra del primero estimada por la base</label></div>`;
  h += `<h4>Qué se juzga</h4><p class="cr2-op-nota">Cada año con cifra de <b>al menos tres territorios</b> y <b>sin total parcial</b>
    según la base, hasta el último año con cobertura suficiente. Cuota sobre el total mundial de la base (o la suma de los
    territorios si no lo trae). Las entidades históricas (URSS, India británica…) cuentan por sí mismas. Un <b>decenio</b> es
    crítico si lo es la mitad o más de sus años juzgados. Una <b>racha</b> dura mientras la materia es crítica con el mismo
    primer productor (salta hasta tres años sin juzgar).</p>
    <p class="cr2-op-nota"><b>Una serie por materia</b>: para las ${nL} de las listas, la de la vista Historia; para las demás de
    la base de minerales, la de extracción que llega más lejos con tres territorios o más. Fuera, por ser manufacturas: cemento,
    cal y ferroaleaciones. «Todas» suma carbón, petróleo y gas de la base de fósiles; de la agraria entra solo el caucho natural,
    el único producto agrario de las listas.</p>
    <h4>Nunca críticas con este criterio</h4><p class="cr2-op-nota" id="cr2-nunca">…</p>`;
  return h + (E.vista === 'criterio' ? `<h4>Referencias</h4>${listaRefs(['ue2024', 'iea2025', 'us2018', 'ec2020', 'nrc2008', 'iea2022id', 'ec2010', 'mudd2024'])}`
    : listaRefs(['ue2024', 'iea2025', 'us2018', 'b10']));
}
function enlazarB() {
  const o = E.ctx.opciones;
  o.querySelector('#cr2-bc').addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-v]');
    if (!b || b.dataset.v === E.bc) return;
    E.bc = b.dataset.v; E.bcorte = CRIT[E.bc].def;
    guardar('bc', E.bc === 'u65' ? null : E.bc); guardar('bk', null);
    pararPlay(); opciones(); dibujar();
  });
  alSeg('cr2-bk', (v) => { E.bcorte = +v; guardar('bk', v); pararPlay(); opciones(); dibujar(); });
  alSeg('cr2-bs', (v) => { E.bs = v; guardar('bs', v === 'listas' ? null : v); pararPlay(); opciones(); dibujar(); });
  alSeg('cr2-bo', (v) => { E.bo = v; guardar('bo', v === 'primera' ? null : v); opciones(); dibujar(); });
  alSeg('cr2-eg', (v) => { E.eg = v; guardar('eg', v === 'dec' ? null : v); pararPlay(); opciones(); dibujar(); });
  o.querySelector('#cr2-bt')?.addEventListener('change', (ev) => { E.bt = ev.target.checked; guardar('bt', E.bt ? '1' : null); dibujar(); });
  o.querySelector('#cr2-bes')?.addEventListener('change', (ev) => { E.estimado = ev.target.checked; dibujar(); });
}

// ───────── 5. Matriz materia × decenio ─────────
async function vistaMatriz(el, turno) {
  const B = await datosB(el, turno);
  if (!B) return;
  const C = calcularB();
  const { evaluables, criticas } = conjuntoB(C);
  const filas = ordenarB(E.bt ? evaluables : criticas);
  cabecera('Materiales críticos · materia por decenio', 'Qué habría sido crítico, decenio a decenio',
    `Criterio: ${esc(textoCriterio())}. ${criticas.length} de ${evaluables.length} materias lo son algún año.`);
  const presentes = new Set(filas.flatMap((m) => m.dec.filter((d) => d.lider).map((d) => d.lider)));
  el.innerHTML = `<div class="cr2-llena">${leyendaPaises(C, presentes, `
      <span class="k"><i style="background:${GRIS}"></i>crítica ≥ ½ de sus años</span>
      <span class="k"><i style="background:${GRIS};opacity:.32"></i>algún año</span>
      <span class="k"><i style="background:${NO_CRIT}"></i>no crítica</span>
      <span class="k"><i style="background:#fff;border:1px solid ${LINEA_B}"></i>sin juzgar</span>
      ${E.estimado ? '<span class="k"><i class="tri"></i>estimada</span>' : ''}`)}<div class="cr2-fig" id="cr2-fig"></div></div>`;
  const fig = el.querySelector('#cr2-fig');
  const W = fig.clientWidth, Hf = fig.clientHeight;
  const nD = C.decs.length;
  const movil = W < 560;
  const lblW = movil ? 100 : clamp(Math.round(W * 0.12), 122, 160);
  const derW = movil ? 0 : 30;
  const cabH = derW ? 28 : 20, gapB = 22;
  const porBloque = (nb) => Math.max(1, Math.ceil(filas.length / nb));
  const rhDe = (nb) => Math.floor((Hf - cabH - 6) / porBloque(nb));
  const minBloque = lblW + nD * 25 + derW;
  let nb = 1;
  while (nb < 3 && rhDe(nb) < 15 && W >= (nb + 1) * minBloque + nb * gapB) nb++;
  // muchas filas en poco alto: dos bloques de celdas estrechas (sin código) antes que filas que no se leen
  if (nb === 1 && rhDe(1) < 10 && W >= 2 * (lblW + nD * 9 + derW) + gapB + 8) nb = 2;
  const cw = clamp(Math.floor((W - nb * (lblW + derW) - (nb - 1) * gapB - 8) / (nb * nD)), 8, 50);
  const rh = clamp(rhDe(nb), 9, 24);
  const pb = porBloque(nb);
  const anchoB = lblW + nD * cw + derW;
  const ox0 = Math.max(4, Math.floor((W - nb * anchoB - (nb - 1) * gapB) / 2));
  const alto = cabH + 6 + pb * rh;
  if (alto > Hf + 1) fig.classList.add('desliza');
  const svg = lienzo(fig, W, Math.max(Hf, alto));
  const fs = Math.min(rh >= 14 ? 11.5 : rh >= 11 ? 10.5 : 9.5, rh + 0.5);
  const fsCod = Math.min(10.5, rh - 3.5);
  const conCod = rh >= 10 && cw >= 20;
  const pasoEt = Math.max(1, Math.ceil(31 / cw));
  const pad = rh > 9 ? 1 : 0.5;
  for (let b = 0; b < nb; b++) {
    const sub = filas.slice(b * pb, (b + 1) * pb);
    if (!sub.length) continue;
    const gx = ox0 + b * (anchoB + gapB) + lblW;
    // decenios: siempre el primero y el último; entre medias, los que no choquen con ellos
    const anchoEt = 27, xUlt = nD * cw - anchoEt;
    C.decs.forEach((d0, i) => {
      const ultimo = i === nD - 1;
      if (!ultimo && i && (i % pasoEt || i * cw + anchoEt + 4 > xUlt)) return;
      svg.append('text').attr('x', ultimo ? gx + nD * cw - 1 : gx + i * cw + 1).attr('text-anchor', ultimo ? 'end' : 'start')
        .attr('y', cabH - 6).attr('font-size', 10).attr('fill', ultimo || !i ? TINTA : GRIS).style('font-family', 'var(--mono)').text(d0);
    });
    // «listas» una línea por encima de los decenios, para no pisar el último
    if (derW) svg.append('text').attr('x', gx + nD * cw + derW - 2).attr('y', cabH - 17).attr('text-anchor', 'end').attr('font-size', 9.5).attr('fill', GRIS).text('listas');
    sub.forEach((m, r) => {
      const y0 = cabH + 6 + r * rh;
      const t = svg.append('text').attr('x', gx - 6).attr('y', y0 + rh / 2 + fs * 0.36).attr('text-anchor', 'end').attr('font-size', fs)
        .style('font-family', 'var(--sans)').attr('fill', TINTA).style('cursor', 'pointer').text(`${m.nombre}${m.procesado ? ' *' : ''}`);
      recortar(t, lblW - 10);
      t.on('pointermove', (ev) => tip(htmlMatB(m), ev)).on('pointerleave', () => tip(null)).on('click', () => abrirMateria(m));
      m.dec.forEach((d, i) => {
        if (d.st === 'nd') return;
        const x0 = gx + i * cw;
        const c = d.lider ? colorB(C, d.lider) : NO_CRIT;
        svg.append('rect').attr('x', x0 + 1).attr('y', y0 + pad).attr('width', cw - 2).attr('height', rh - 2 * pad).attr('rx', 1.5)
          .attr('fill', c).attr('opacity', d.st === 'algun' ? 0.32 : 1).attr('pointer-events', 'none');
        if (d.lider && conCod) {
          const tx = svg.append('text').attr('x', x0 + cw / 2).attr('y', y0 + rh / 2 + fsCod * 0.36).attr('text-anchor', 'middle')
            .attr('font-size', fsCod).attr('font-weight', 600).style('font-family', 'var(--mono)').attr('pointer-events', 'none')
            .attr('fill', d.st === 'pleno' ? textoSobre(c) : TINTA).text(codigo(d.lider));
          // «URSS» y otros de cuatro letras: se achica antes de quitarlo
          if (tx.node().getComputedTextLength() > cw - 3) tx.attr('font-size', fsCod * 0.8).attr('letter-spacing', -0.3);
          if (tx.node().getComputedTextLength() > cw - 2) tx.remove();
        }
        if (E.estimado && d.nCr && d.nEst * 2 >= d.nCr) {
          const xr = x0 + cw - 1, yt = y0 + pad, k = Math.min(6, rh / 2.2, cw / 2.4);
          svg.append('path').attr('d', `M${xr - k},${yt}L${xr},${yt}L${xr},${yt + k}Z`).attr('fill', d.st === 'pleno' ? '#ffffff' : TINTA).attr('pointer-events', 'none');
        }
      });
      if (derW) {
        svg.append('text').attr('x', gx + nD * cw + derW - 2).attr('y', y0 + rh / 2 + 3.5).attr('text-anchor', 'end').attr('font-size', Math.min(10.5, fs))
          .style('font-family', 'var(--mono)').attr('fill', m.nl ? TINTA : GRIS).text(m.nl || '·');
      }
    });
    svg.append('rect').attr('x', gx).attr('y', cabH + 6).attr('width', nD * cw).attr('height', sub.length * rh).attr('fill', 'transparent').style('cursor', 'pointer')
      .on('pointermove', (ev) => {
        const [mx, my] = d3.pointer(ev);
        const m = sub[Math.floor((my - cabH - 6) / rh)], d = m?.dec[Math.floor((mx - gx) / cw)];
        if (!d) return tip(null);
        tip(htmlCeldaB(C, m, d), ev);
      })
      .on('pointerleave', () => tip(null))
      .on('click', (ev) => {
        const [mx] = d3.pointer(ev);
        const d0 = C.decs[Math.floor((mx - gx) / cw)];
        if (d0 == null) return;
        tip(null); E.ep = d0; E.eg = 'dec'; E.vista = 'epoca';
        guardar('v', 'epoca'); guardar('ep', d0); guardar('eg', null); pintar();
      });
  }
  pieB(`Celda: un decenio (${C.decs[0]}-${C.a1}); color y código del primer productor de sus años críticos. «Listas»: en cuántas de las 22 oficiales figura.${E.bt ? '' : ' Solo las críticas algún año.'} Pulsa una celda o un nombre.`);
}

// ───────── 6. La lista de una época, en fichas ─────────
async function vistaEpoca(el, turno) {
  const B = await datosB(el, turno);
  if (!B) return;
  const C = calcularB();
  conjuntoB(C);
  const anual = E.eg === 'anio';
  const ultDec = C.decs[C.decs.length - 1];
  E.ep = anual ? clamp(E.ep, 1850, C.a1) : clamp(Math.floor(E.ep / 10) * 10, 1850, ultDec);
  cabecera('Materiales críticos · la lista de una época', `La lista de críticos de ${anual ? 'cada año' : 'cada decenio'}`,
    `Criterio: ${esc(textoCriterio())}. Cada ficha: quién, cuánto y desde cuándo.`);
  el.innerHTML = `<div class="cr2-llena"><div class="cr2-ep-cab" id="cr2-epcab"></div>
    <div class="cr2-fig" id="cr2-tjs"></div><div class="cr2-ep-pie" id="cr2-eppie"></div>
    <div class="cr2-barra-anios"><button id="cr2-play" title="Reproducir">▶</button><span class="a" id="cr2-a"></span>
    <input type="range" id="cr2-r" min="1850" max="${anual ? C.a1 : ultDec}" step="${anual ? 1 : 10}" value="${E.ep}" aria-label="${anual ? 'Año' : 'Decenio'}">
    <span class="r">${anual ? `1850-${C.a1}` : `decenios, 1850-${C.a1}`}</span></div></div>`;
  const r = el.querySelector('#cr2-r');
  r.addEventListener('input', () => fijarEpoca(C, +r.value));
  el.querySelector('#cr2-play').addEventListener('click', () => alternarPlayB(C));
  fijarEpoca(C, E.ep);
  pieB(`${anual ? '' : 'Decenio crítico: la mitad o más de sus años juzgados (cifra: su media). '}«Desde»: racha con el mismo primer productor. Línea: la ${esc(CRIT[E.bc].medida)} desde 1850, el corte y la época.`);
}
const etqEpoca = (C, a) => (E.eg === 'anio' ? String(a) : `${a}-${String(Math.min(a + 9, C.a1)).slice(2)}`);
function fijarEpoca(C, a) {
  E.ep = a;
  guardar('ep', a);
  const r = document.getElementById('cr2-r');
  if (r && +r.value !== a) r.value = a;
  const t = document.getElementById('cr2-a');
  if (t) t.textContent = etqEpoca(C, a);
  pintarEpoca(C);
}
function alternarPlayB(C) {
  if (E.play) return pararPlay();
  const anual = E.eg === 'anio', paso = anual ? 1 : 10, fin = anual ? C.a1 : C.decs[C.decs.length - 1];
  if (E.ep >= fin) fijarEpoca(C, 1850);
  document.getElementById('cr2-play').textContent = '❚❚';
  E.play = setInterval(() => { if (E.ep + paso > fin) pararPlay(); else fijarEpoca(C, E.ep + paso); }, anual ? 320 : 1400);
}
function listaEpoca(C, ep) {
  const anual = E.eg === 'anio';
  const res = { evals: [], cr: [], ratos: [] };
  for (const m of C.mats.filter(enConjunto)) {
    if (anual) {
      const x = m.ev[ep - 1850];
      if (!x) continue;
      res.evals.push(m);
      if (x.si) res.cr.push({ m, lider: x.o.lider, v: valorB(x.o), a: ep, n: 1, est: x.o.filas[0]?.e === 'e', os: [x.o] });
    } else {
      const d = m.dec[(ep - 1850) / 10];
      if (!d?.nEv) continue;
      res.evals.push(m);
      if (d.st === 'pleno') res.cr.push({ m, lider: d.lider, v: d3.mean(d.os1, valorB), a: d3.max(d.os1, (o) => o.a), n: d.os1.length, est: d.nEst * 2 >= d.nCr, os: d.os1 });
      else if (d.st === 'algun') res.ratos.push({ m, lider: d.lider, d });
    }
  }
  // racha: en un año, la que lo contiene; en un decenio, de la primera a la última racha del mismo país que lo tocan
  for (const c of res.cr) {
    const a0 = ep, a1 = anual ? ep : ep + 9;
    const rs = c.m.rachas.filter((r) => r.lider === c.lider && r.a0 <= a1 && r.a1 >= a0);
    c.racha = rs.length ? { a0: rs[0].a0, a1: rs[rs.length - 1].a1, os: rs.flatMap((r) => r.os), sinEval: d3.sum(rs, (r) => r.sinEval), n: rs.length } : null;
  }
  res.cr.sort((p, q) => q.v - p.v);
  res.ids = new Set(res.cr.map((c) => c.m.id));
  return res;
}
function pintarEpoca(C) {
  const anual = E.eg === 'anio', ep = E.ep;
  const L = listaEpoca(C, ep);
  const ep0 = ep - (anual ? 1 : 10);
  const prev = ep0 >= 1850 ? listaEpoca(C, ep0) : null;
  const salen = prev ? prev.cr.filter((c) => !L.ids.has(c.m.id)) : [];
  const juzgada = new Set(L.evals.map((m) => m.id));
  // «entra» solo si la época anterior se pudo juzgar y no era crítica (no por empezar la serie)
  const antes = new Set(prev?.evals.map((m) => m.id) || []);
  L.cr.forEach((c) => { c.nueva = !!prev && antes.has(c.m.id) && !prev.ids.has(c.m.id); });
  const etq = anual ? String(ep) : `${ep}-${Math.min(ep + 9, C.a1)}`;
  const cab = document.getElementById('cr2-epcab');
  if (!cab) return;
  const porPais = d3.rollups(L.cr, (v) => v.length, (c) => c.lider).sort((p, q) => q[1] - p[1]);
  cab.innerHTML = `<div class="cr2-ep-n"><b>${L.cr.length}</b><span>de ${L.evals.length}</span></div>
    <div class="cr2-ep-t"><p><b>${etq}</b> · ${L.cr.length ? `${L.cr.length === 1 ? 'una materia crítica' : `${L.cr.length} materias críticas`}` : 'ninguna materia crítica'}
    de las ${L.evals.length} que se pueden juzgar${anual ? ' ese año' : ''}${L.cr.length ? '; por país:' : '.'}</p>
    <div class="cr2-ep-paises">${porPais.map(([id, n]) => `<span class="cr2-pp" title="${esc(nombreT(id, false))}"><i style="background:${colorB(C, id)}"></i>${esc(nombreT(id))} <b>${n}</b></span>`).join('')}</div></div>`;
  // salidas y críticas a ratos (antes de medir: su alto cambia el de las fichas)
  const pie = document.getElementById('cr2-eppie');
  if (pie) {
    const t = [];
    if (salen.length) t.push(`<b>Dejan de serlo</b> desde ${anual ? ep0 : `${ep0}-${String(ep0 + 9).slice(2)}`}: ${salen.map((c) => `${esc(c.m.nombre)} (${codigo(c.lider)}${juzgada.has(c.m.id) ? '' : ', sin juzgar ahora'})`).join(', ')}`);
    if (L.ratos.length) t.push(`<b>Críticas solo algún año</b>: ${L.ratos.map((c) => `${esc(c.m.nombre)} (${codigo(c.lider)}, ${c.d.nCr} de ${c.d.nEv})`).join(', ')}`);
    pie.innerHTML = t.join(' · ') || '<span class="gris">Ninguna materia deja de ser crítica respecto a la época anterior.</span>';
    pie.title = pie.textContent;
  }
  // fichas que caben
  const fig = document.getElementById('cr2-tjs');
  const W = fig.clientWidth, H = fig.clientHeight;
  const movil = W < 560;
  const gap = 8, pad = 10;
  const colsDe = (mw) => Math.max(1, Math.floor((W - 2 * pad + gap) / (mw + gap)));
  const cabe = (mw, h) => colsDe(mw) * Math.max(1, Math.floor((H - 2 * pad + gap) / (h + gap)));
  const MEDIDAS_TJ = { grande: [150, 114], media: [146, 84], mini: [138, 46] };
  // Fichas grandes del mayor tamaño que quepa (llenan el área; la línea crece con la ficha); si no caben, medianas o mínimas.
  const n = Math.max(1, L.cr.length);
  let mejor = null;
  for (let k = 1; k <= 12 && !movil; k++) {
    const w = (W - 2 * pad - (k - 1) * gap) / k;
    if (w < MEDIDAS_TJ.grande[0]) break;
    const filasK = Math.ceil(n / k);
    const h = Math.min((H - 2 * pad - (filasK - 1) * gap) / filasK, 200, w * 0.8);
    if (h < MEDIDAS_TJ.grande[1]) continue;
    const area = Math.min(w, 300) * h;
    if (!mejor || area >= mejor.area) mejor = { k, h: Math.floor(h), area };
  }
  let modo = 'grande';
  if (!movil && !mejor) modo = L.cr.length > cabe(...MEDIDAS_TJ.media) ? 'mini' : 'media';
  const [mw, alto0] = MEDIDAS_TJ[modo];
  const alto = modo === 'grande' && mejor ? mejor.h : alto0;
  const cols = movil ? Math.max(1, colsDe(150)) : mejor && modo === 'grande' ? mejor.k : colsDe(mw);
  const cap = movil ? Infinity : cols * Math.max(1, Math.floor((H - 2 * pad + gap) / (alto + gap)));
  const vis = L.cr.length > cap ? L.cr.slice(0, cap - 1) : L.cr;
  const resto = L.cr.slice(vis.length);
  fig.classList.toggle('desliza', movil);
  fig.innerHTML = `<div class="cr2-tj-grid ${modo}${modo === 'grande' && alto >= 150 ? ' xl' : ''}" style="grid-template-columns:repeat(${cols},minmax(0,1fr));grid-auto-rows:${alto}px">
    ${vis.map((c, i) => tarjetaB(C, c, i, modo)).join('')}
    ${resto.length ? `<div class="cr2-tj mas"><b>y ${resto.length} más</b><span>${resto.map((c) => esc(c.m.nombre)).join(', ')}</span></div>` : ''}
    ${!L.cr.length ? `<div class="cr2-tj vacia"><b>Ninguna</b><span>${L.evals.length ? `Ninguna de las ${L.evals.length} materias que se pueden juzgar cumple el criterio${anual ? ' este año' : ' la mitad de sus años'}.` : 'Ninguna materia de este conjunto tiene cifra de tres territorios o más.'}</span></div>` : ''}</div>`;
  fig.querySelectorAll('.cr2-tj[data-i]').forEach((n) => {
    const c = vis[+n.dataset.i];
    if (modo === 'grande') chispaB(n.querySelector('svg'), C, c, ep);
    n.addEventListener('pointermove', (ev) => tip(htmlTarjetaB(C, c), ev));
    n.addEventListener('pointerleave', () => tip(null));
    n.addEventListener('click', () => abrirMateria(c.m));
  });
}
function finRacha(C, c, largo = false) {
  const r = c.racha;
  if (!r) return '';
  if (r.a1 < c.m.ultEv) return `hasta ${r.a1}`;
  if (r.a1 >= C.a1 - 1) return largo ? `sigue en ${r.a1}` : 'sigue';
  return largo ? `hasta ${r.a1}, fin de la serie` : `hasta ${r.a1}`;
}
function tarjetaB(C, c, i, modo) {
  const col = colorB(C, c.lider), k = CRIT[E.bc];
  const anual = E.eg === 'anio';
  const med = anual ? k.medida : `media de ${c.n} año${c.n > 1 ? 's' : ''}`;
  return `<div class="cr2-tj" data-i="${i}" style="--c:${col}">
    <div class="t"><b title="${esc(c.m.nombre)}">${esc(c.m.nombre)}${c.m.procesado ? ' *' : ''}</b>${c.nueva ? '<span class="nueva">entra</span>' : ''}</div>
    <div class="p"><span class="cod" style="background:${col};color:${textoSobre(col)}">${codigo(c.lider)}</span><span class="pn">${esc(nombreT(c.lider))}</span></div>
    <div class="v"><span class="num">${k.f(c.v)}</span><span class="u">${esc(med)}</span></div>
    <div class="d">${c.racha ? `<span>desde ${c.racha.a0}</span><span class="d1"> · ${finRacha(C, c)}</span>` : ''}${c.est && E.estimado ? '<span class="est"> · estimada</span>' : ''}</div>
    ${modo === 'grande' ? '<svg class="sp"></svg>' : ''}</div>`;
}
function htmlTarjetaB(C, c) {
  const k = CRIT[E.bc], m = c.m, p = m.p;
  let t = `<b>${esc(m.nombre)}</b><br><span class="gris">${esc([p.nombre, p.detalle].filter(Boolean).join(' · '))}</span>`;
  t += `<br>${clave(colorB(C, c.lider), 'c')}${esc(nombreT(c.lider, false))} <span class="n">${k.f(c.v)}</span> <span class="gris">${k.medida}${c.n > 1 ? `, media de ${c.n} años` : ''}</span>`;
  if (c.racha) t += `<br><span class="gris">crítica desde ${c.racha.a0}, ${finRacha(C, c, true)} (${c.racha.os.length} años críticos${c.racha.n > 1 ? ` en ${c.racha.n} rachas` : ''}${c.racha.sinEval ? `, y ${c.racha.sinEval} sin juzgar dentro` : ''})</span>`;
  const nMin = d3.min(c.os, (o) => o.n);
  t += `<br><span class="gris">territorios con cifra: ${nMin}${c.os.length > 1 ? ' como mínimo' : ''}${nMin < 6 ? ' (pocos: la cuota puede medir la cobertura de la fuente)' : ''}</span>`;
  t += `<br><span class="gris">${m.crit.length} años críticos en total, de ${m.nEv} juzgados · ${esc(listasTexto(m))}</span>`;
  if (c.est) t += '<br><span class="gris">cifra del primero estimada por la base</span>';
  return `${t}<br><span class="gris">${MAT.has(m.id) ? 'pulsa para ver su historia (parte A)' : 'pulsa para abrir su ficha de producto'}</span>`;
}
// Línea de la medida desde 1850 con el corte y la época; debajo, los años críticos en el color de su primer productor.
function chispaB(svgEl, C, c, ep) {
  if (!svgEl) return;
  const w = svgEl.clientWidth || 160, h = svgEl.clientHeight || 26;
  const s = d3.select(svgEl).attr('viewBox', `0 0 ${w} ${h}`);
  const k = CRIT[E.bc];
  const grande = h >= 40;
  const x = d3.scaleLinear([1850, C.a1], [1, w - 1]);
  const yBanda = grande ? h - 15 : h - 3;
  const y = d3.scaleLinear([0, k.max], [yBanda - 3, grande ? 4 : 1]);
  const a1 = E.eg === 'anio' ? ep : Math.min(ep + 9, C.a1);
  s.append('rect').attr('x', x(ep - 0.5)).attr('width', Math.max(2, x(a1 + 0.5) - x(ep - 0.5))).attr('y', 0).attr('height', yBanda + 3).attr('fill', '#efe9dc');
  s.append('line').attr('x1', 0).attr('x2', w).attr('y1', y(E.bcorte)).attr('y2', y(E.bcorte)).attr('stroke', '#a9a296').attr('stroke-dasharray', '2 2');
  const datos = c.m.ev.map((q, i) => ({ a: 1850 + i, v: q ? k.v(q.o) : null }));
  s.append('path').datum(datos).attr('d', d3.line().defined((d) => d.v != null).x((d) => x(d.a)).y((d) => y(d.v)))
    .attr('fill', 'none').attr('stroke', TINTA).attr('stroke-width', grande ? 1.5 : 1.2).attr('stroke-linejoin', 'round');
  const bw = Math.max(1, x(1851) - x(1850));
  for (const o of c.m.crit) s.append('rect').attr('x', x(o.a) - bw / 2).attr('width', bw).attr('y', yBanda).attr('height', 3).attr('fill', colorB(C, o.lider));
  if (grande) {
    const t = (xx, tx, anc) => s.append('text').attr('x', xx).attr('y', h - 2).attr('text-anchor', anc).attr('font-size', 9.5)
      .style('font-family', 'var(--mono)').attr('fill', GRIS).text(tx);
    t(0, '1850', 'start'); t(w, String(C.a1), 'end');
    rotulo(s, 1, y(E.bcorte) - 3, `corte: ${E.bc === 'hhi' ? miles(E.bcorte) : `${Math.round(E.bcorte * 100)} %`}`, 'start', false, 9.5);
  }
}

// ───────── 6 bis. Mapa en el tiempo ─────────
// Mapa del mundo (d3 2D, equal earth) año a año: cada territorio se colorea según cuántas materias concentra ese año con
// el criterio elegido y lleva encima los pictogramas de esas materias. Las entidades históricas se dibujan sobre su país de
// hoy («ancla») con contorno de trazos. Rampa de un tono (arena → tierra), para que los pictogramas, con el color de su
// familia, se lean encima.
const RAMPA_MAPA = ['#ece3d0', '#d9c6a2', '#bfa16e', '#987a49', '#6b5531'];
const CLASES_MAPA = [[1, 1, '1'], [2, 2, '2'], [3, 4, '3-4'], [5, 7, '5-7'], [8, Infinity, '8+']];
const BASE_MAPA = '#e9e6df';
const claseMapa = (n) => CLASES_MAPA.findIndex(([a, b]) => n >= a && n <= b);
const anclaDe = (id) => { const t = E.I.terr.get(id); return !t || t.tipo === 'pais' ? id : (t.ancla || id); };
function criticasAnio(C, a) {
  const por = new Map();
  let nEv = 0;
  for (const m of C.mats.filter(enConjunto)) {
    const x = m.ev[a - 1850];
    if (!x) continue;
    nEv++;
    if (!x.si) continue;
    const id = x.o.lider;
    if (!por.has(id)) por.set(id, []);
    por.get(id).push({ m, o: x.o, v: valorB(x.o), est: x.o.filas[0]?.e === 'e', racha: m.rachas.find((r) => r.a0 <= a && r.a1 >= a) });
  }
  for (const l of por.values()) l.sort((p, q) => q.o.top1 - p.o.top1);
  return { por, nEv, n: d3.sum([...por.values()], (l) => l.length) };
}
async function vistaMapa(el, turno) {
  const B = await datosB(el, turno);
  if (!B) return;
  const C = calcularB();
  conjuntoB(C);
  const geo = await geoMundo();
  if (!vigente(turno)) return;
  if (E.my == null || E.my > C.a1 || E.my < 1850) E.my = C.a1;
  cabecera('Materiales críticos · mapa en el tiempo', 'Dónde estaban los críticos de cada año',
    `Criterio: ${esc(textoCriterio())}. Color: cuántas concentra; encima, cuáles.`);
  // lista al lado o debajo: la disposición que deje el mapa más grande (el mapa sin la Antártida es unas 2,1 veces más
  // ancho que alto)
  const W = el.clientWidth, Hb = el.clientHeight - 70 - 50;
  const lado = W >= 940 && Math.min((W - 300) / 2.1, Hb) > Math.min(W / 2.1, Hb - 76);
  el.innerHTML = `<div class="cr2-llena"><div class="cr2-mapa-cab" id="cr2-mcab"></div>
    <div class="cr2-mapa-cuerpo${lado ? ' lado' : ''}"><div class="cr2-fig" id="cr2-mapa"></div><div class="cr2-mapa-lista" id="cr2-mlista"></div></div>
    <div class="cr2-barra-anios"><button id="cr2-play" title="Reproducir">▶</button><span class="a" id="cr2-a">${E.my}</span>
      <span class="ext">1850</span><div class="cr2-rango"><svg id="cr2-chispa"></svg>
      <input type="range" id="cr2-r" min="1850" max="${C.a1}" step="1" value="${E.my}" aria-label="Año"></div><span class="ext">${C.a1}</span></div></div>`;
  // en el móvil el mapa ocupa lo que pide su anchura y el resto es para la lista, con nombres
  if (W < 560) {
    const cu = el.querySelector('.cr2-mapa-cuerpo');
    cu.classList.add('movil');
    cu.style.gridTemplateRows = `${Math.round(W / 2.1) + 18}px minmax(0, 1fr)`;
  }
  // el número de críticas cada año, sobre la barra (para ver hacia dónde ir)
  const serie = d3.range(1850, C.a1 + 1).map((a) => criticasAnio(C, a).n);
  const ch = el.querySelector('#cr2-chispa');
  const cw = ch.clientWidth, chh = ch.clientHeight;
  const sx = d3.scaleLinear([1850, C.a1], [8, cw - 8]), sy = d3.scaleLinear([0, d3.max(serie) || 1], [chh - 1, 2]);
  const sv = d3.select(ch).attr('viewBox', `0 0 ${cw} ${chh}`);
  sv.append('path').datum(serie).attr('d', d3.area().x((_, i) => sx(1850 + i)).y0(chh - 1).y1((v) => sy(v)).curve(d3.curveStepAfter)).attr('fill', '#cfc6b4');
  E.chispaMarca = sv.append('line').attr('y1', 0).attr('y2', chh).attr('stroke', TINTA).attr('stroke-width', 1.5);
  ch.insertAdjacentHTML('beforeend', '<title>Número de materias críticas cada año</title>');
  // primero la cabecera y la lista (su alto decide el del mapa); luego el mapa
  E.mapaUpdB = null;
  fijarAnioMapa(C, E.my, sx);
  mapaCriticos(el.querySelector('#cr2-mapa'), C, geo);
  const r = el.querySelector('#cr2-r');
  r.addEventListener('input', () => fijarAnioMapa(C, +r.value, sx));
  el.querySelector('#cr2-play').addEventListener('click', () => {
    if (E.play) return pararPlay();
    if (E.my >= C.a1) fijarAnioMapa(C, 1850, sx);
    document.getElementById('cr2-play').textContent = '❚❚';
    E.play = setInterval(() => { if (E.my >= C.a1) pararPlay(); else fijarAnioMapa(C, E.my + 1, sx); }, 260);
  });
  fijarAnioMapa(C, E.my, sx);
  pieB('Cada año con el criterio de las opciones; un territorio cuenta las materias en que es el primer productor y la materia es crítica. Las entidades históricas (URSS, India británica…) no se reparten: se dibujan sobre su país de hoy, con trazos. Pasa el ratón para ver cuáles.');
}
function fijarAnioMapa(C, a, sx) {
  a = clamp(Math.round(a), 1850, C.a1);
  E.my = a;
  guardar('my', a);
  const r = document.getElementById('cr2-r');
  if (r && +r.value !== a) r.value = a;
  const t = document.getElementById('cr2-a');
  if (t) t.textContent = a;
  E.chispaMarca?.attr('x1', sx(a)).attr('x2', sx(a));
  const D = criticasAnio(C, a);
  E.mapaUpdB?.(a, D);
  // cabecera
  const cab = document.getElementById('cr2-mcab');
  if (cab) {
    cab.innerHTML = `<div class="cr2-ep-n"><b>${D.n}</b><span>de ${D.nEv}</span></div>
      <div class="cr2-ep-t"><p><b>${a}</b> · ${D.n ? `${D.n === 1 ? 'una materia crítica' : `${D.n} materias críticas`}` : 'ninguna materia crítica'} de las ${D.nEv} que se pueden juzgar${D.por.size ? `, en ${D.por.size} territorio${D.por.size > 1 ? 's' : ''}` : ''}.</p>
      <div class="cr2-ley-mapa"><span class="k">materias:</span>${CLASES_MAPA.map(([, , t], i) => `<span class="k"><i style="background:${RAMPA_MAPA[i]}"></i>${t}</span>`).join('')}
      <span class="k"><i style="background:${BASE_MAPA}"></i>ninguna</span><span class="k"><i class="disc"></i>histórica, sobre su país de hoy</span>
      <span class="k">${iconoSVG('copper', { px: 13 })}${iconoSVG('fos:oil', { px: 13 })}${iconoSVG('phosphate', { px: 13 })} cada materia</span></div></div>`;
  }
  // lista por territorio
  const lis = document.getElementById('cr2-mlista');
  if (lis) {
    const orden = [...D.por.entries()].sort((p, q) => q[1].length - p[1].length || p[0].localeCompare(q[0]));
    const lado = lis.parentElement.classList.contains('lado') || lis.parentElement.classList.contains('movil');
    const k = CRIT[E.bc];
    lis.innerHTML = orden.length ? orden.map(([id, l]) => `<div class="cr2-ml" title="${esc(`${nombreT(id, false)}: ${l.map((it) => it.m.nombre).join(', ')}`)}">
        <div class="c"><i style="background:${RAMPA_MAPA[claseMapa(l.length)]}"></i><b>${esc(nombreT(id))}</b>${esHistorica(id) ? '<span class="hist">hist.</span>' : ''}<span class="n">${l.length}</span></div>
        <div class="ics">${l.map((it) => `<span class="mi">${iconoSVG(it.m.nodo, { px: lado ? 15 : 14 })}${lado ? `${esc(it.m.nombre)} <em>${k.f(it.v)}</em>` : ''}</span>`).join('')}</div></div>`).join('')
      : `<p class="gris">Ninguna materia cumple el criterio en ${a}.</p>`;
  }
}
function htmlPaisMapa(id, l, a) {
  const k = CRIT[E.bc];
  let h = `<b>${esc(nombreT(id, false))}</b> · ${a}`;
  if (esHistorica(id)) h += `<br><span class="gris">entidad histórica, dibujada sobre ${esc(nombreT(anclaDe(id), false))}</span>`;
  h += `<br>${l.length === 1 ? 'una materia crítica' : `${l.length} materias críticas`} por este territorio (${k.medida}):`;
  return h + l.map((it) => `<br>${iconoSVG(it.m.nodo, { px: 13 })} ${esc(it.m.nombre)} <span class="n">${k.f(it.v)}</span>${it.racha ? ` <span class="gris">desde ${it.racha.a0}</span>` : ''}${it.est ? ' <span class="gris">· cifra estimada</span>' : ''}`).join('');
}
function mapaCriticos(fig, C, geo) {
  fig.innerHTML = '';
  const W = Math.max(240, fig.clientWidth), H = Math.max(140, fig.clientHeight);
  const svg = lienzo(fig, W, H);
  svg.append('defs').append('pattern').attr('id', 'cr2-raya').attr('patternUnits', 'userSpaceOnUse').attr('width', 4).attr('height', 4)
    .attr('patternTransform', 'rotate(45)').append('rect').attr('width', 1.6).attr('height', 4).attr('fill', '#fff').attr('opacity', 0.75);
  // encaje a las tierras sin la Antártida (no tiene extracción en las bases): el mapa gana tamaño
  const tierras = { type: 'FeatureCollection', features: geo.fc.features.filter((f) => f.iso3 !== 'ATA') };
  const proj = d3.geoEqualEarth().fitExtent([[8, 8], [W - 8, H - 8]], tierras);
  const path = d3.geoPath(proj);
  const paths = svg.append('g').selectAll('path').data(tierras.features).join('path').attr('d', path).attr('fill', BASE_MAPA)
    .attr('stroke', '#fff').attr('stroke-width', 0.5);
  const gHist = svg.append('g').attr('pointer-events', 'none');
  const gIco = svg.append('g');
  const r = clamp(Math.min(W / 120, H / 60), 5.5, 11);
  const posDe = (id) => {
    const iso = anclaDe(id), f = geo.porIso.get(iso);
    const ll = f ? centroidePrincipal(f) : PUNTOS_EXTRA[iso];
    return ll ? proj(ll) : null;
  };
  E.mapaUpdB = (a, D) => {
    const porIso = new Map();
    for (const [id, l] of D.por) porIso.set(anclaDe(id), { id, l });
    paths.attr('fill', (f) => { const q = porIso.get(f.iso3); return q ? RAMPA_MAPA[claseMapa(q.l.length)] : BASE_MAPA; })
      .on('pointermove', (ev, f) => {
        const q = porIso.get(f.iso3);
        tip(q ? htmlPaisMapa(q.id, q.l, a) : `<b>${esc(E.I.terr.get(f.iso3)?.nombre || f.properties?.name || '')}</b><br><span class="gris">ninguna materia crítica en ${a}</span>`, ev);
      })
      .on('pointerleave', () => tip(null));
    gHist.selectAll('*').remove();
    for (const id of D.por.keys()) {
      if (!esHistorica(id)) continue;
      const f = geo.porIso.get(anclaDe(id));
      if (f) gHist.append('path').attr('d', path(f)).attr('fill', 'none').attr('stroke', TINTA).attr('stroke-width', 1.3).attr('stroke-dasharray', '4 3');
    }
    gIco.selectAll('*').remove();
    const cajas = [];
    const d = 2 * r + 2;
    for (const [id, l] of [...D.por.entries()].sort((p, q) => q[1].length - p[1].length)) {
      const p = posDe(id);
      if (!p) continue;
      const max = 12, vis = l.length > max ? l.slice(0, max - 1) : l, mas = l.length - vis.length;
      const k = vis.length + (mas ? 1 : 0);
      const cols = k <= 3 ? k : k <= 6 ? 3 : 4, filas = Math.ceil(k / cols);
      const bw = Math.max(cols * d, 34), bh = filas * d + 12;
      const cand = [[0, 0], [0, -bh * 0.75], [0, bh * 0.75], [-bw * 0.9, 0], [bw * 0.9, 0], [-bw, -bh * 0.8], [bw, -bh * 0.8],
        [-bw, bh * 0.8], [bw, bh * 0.8], [0, -bh * 1.5], [0, bh * 1.5], [-bw * 1.8, 0], [bw * 1.8, 0]];
      let sitio = null;
      for (const [dx, dy] of cand) {
        const b = { x0: p[0] + dx - bw / 2, y0: p[1] + dy - bh / 2, x1: p[0] + dx + bw / 2, y1: p[1] + dy + bh / 2 };
        if (b.x0 < 2 || b.x1 > W - 2 || b.y0 < 2 || b.y1 > H - 2) continue;
        if (cajas.some((c) => !(b.x1 < c.x0 || b.x0 > c.x1 || b.y1 < c.y0 || b.y0 > c.y1))) continue;
        sitio = { b, dx, dy };
        break;
      }
      if (!sitio) {
        const x0 = clamp(p[0] - bw / 2, 2, W - 2 - bw), y0 = clamp(p[1] - bh / 2, 2, H - 2 - bh);
        sitio = { b: { x0, y0, x1: x0 + bw, y1: y0 + bh }, dx: 0, dy: 0 };
      }
      cajas.push(sitio.b);
      const { b } = sitio, cx = (b.x0 + b.x1) / 2;
      const g = gIco.append('g').style('cursor', 'default');
      if (sitio.dx || sitio.dy) {
        g.append('line').attr('x1', p[0]).attr('y1', p[1]).attr('x2', cx).attr('y2', (b.y0 + b.y1) / 2).attr('stroke', GRIS).attr('stroke-width', 0.8);
        g.append('circle').attr('cx', p[0]).attr('cy', p[1]).attr('r', 2).attr('fill', TINTA);
      }
      rotulo(g, cx, b.y0 + 9, `${codigo(id)} ${l.length}`, 'middle', true, 10).style('font-family', 'var(--mono)');
      const x0 = cx - (cols * d) / 2;
      vis.forEach((it, i) => {
        const gi = g.append('g').attr('transform', `translate(${x0 + d / 2 + (i % cols) * d},${b.y0 + 12 + d / 2 + Math.floor(i / cols) * d})`);
        pintarFicha(gi, claveIcono(it.m.nodo), HEX.claro[familiaDe(it.m.nodo)] || GRIS, r, { estimado: it.est && E.estimado, raya: 'cr2-raya' });
      });
      if (mas) {
        rotulo(g, x0 + d / 2 + (vis.length % cols) * d, b.y0 + 12 + d / 2 + Math.floor(vis.length / cols) * d + 3.5, `+${mas}`, 'middle', true, 10);
      }
      g.append('rect').attr('x', b.x0).attr('y', b.y0).attr('width', bw).attr('height', bh).attr('fill', 'transparent')
        .on('pointermove', (ev) => tip(htmlPaisMapa(id, l, a), ev)).on('pointerleave', () => tip(null));
    }
  };
}

// ───────── 7. Entradas y salidas, año a año ─────────
async function vistaCrono(el, turno) {
  const B = await datosB(el, turno);
  if (!B) return;
  const C = calcularB();
  const { todas, criticas } = conjuntoB(C);
  const filas = ordenarB(criticas);
  cabecera('Materiales críticos · entradas y salidas', 'Cuándo entra y cuándo sale cada materia',
    `Criterio: ${esc(textoCriterio())}. Arriba, cuántas cada año; abajo, sus rachas.`);
  const presentes = new Set(filas.flatMap((m) => m.crit.map((o) => o.lider)));
  el.innerHTML = `<div class="cr2-llena">${leyendaPaises(C, presentes, `<span class="k"><i class="l" style="background:${LINEA_B}"></i>juzgada, no crítica</span>
    ${E.estimado ? '<span class="k"><i style="background:#8d96a0;opacity:.45"></i>pálido: estimada o sin juzgar</span>' : ''}`)}
    <div class="cr2-crono-arriba" id="cr2-arriba"></div><div class="cr2-fig" id="cr2-fig"></div></div>`;
  const arr = el.querySelector('#cr2-arriba');
  const fig = el.querySelector('#cr2-fig');
  const Htot = arr.clientHeight + fig.clientHeight;
  const hA = Math.round(clamp(Htot * 0.23, 96, 180));
  arr.style.height = `${hA}px`;
  const W = arr.clientWidth;
  const movil = W < 560;
  const lblW = movil ? 96 : clamp(Math.round(W * 0.12), 122, 160), mgR = movil ? 10 : 84;
  const x = d3.scaleLinear([1850 - 0.5, C.a1 + 0.5], [lblW, W - mgR]);
  const anios = d3.range(1850, C.a1 + 1);
  // arriba: número de materias críticas por año, apiladas por primer productor, y número de materias juzgadas
  const claves = [...C.col.keys(), 'otros'];
  const cuentas = anios.map((a) => {
    const r = { a, ev: 0, otros: 0 };
    for (const k of C.col.keys()) r[k] = 0;
    for (const m of todas) {
      const q = m.ev[a - 1850];
      if (!q) continue;
      r.ev++;
      if (q.si) r[C.col.has(q.o.lider) ? q.o.lider : 'otros']++;
    }
    return r;
  });
  const svgA = lienzo(arr, W, hA);
  const yA = d3.scaleLinear([0, d3.max(cuentas, (r) => r.ev) || 1], [hA - 20, 22]).nice(3);
  tituloPanel(svgA, lblW, 11, movil ? 'Críticas (área) y juzgadas (línea)' : 'Materias críticas por año y primer productor (área); materias juzgadas (línea)');
  rejillaY(svgA, yA, yA.ticks(3), lblW, W - mgR, (t) => t);
  const pila = d3.stack().keys(claves)(cuentas);
  for (const capa of pila) {
    svgA.append('path').datum(capa).attr('d', d3.area().x((d) => x(d.data.a)).y0((d) => yA(d[0])).y1((d) => yA(d[1])).curve(d3.curveStepAfter))
      .attr('fill', capa.key === 'otros' ? OTROS : C.col.get(capa.key)).attr('stroke', 'none');
  }
  svgA.append('path').datum(cuentas).attr('d', d3.line().x((d) => x(d.a)).y((d) => yA(d.ev)).curve(d3.curveStepAfter))
    .attr('fill', 'none').attr('stroke', TINTA).attr('stroke-width', 1.4);
  const u = cuentas[cuentas.length - 1];
  if (!movil) {
    const items = separar([{ y: yA(u.ev), t: `${u.ev} juzgadas` }, { y: yA(d3.sum(claves, (k) => u[k])), t: `${d3.sum(claves, (k) => u[k])} críticas`, g: true }], 13, 14, hA - 20);
    for (const it of items) rotulo(svgA, W - mgR + 6, it.y + 4, it.t, 'start', !it.g, 10.5);
  }
  ejeX(svgA, x, hA - 16);
  const x11 = x(2011);
  svgA.append('line').attr('x1', x11).attr('x2', x11).attr('y1', 22).attr('y2', hA - 20).attr('stroke', TINTA).attr('stroke-dasharray', '3 3').attr('stroke-width', 0.8);
  rotulo(svgA, x11 - 4, 32, '1.ª lista UE, 2011', 'end', false, 10);
  capaHover(svgA, x, 22, hA - 20, 1850, C.a1, (a) => {
    const r = cuentas[a - 1850];
    const lin = claves.filter((k) => r[k]).sort((p, q) => r[q] - r[p]).map((k) => `<br>${clave(k === 'otros' ? OTROS : C.col.get(k), 'c')}${k === 'otros' ? 'otros' : esc(nombreT(k))} <span class="n">${r[k]}</span>`).join('');
    return `<b>${a}</b><br><span class="n">${d3.sum(claves, (k) => r[k])}</span> críticas de <span class="n">${r.ev}</span> que se pueden juzgar${lin}`;
  });
  // abajo: una fila por materia
  const Hf = fig.clientHeight;
  const ejeH = 20;
  const rh = clamp(Math.floor((Hf - 6 - ejeH) / Math.max(1, filas.length)), 8, 22);
  const alto = 6 + filas.length * rh + ejeH;
  if (alto > Hf + 1) fig.classList.add('desliza');
  const svg = lienzo(fig, W, Math.max(Hf, alto));
  const fs = Math.min(rh >= 14 ? 11.5 : rh >= 11 ? 10.5 : 9.5, rh + 0.5);
  const yFin = 6 + filas.length * rh;
  for (const a of d3.range(1850, C.a1 + 1, 25)) svg.append('line').attr('x1', x(a)).attr('x2', x(a)).attr('y1', 4).attr('y2', yFin).attr('stroke', '#efebe3');
  svg.append('line').attr('x1', x11).attr('x2', x11).attr('y1', 4).attr('y2', yFin).attr('stroke', TINTA).attr('stroke-dasharray', '3 3').attr('stroke-width', 0.8);
  const bh = Math.max(3, rh - (rh > 10 ? 4 : 2));
  filas.forEach((m, r) => {
    const y0 = 6 + r * rh, ym = y0 + rh / 2;
    const t = svg.append('text').attr('x', lblW - 6).attr('y', ym + fs * 0.36).attr('text-anchor', 'end').attr('font-size', fs)
      .style('font-family', 'var(--sans)').attr('fill', TINTA).style('cursor', 'pointer').text(`${m.nombre}${m.procesado ? ' *' : ''}`);
    recortar(t, lblW - 10);
    t.on('pointermove', (ev) => tip(htmlMatB(m), ev)).on('pointerleave', () => tip(null)).on('click', () => abrirMateria(m));
    // años juzgados: trazo fino
    for (const tr of tramosDe(m.ev.map((q, i) => ({ a: 1850 + i, q })), (d) => !!d.q)) {
      svg.append('line').attr('x1', x(tr.a0 - 0.5)).attr('x2', x(tr.a1 + 0.5)).attr('y1', ym).attr('y2', ym).attr('stroke', LINEA_B).attr('stroke-width', rh > 10 ? 2 : 1.4);
    }
    const ocup = [];
    m.rachas.forEach((rc, j) => {
      const c = colorB(C, rc.lider);
      const xa = x(rc.a0 - 0.5), xb = x(rc.a1 + 0.5);
      svg.append('rect').attr('x', xa).attr('width', Math.max(1.5, xb - xa)).attr('y', ym - bh / 2).attr('height', bh).attr('rx', Math.min(2, bh / 3)).attr('fill', c);
      let palidos = 0;
      if (E.estimado) {
        for (let a = rc.a0; a <= rc.a1; a++) {
          const q = m.ev[a - 1850];
          if (!q || q.o.filas[0]?.e === 'e') {
            palidos++;
            svg.append('rect').attr('x', x(a - 0.5)).attr('width', Math.max(1, x(a + 0.5) - x(a - 0.5))).attr('y', ym - bh / 2).attr('height', bh).attr('fill', '#fff').attr('opacity', 0.55);
          }
        }
      }
      const tintaDentro = palidos * 2 >= rc.a1 - rc.a0 + 1 ? TINTA : textoSobre(c);
      if (rh < 11) return;
      // «USA 1913-56»: el año final con dos cifras si es del mismo siglo
      const mismoSiglo = Math.floor(rc.a0 / 100) === Math.floor(rc.a1 / 100);
      const txt = `${codigo(rc.lider)} ${rc.a0}${rc.a1 > rc.a0 ? `-${mismoSiglo ? String(rc.a1).slice(2) : rc.a1}` : ''}`;
      const sig = m.rachas[j + 1];
      const lim = sig ? x(sig.a0 - 0.5) - 4 : W - 4;
      const tx = svg.append('text').attr('y', ym + 3.6).attr('font-size', 10).attr('font-weight', 600).style('font-family', 'var(--mono)').attr('pointer-events', 'none').text(txt);
      const tw = tx.node().getComputedTextLength();
      if (tw + 6 <= xb - xa) tx.attr('x', (xa + xb) / 2).attr('text-anchor', 'middle').attr('fill', tintaDentro);
      else if (xb + 4 + tw <= lim && !ocup.some(([p, q]) => xb + 4 < q && xb + 4 + tw > p)) { tx.attr('x', xb + 4).attr('fill', TINTA); ocup.push([xb + 4, xb + 4 + tw]); }
      else tx.remove();
    });
  });
  ejeX(svg, x, yFin + 3);
  svg.append('rect').attr('x', lblW).attr('y', 6).attr('width', W - mgR - lblW + (movil ? 0 : mgR - 4)).attr('height', filas.length * rh).attr('fill', 'transparent').style('cursor', 'pointer')
    .on('pointermove', (ev) => {
      const [mx, my] = d3.pointer(ev);
      const m = filas[Math.floor((my - 6) / rh)];
      const a = clamp(Math.round(x.invert(mx)), 1850, C.a1);
      if (!m) return tip(null);
      tip(htmlAnioB(C, m, a), ev);
    })
    .on('pointerleave', () => tip(null))
    .on('click', (ev) => { const m = filas[Math.floor((d3.pointer(ev)[1] - 6) / rh)]; if (m) abrirMateria(m); });
  pieB(`Barra: años críticos seguidos con el mismo primer productor (código y años). Trazos: primera lista de la UE (2011).${todas.length - criticas.length ? ` ${todas.length - criticas.length} materias nunca críticas: en las opciones.` : ''}`);
}
function htmlAnioB(C, m, a) {
  const k = CRIT[E.bc], q = m.ev[a - 1850];
  let t = `<b>${esc(m.nombre)} · ${a}</b>`;
  if (!q) return `${t}<br><span class="gris">${motivoSinJuzgar(m, a, a)}</span>`;
  const o = q.o;
  t += `<br>${q.si ? '<b>crítica</b>' : 'no crítica'} <span class="gris">·</span> ${k.medida} <span class="n">${k.f(k.v(o))}</span>`;
  t += `<br>${clave(colorB(C, o.lider), 'c')}1.º ${esc(nombreT(o.lider, false))} <span class="n">${pct(o.top1)}</span>`;
  if (E.bc === 't3') t += `<br><span class="gris">tres primeros: ${o.filas.slice(0, 3).map((f) => esc(nombreT(f.id))).join(', ')}</span>`;
  const rc = m.rachas.find((r) => r.a0 <= a && r.a1 >= a);
  if (rc) t += `<br><span class="gris">racha ${rc.a0}-${rc.a1} con ${esc(nombreT(rc.lider))}</span>`;
  t += `<br><span class="gris">${o.n} territorios con cifra · ${pct0(o.est)} del total estimado por la base</span>`;
  if (o.filas[0]?.e === 'e') t += '<br><span class="gris">cifra del primero estimada por la base</span>';
  return t;
}

// ───────── 8. El criterio y lo que deja fuera ─────────
// Lo que el criterio no ve, con la literatura (solo afirmaciones verificadas del documento de trabajo, 06-08). En esta vista
// la cita va corta; las referencias completas están en las opciones.
const CORTA = {
  ue2024: 'Reglamento UE 2024/1252', ec2020: 'Comisión Europea 2020', ec2010: 'Comisión Europea 2010', nrc2008: 'NRC 2008',
  iea2025: 'AIE 2025', iea2022id: 'AIE 2022', us2018: 'EE. UU. 2018', mudd2024: 'Mudd et al. 2024',
};
const citaC = (k, loc) => `<span class="cita">(${CORTA[k] || REF[k][0]}${loc ? `, ${loc}` : ''})</span>`;
const FUERA = [
  ['Importancia económica', () => `La UE pide además 2,8 en importancia económica ${citaC('ue2024', 'art. 4.2')}; el helio salió de
    su lista de 2020 por perderla, aunque su concentración seguía preocupando ${citaC('ec2020', 'p. 3')}.`],
  ['Sustitución', () => `Lo más crítico es lo «difficult to substitute for» ${citaC('nrc2008', 'cap. 4, p. 119')}. Las baterías de
    litio-ferrofosfato pasaron de menos del 10 % a casi la mitad del mercado de coches eléctricos (2020-2024) y desplazaron a las
    de níquel ${citaC('iea2025', 'p. 211')}.`],
  ['Reciclaje', () => `El riesgo de suministro de la UE incluye la tasa de reciclaje al final de la vida útil
    ${citaC('ue2024', 'anexo II')}; estas series cuentan solo la producción primaria.`],
  ['Gobernanza y política del productor', () => `La UE pondera la concentración por la gobernanza del proveedor y sus
    restricciones a la exportación ${citaC('ue2024', 'anexo II')}; Indonesia prohíbe exportar mineral de níquel desde 2020
    ${citaC('iea2022id')}.`],
  ['Quién mira', () => `EE. UU. dejó fuera en 2018 el cobre o el molibdeno: «the U.S. is not highly reliant on imports for these
    minerals» ${citaC('us2018', 'p. 23296')}. Aquí se mira el total mundial.`],
  ['Propiedad', () => `Mide dónde se extrae, no de quién es la mina: Indonesia refina casi el 45 % del níquel, pero sus empresas
    poseen solo el 10 % ${citaC('iea2025', 'pp. 30-31')}.`],
  ['Transformación', () => `El refino está más concentrado que la minería: los tres primeros países dan el 86 % frente al 77 %
    (minerales energéticos clave, 2024) ${citaC('iea2025', 'pp. 6-7')}.`],
  ['El umbral', () => `Los de la primera lista europea se fijaron «pragmatically» ${citaC('ec2010', 'p. 32')}; fijarlo es «the most
    subjective stage» ${citaC('mudd2024', 'p. 27')}. Cambia criterio y corte en las opciones.`],
];
async function vistaCriterio(el, turno) {
  const B = await datosB(el, turno);
  if (!B) return;
  const C = calcularB();
  const { todas, evaluables, criticas } = conjuntoB(C);
  const nAnios = d3.sum(evaluables, (m) => m.nEv), nCrit = d3.sum(evaluables, (m) => m.crit.length);
  cabecera('Materiales críticos · el criterio', 'Un criterio fijo: la concentración del suministro',
    'Lo único que estas series permiten medir: de dónde sale el umbral, qué mide y qué deja fuera.');
  const iD = C.decs.length - 1, d0 = C.decs[iD];
  const ambos = [], soloConc = [], soloLista = [];
  for (const m of todas) {
    const d = m.dec[iD], enUE = CRITICA_UE.has(m.id), c = d?.st === 'pleno';
    if (c && enUE) ambos.push(m); else if (c) soloConc.push(m); else if (enUE && d?.nEv) soloLista.push(m);
  }
  const chips = (ms) => (ms.length ? ms.sort((p, q) => p.nombre.localeCompare(q.nombre, 'es')).map((m) => {
    const d = m.dec[iD];
    return `<span class="cr2-mchip"${d.lider ? ` style="--c:${colorB(C, d.lider)}"` : ''}>${esc(m.nombre)}${d.lider ? ` <i>${codigo(d.lider)}</i>` : ''}</span>`;
  }).join('') : '<span class="gris">ninguna</span>');
  const W = el.clientWidth;
  const origen = {
    u65: `Es la referencia de diversificación de la Ley de Materias Primas Críticas para 2030: ningún tercer país por encima del 65 %
      del consumo anual de la Unión de cada materia estratégica ${citaC('ue2024', 'art. 5.1.b')}. Aquí se aplica al total mundial; no
      es la definición legal de crítica ${citaC('ue2024', 'art. 4.2')}.`,
    t3: `La AIE mide la concentración con la cuota media de los tres primeros países ${citaC('iea2025', 'p. 7')}; el corte es del visor.`,
    hhi: `El HHI entra en la lista de EE. UU. de 2018 ${citaC('us2018', 'p. 23295')} y en el riesgo de suministro de la UE
      ${citaC('ue2024', 'anexo II')}. <b>La UE no fija umbral de HHI</b>: el corte es del visor.`,
  }[E.bc];
  el.innerHTML = `<div class="cr2-crit ${W >= 600 ? 'lado' : ''}">
    <section class="cr2-crit-a">
      <p class="cr2-formula">crítica en el año <i>t</i> ⇔ ${formulaCriterio()} (con tres territorios o más y sin total parcial)</p>
      <p>${origen} <b>${evaluables.length}</b> de ${todas.length} materias tienen algún año juzgable: <b>${miles(nAnios)}</b>
      materia-años juzgados, <b>${miles(nCrit)}</b> críticos.</p>
    </section>
    <section class="cr2-crit-b">
      <h3>Lo que deja fuera</h3>
      <ul class="cr2-fuera">${FUERA.map(([t, f]) => `<li><b>${t}.</b> ${f()}</li>`).join('')}</ul>
    </section>
    <section class="cr2-crit-g" id="cr2-sens"></section>
    <section class="cr2-crit-c">
      <h3>${d0}-${C.a1}: este criterio frente a la lista de la UE</h3>
      ${W >= 1000 ? `<div class="cr2-hoy">
        <div><span class="cr2-hoy-t">en las dos · ${ambos.length}</span>${chips(ambos)}</div>
        <div><span class="cr2-hoy-t">solo por concentración · ${soloConc.length}</span>${chips(soloConc)}</div>
        <div><span class="cr2-hoy-t">solo en la lista · ${soloLista.length}</span>${chips(soloLista)}</div>
      </div>` : `<p>${[[ambos, 'en las dos'], [soloConc, 'solo críticas por concentración'], [soloLista, 'solo en la lista']].map(([ms, t]) =>
        `<span class="cr2-hoyn" title="${esc(ms.map((m) => m.nombre).sort((p, q) => p.localeCompare(q, 'es')).join(', ') || 'ninguna')}"><b>${ms.length}</b> ${t}</span>`).join(' · ')}
        <span class="gris">(pasa el ratón)</span></p>`}
    </section></div>`;
  sensibilidadB(el.querySelector('#cr2-sens'), C, todas);
  pieB('Lista de la UE: anexo II del Reglamento (UE) 2024/1252; crítica en el decenio: la mitad o más de sus años juzgados. Referencias, en las opciones.');
}
// Cómo cambia la historia con el criterio: parte de las materias juzgadas que sería crítica cada año con cada criterio y corte.
// Solo si queda sitio (pantallas altas); el criterio elegido va en trazo grueso.
function sensibilidadB(el, C, todas) {
  if (!el) return;
  const H = el.clientHeight, W = el.clientWidth;
  if (H < 170 || W < 520) { el.remove(); return; }
  const VAR = [
    ['u65', 0.65, 'un territorio > 65 %', TINTA],
    // dos familias de un tono (azul: tres primeros; naranja: HHI), más oscuro cuanto más estricto; validadas con dataviz
    ['t3', 0.9, 'tres primeros ≥ 90 %', '#1b64be'], ['t3', 0.75, 'tres primeros ≥ 75 %', '#7fb2ef'],
    ['hhi', 5000, 'HHI ≥ 5 000', '#8f3a0a'], ['hhi', 3334, 'HHI ≥ 3 334', '#d9581a'], ['hhi', 2500, 'HHI ≥ 2 500', '#f29a5c'],
  ];
  const pasa = (o, [k, c]) => (k === 'u65' ? o.top1 > c : k === 't3' ? o.top3 >= c : o.hhi >= c);
  const anios = d3.range(1850, C.a1 + 1);
  const series = VAR.map((v) => ({ v, d: anios.map((a) => {
    let n = 0, s = 0;
    for (const m of todas) { const q = m.ev[a - 1850]; if (!q) continue; n++; if (pasa(q.o, v)) s++; }
    return { a, v: n >= 10 ? s / n : null, n, s };
  }) }));
  el.innerHTML = `<h3>Cómo cambia la historia con el criterio <span class="gris">· parte de las materias juzgadas que sería crítica
    cada año (desde que hay diez o más); trazo grueso: el criterio elegido</span></h3><div class="cr2-sens-fig"></div>`;
  const fig = el.querySelector('.cr2-sens-fig');
  const w = fig.clientWidth, h = fig.clientHeight;
  const svg = lienzo(fig, w, h);
  const mg = { l: 48, r: 150, t: 8, b: 20 };
  const x = d3.scaleLinear([1850, C.a1], [mg.l, w - mg.r]);
  const y = d3.scaleLinear([0, d3.max(series, (s) => d3.max(s.d, (d) => d.v)) || 1], [h - mg.b, mg.t]).nice(4);
  rejillaY(svg, y, y.ticks(4), mg.l, w - mg.r, (t) => `${Math.round(t * 100)} %`);
  ejeX(svg, x, h - mg.b + 3);
  const fin = [];
  for (const s of [...series].reverse()) {
    const actual = s.v[0] === E.bc && s.v[1] === E.bcorte;
    svg.append('path').datum(s.d).attr('d', d3.line().defined((d) => d.v != null).x((d) => x(d.a)).y((d) => y(d.v)))
      .attr('fill', 'none').attr('stroke', s.v[3]).attr('stroke-width', actual ? 2.4 : 1.3).attr('stroke-linejoin', 'round');
    const u = [...s.d].reverse().find((d) => d.v != null);
    if (u) fin.push({ y: y(u.v), t: s.v[2], c: s.v[3], fuerte: actual });
  }
  separar(fin, 12, mg.t + 4, h - mg.b);
  for (const f of fin) {
    svg.append('line').attr('x1', w - mg.r + 2).attr('x2', w - mg.r + 10).attr('y1', f.y).attr('y2', f.y).attr('stroke', f.c).attr('stroke-width', 2.5);
    rotulo(svg, w - mg.r + 13, f.y + 4, f.t, 'start', f.fuerte, 10.5);
  }
  capaHover(svg, x, mg.t, h - mg.b, 1850, C.a1, (a) => `<b>${a}</b>${series.map((s) => {
    const d = s.d[a - 1850];
    return `<br>${clave(s.v[3])}${s.v[2]} <span class="n">${d.v != null ? `${d.s} de ${d.n}` : '—'}</span>`;
  }).join('')}<br><span class="gris">materias críticas de las que se pueden juzgar (con diez o más)</span>`);
}
