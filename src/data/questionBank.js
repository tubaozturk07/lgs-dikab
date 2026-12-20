import kader from './questions/kader.js';
import yasalar from './questions/yasalar.js';
import irade from './questions/irade.js';
import tevekkul from './questions/tevekkul.js';
import ecelOmur from './questions/ecel-omur.js';
import rizik from './questions/rizik.js';
import zekat from './questions/zekat.js';
import sadaka from './questions/sadaka.js';
import infak from './questions/infak.js';
import nisap from './questions/nisap.js';
import fitre from './questions/fitre.js';
import dinBireyToplum from './questions/din-birey-toplum.js';
import zaruratIHamse from './questions/zarurat-i-hamse.js';
import asrYusuf from './questions/asr-yusuf.js';
import emin from './questions/emin.js';
import istisare from './questions/istisare.js';
import merhametAdalet from './questions/merhamet-adalet.js';
import cesaretDeger from './questions/cesaret-deger.js';
import vahiyKaynaklar from './questions/vahiy-kaynaklar.js';
import kuranKonulari from './questions/kuran-konulari.js';
import kuranOzellikleri from './questions/kuran-ozellikleri.js';
import kissa from './questions/kissa.js';

export const QUESTIONS_BY_CONCEPT = {
  kader,
  yasalar,
  irade,
  tevekkul,
  'ecel-omur': ecelOmur,
  rizik,
  zekat,
  sadaka,
  infak,
  nisap,
  fitre,
  'din-birey-toplum': dinBireyToplum,
  'zarurat-i-hamse': zaruratIHamse,
  'asr-yusuf': asrYusuf,
  emin,
  istisare,
  'merhamet-adalet': merhametAdalet,
  'cesaret-deger': cesaretDeger,
  'vahiy-kaynaklar': vahiyKaynaklar,
  'kuran-konulari': kuranKonulari,
  'kuran-ozellikleri': kuranOzellikleri,
  kissa
};

export const ALL_QUESTIONS = Object.values(QUESTIONS_BY_CONCEPT).flat();
