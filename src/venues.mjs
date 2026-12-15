import {translate} from './content.mjs';

// Campus codes and venue IDs are stable across translations and semester updates.
const sports = {
  track:'田径|田徑|Running|陸上|육상|Laufen|Athlétisme|Atletica',
  gym:'健身|健身|Fitness|筋トレ|근력 운동|Fitness|Musculation|Palestra',
  basketball:'篮球|籃球|Basketball|バスケットボール|농구|Basketball|Basket-ball|Pallacanestro',
  badminton:'羽毛球|羽球|Badminton|バドミントン|배드민턴|Badminton|Badminton|Badminton',
  football:'足球|足球|Football|サッカー|축구|Fußball|Football|Calcio',
  tennis:'网球|網球|Tennis|テニス|테니스|Tennis|Tennis|Tennis',
  volleyball:'排球|排球|Volleyball|バレーボール|배구|Volleyball|Volley-ball|Pallavolo',
  table:'乒乓球|桌球|Table tennis|卓球|탁구|Tischtennis|Tennis de table|Tennistavolo',
  golf:'高尔夫|高爾夫|Golf|ゴルフ|골프|Golf|Golf|Golf'
};
const names = {
  track:'田径场|田徑場|Running track|陸上競技場|육상 경기장|Laufbahn|Piste d’athlétisme|Pista di atletica',
  basketball:'篮球场|籃球場|Basketball courts|バスケットコート|농구장|Basketballplätze|Terrains de basket|Campi da basket',
  volleyball:'排球场|排球場|Volleyball courts|バレーコート|배구장|Volleyballplätze|Terrains de volley|Campi da pallavolo',
  tennis:'网球场|網球場|Tennis courts|テニスコート|테니스장|Tennisplätze|Courts de tennis|Campi da tennis',
  badminton:'羽毛球馆|羽球館|Badminton hall|バドミントン館|배드민턴장|Badmintonhalle|Salle de badminton|Palazzetto di badminton',
  table:'乒乓球馆|桌球館|Table tennis hall|卓球場|탁구장|Tischtennishalle|Salle de tennis de table|Sala da tennistavolo',
  spTrack:'一·二九田径场|一·二九田徑場|Dec. 9 Running Track|一・二九陸上競技場|12월 9일 육상 경기장|Laufbahn 9. Dezember|Piste du 9 Décembre|Pista 9 Dicembre',
  spBasket:'一·二九篮球场|一·二九籃球場|Dec. 9 Basketball Courts|一・二九バスケットコート|12월 9일 농구장|Basketballplätze 9. Dezember|Terrains de basket du 9 Décembre|Campi da basket 9 Dicembre',
  aixiaoFootball:'爱校路足球场|愛校路足球場|Aixiao Road Football Pitch|愛校路サッカー場|아이샤오루 축구장|Fußballplatz Aixiao-Straße|Terrain de football d’Aixiao|Campo da calcio di via Aixiao',
  aixiaoTennis:'爱校路网球场|愛校路網球場|Aixiao Road Tennis Courts|愛校路テニスコート|아이샤오루 테니스장|Tennisplätze Aixiao-Straße|Courts de tennis d’Aixiao|Campi da tennis di via Aixiao',
  southTennis:'南大道网球场|南大道網球場|South Avenue Tennis Courts|南大道テニスコート|난다다오 테니스장|Tennisplätze Südallee|Courts de l’avenue Sud|Campi da tennis del viale Sud',
  southFootball:'南校区足球场|南校區足球場|South Campus Football Pitch|南キャンパスサッカー場|남캠퍼스 축구장|Fußballplatz Campus Süd|Terrain de football du campus sud|Campo da calcio del campus sud',
  cage:'彰武校区笼式足球场|彰武校區籠式足球場|Zhangwu Enclosed Football Pitch|彰武キャンパス囲い付きサッカー場|장우 캠퍼스 펜스 축구장|Kleinfeld mit Bande in Zhangwu|Terrain de foot clos de Zhangwu|Campo da calcio recintato di Zhangwu',
  zwCourt:'彰武校区篮球场|彰武校區籃球場|Zhangwu Basketball Courts|彰武キャンパスバスケットコート|장우 캠퍼스 농구장|Basketballplätze Zhangwu|Terrains de basket de Zhangwu|Campi da basket di Zhangwu',
  zwGym:'彰武校区健身房|彰武校區健身房|Zhangwu Gym|彰武キャンパスジム|장우 캠퍼스 헬스장|Fitnessraum Zhangwu|Salle de sport de Zhangwu|Palestra di Zhangwu',
  spTable:'乒乓房|桌球室|Table tennis room|卓球室|탁구실|Tischtennisraum|Salle de ping-pong|Sala da ping-pong',
  climb:'攀岩馆（羽毛球、健身区）|攀岩館（羽球、健身區）|Climbing Hall, badminton & fitness areas|クライミング館（バドミントン・筋トレ）|클라이밍관 배드민턴장 및 헬스장|Kletterhalle, Badminton und Fitness|Salle d’escalade, badminton et musculation|Palestra di arrampicata, badminton e fitness',
  natural:'体育中心天然草坪田径场|體育中心天然草坪田徑場|Sports Center Track, natural grass|体育センター天然芝陸上競技場|체육센터 천연 잔디 육상장|Sportzentrum, Laufbahn am Naturrasen|Piste du centre sportif, gazon naturel|Pista del centro sportivo, erba naturale',
  artificial:'人工草坪田径场|人工草坪田徑場|Running Track, artificial turf|人工芝陸上競技場|인조 잔디 육상장|Laufbahn am Kunstrasen|Piste sur gazon synthétique|Pista con prato sintetico',
  golf:'高尔夫练习场|高爾夫練習場|Golf driving range|ゴルフ練習場|골프 연습장|Golfübungsplatz|Practice de golf|Campo pratica da golf',
  corridor:'体育中心二楼走廊健身区域|體育中心二樓走廊健身區域|Sports Center Fitness Zone, 2F corridor|体育センター2階廊下トレーニングエリア|체육센터 2층 복도 운동 구역|Fitnessbereich im Flur des Sportzentrums, 2. Ebene|Espace fitness du couloir, niveau 2 du centre sportif|Area fitness del corridoio al livello 2 del centro sportivo',
  jdBadminton:'体育中心羽毛球馆|體育中心羽球館|Sports Center Badminton Hall|体育センターバドミントン館|체육센터 배드민턴장|Badmintonhalle im Sportzentrum|Salle de badminton du centre sportif|Badminton al centro sportivo',
  jdTable:'体育中心乒乓房|體育中心桌球室|Sports Center Table Tennis Room|体育センター卓球室|체육센터 탁구장|Tischtennisraum im Sportzentrum|Salle de ping-pong du centre sportif|Tennistavolo al centro sportivo',
  jdBasket:'体育中心篮球馆|體育中心籃球館|Sports Center Basketball Hall|体育センターバスケットボール館|체육센터 실내 농구장|Basketballhalle im Sportzentrum|Salle de basket du centre sportif|Basket al centro sportivo',
  jdGym:'体育中心健身房|體育中心健身房|Sports Center Gym|体育センタージム|체육센터 헬스장|Fitnessraum im Sportzentrum|Salle de musculation du centre sportif|Palestra del centro sportivo'
};
// PE Department, first semester of 2026–27. Times are local HHMM. null means closed.
// id, name, sport(s), indoor, weekdays, optional weekend override
const rows = [
  ['sp-track','spTrack','track',false,'0600-2200'],
  ['jd-gym','jdGym','gym',true,'0900-2200'],
  ['hb-basketball','basketball','basketball',false,'0800-2000'],
  ['hx-badminton','badminton','badminton',true,'0800-2100'],
  ['sp-basketball','spBasket','basketball',false,'0630-2200'],
  ['sp-aixiao-football','aixiaoFootball','football',false,'0800-2200'],
  ['sp-aixiao-tennis','aixiaoTennis','tennis',false,'0800-2200'],
  ['sp-south-tennis','southTennis','tennis',false,'0800-2100','0900-2100'],
  ['sp-south-football','southFootball','football',false,'0800-1900'],
  ['sp-zw-football','cage','football',false,'0800-1800'],
  ['sp-zw-basketball','zwCourt','basketball',false,'0800-2030'],
  ['sp-zw-gym','zwGym','gym',true,'0900-2200'],
  ['sp-table','spTable','table',true,'0800-2100','0900-2100'],
  ['sp-climb','climb','badminton gym',true,'0800-2100','0900-2100'],
  ['jd-track','natural','track',false,'1700-2200'],
  ['jd-turf','artificial','track',false,'0630-2200'],
  ['jd-basketball','basketball','basketball',false,'0700-2200'],
  ['jd-tennis','tennis','tennis',false,'0800-2200'],
  ['jd-volleyball','volleyball','volleyball',false,'0800-2200'],
  ['jd-golf','golf','golf',false,'0800-1700'],
  ['jd-corridor','corridor','gym',true,'0800-2100'],
  ['jd-badminton','jdBadminton','badminton',true,'0800-2100'],
  ['jd-table','jdTable','table',true,'0800-2100'],
  ['jd-hall','jdBasket','basketball',true,null,'0800-2100'],
  ['hx-track','track','track',false,'0630-2130'],
  ['hx-basketball','basketball','basketball',false,'0800-2000'],
  ['hx-volleyball','volleyball','volleyball',false,'0800-2000'],
  ['hx-tennis','tennis','tennis',false,'0800-2000'],
  ['hx-table','table','table',true,'0800-2100']
];
export function facilities(i) {
  const activities = Object.fromEntries(Object.entries(sports).map(([k,row]) => [k,translate(row,i)]));
  const venues = rows.map(([id,name,types,indoor,week,weekend = week]) => ({
    id:'venue-'+id, campus:id.split('-')[0], title:translate(names[name],i),
    types:types.split(' '), indoor, week, weekend
  }));
  return {activities, venues};
}
