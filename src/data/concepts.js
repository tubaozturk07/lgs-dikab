export const UNITS = [
  { id: 1, title: 'Kader İnancı', shortTitle: '1. Ünite', color: '#0f766e', accent: '#ccfbf1' },
  { id: 2, title: 'Zekât ve Sadaka', shortTitle: '2. Ünite', color: '#b45309', accent: '#fef3c7' },
  { id: 3, title: 'Din ve Hayat', shortTitle: '3. Ünite', color: '#4338ca', accent: '#e0e7ff' },
  { id: 4, title: 'Hz. Muhammed’in Örnekliği', shortTitle: '4. Ünite', color: '#be123c', accent: '#ffe4e6' },
  { id: 5, title: 'Kur’an-ı Kerim ve Özellikleri', shortTitle: '5. Ünite', color: '#0369a1', accent: '#e0f2fe' }
];

export const CONCEPTS = [
  // 1. ÜNİTE: KADER İNANCI
  {
    id: 'kader',
    unitId: 1,
    term: 'Kader ve Kaza',
    subtitle: 'Ölçü, plan ve gerçekleşme',
    definition:
      'Kader; Allah’ın (c.c.) sonsuz ilmi ve kudretiyle evrende olmuş ve olacak her şeyi bir ölçü, düzen ve plan içinde takdir etmesidir. Kaza ise kaderde takdir edilen olayların yeri ve zamanı geldiğinde Allah’ın (c.c.) yaratmasıyla gerçekleşmesidir.',
    keyPoints: [
      'Kader sözlükte "ölçü, düzen, plan, güç yetirmek" anlamlarına gelir.',
      'Kaza sözlükte "hükmetmek, emretmek, yerine getirmek" anlamlarına gelir.',
      'Kader bir plan ve bilgi boyutunu; kaza ise bu planın fiilen gerçekleşmesini ifade eder.',
      'Kader ve kaza inancı İslam’ın iman esaslarındandır ve evrendeki her şeyin başıboş olmadığını öğretir.'
    ],
    reference: 'Kamer suresi, 49. ayet: "Biz her şeyi bir ölçüye göre yarattık."'
  },
  {
    id: 'yasalar',
    unitId: 1,
    term: 'Evrendeki Yasalar (Sünnetullah)',
    subtitle: 'Fiziksel, biyolojik ve toplumsal yasalar',
    definition:
      'Allah’ın (c.c.) evreni bir düzen içinde yönetmek için koyduğu değişmez yasalara sünnetullah (âdetullah) denir. Bu yasalar fiziksel, biyolojik ve toplumsal yasalar olmak üzere üç ana başlıkta incelenir.',
    keyPoints: [
      'Fiziksel yasalar madde ve enerjinin oluşumu, hareketi ve değişimiyle ilgilidir (yer çekimi, suyun kaldırma kuvveti, mevsimler).',
      'Biyolojik yasalar canlıların yapısı, üremesi, beslenmesi ve yaşam koşullarıyla ilgilidir.',
      'Toplumsal yasalar toplumların sağlıklı biçimde varlığını sürdürmesini sağlayan adalet, eşitlik, dürüstlük ve dayanışma gibi ilkelerdir.',
      'Bu yasalar evrenseldir; zaman ve mekâna göre değişmez ve deney/gözlemle incelenebilir.'
    ],
    reference: 'Fâtır suresi, 43. ayet: "Allah’ın yasasında hiçbir değişme bulamazsın."'
  },
  {
    id: 'irade',
    unitId: 1,
    term: 'İrade ve Sorumluluk',
    subtitle: 'Küllî irade, cüz’î irade ve seçimlerimiz',
    definition:
      'İrade, bir şeyi yapıp yapmama konusunda karar verebilme gücüdür. Allah’ın sınırsız ve mutlak iradesine küllî irade; insana verilen sınırlı seçme ve tercih etme gücüne ise cüz’î irade denir. İnsan cüz’î iradesiyle yaptığı tercihlerden sorumludur.',
    keyPoints: [
      'Küllî irade yalnızca Allah’a (c.c.) aittir; cinsiyetimiz, ailemiz, doğum yerimiz ve ten rengimiz küllî irade kapsamındadır.',
      'Cüz’î irade insanın kendi tercih alanıdır; ders çalışmak, doğruyu söylemek, iyilik veya kötülük seçmek gibi eylemler buraya girer.',
      'Akıl ve irade sahibi olmak insanı diğer varlıklardan ayırır ve sorumluluğun temel şartıdır.',
      '"Kaderimde ne varsa o olur" diyerek tembellik göstermek veya suçu kadere atmak yanlış kader anlayışıdır.'
    ],
    reference: 'İnsan suresi, 3. ayet: "Şüphesiz biz ona doğru yolu gösterdik; ister şükredici olsun ister nankör."'
  },
  {
    id: 'tevekkul',
    unitId: 1,
    term: 'Tevekkül',
    subtitle: 'Tedbir al, gayret et, Allah’a güven',
    definition:
      'Tevekkül; bir işin gerçekleşmesi için insanın üzerine düşen tüm tedbirleri aldıktan, gerekli çabayı gösterdikten sonra sonucu Allah’tan (c.c.) bekleyip O’na güvenmesidir.',
    keyPoints: [
      'Tevekkül asla tembellik, tedbirsizlik veya işi şansa bırakmak değildir.',
      'Önce çalışmak ve önlem almak, ardından dua edip Allah’a dayanmak doğru tevekkül sırasıdır.',
      'Çiftçinin tarlayı sürüp suladıktan sonra bol ürün için Allah’a dua etmesi en yaygın tevekkül örneğidir.',
      'Tevekkül insana huzur verir, kaygıyı azaltır ve başarısızlık karşısında pes etmemeyi öğretir.'
    ],
    reference: 'Âl-i İmrân suresi, 159. ayet: "Kararını verdiğin zaman artık Allah’a tevekkül et (dayanıp güven)."'
  },
  {
    id: 'ecel-omur',
    unitId: 1,
    term: 'Ömür ve Ecel',
    subtitle: 'Yaşam süresi ve hayatın sonu',
    definition:
      'Ömür, insanın doğumundan ölümüne kadar geçen zaman dilimidir. Ecel ise Allah’ın (c.c.) takdir ettiği bu yaşam süresinin sona erdiği andır. Her canlının belirlenmiş bir ömrü ve eceli vardır.',
    keyPoints: [
      'Ömür dünya hayatının tamamını, ecel ise bu hayatın bittiği kesin anı ifade eder.',
      'Sağlıklı yaşamak, trafik kurallarına uymak ve tehlikelerden kaçınmak insanın sorumluluğudur.',
      'Eceli yalnızca Allah (c.c.) bilir; ne öne alınabilir ne de ertelenebilir.',
      'Ömür ve ecel bilinci, insanın zamanını verimli ve iyilik yolunda değerlendirmesini sağlar.'
    ],
    reference: 'A’râf suresi, 34. ayet: "Her ümmetin bir eceli vardır. Ecelleri geldiğinde ne bir an erteleyebilirler ne de öne alabilirler."'
  },
  {
    id: 'rizik',
    unitId: 1,
    term: 'Rızık, Emek ve Başarı',
    subtitle: 'Helal kazanç ve çalışmanın değeri',
    definition:
      'Rızık, Allah’ın (c.c.) tüm canlıların yaşamlarını sürdürebilmesi için verdiği maddi ve manevi her türlü nimettir. İslam, rızkı ararken emek vermeyi, helal yoldan kazanmayı ve çalışkan olmayı emreder.',
    keyPoints: [
      'Rızık sadece yiyecek ve içecek değildir; sağlık, bilgi, hava, su, aile ve barınma da rızıktır.',
      'İnsanın rızkına ulaşması için çaba göstermesi (emek) gerekir.',
      'Rızkı veren Allah’tır (er-Rezzâk); ancak haksız kazanç, hile ve israftan kaçınmak kulun görevidir.',
      'Başarı ve başarısızlıkta da insanın çalışma, planlama ve doğru yöntem kullanma sorumluluğu vardır.'
    ],
    reference: 'Necm suresi, 39. ayet: "İnsan için ancak çalıştığının karşılığı vardır."'
  },

  // 2. ÜNİTE: ZEKÂT VE SADAKA
  {
    id: 'zekat',
    unitId: 2,
    term: 'Zekât',
    subtitle: 'Farz olan malî ibadet',
    definition:
      'Zekât; dinen zengin sayılan (nisap miktarı mala sahip) Müslümanların, yılda bir kez mallarının belirli bir oranını Allah rızası için Kur’an’da belirtilen ihtiyaç sahiplerine vermesidir.',
    keyPoints: [
      'Akıllı, ergenlik çağına girmiş, özgür ve nisap miktarı mala sahip Müslümanlara farzdır.',
      'Malın üzerinden bir kamerî yıl (havelân-ı havel) geçmesi gerekir.',
      'Altın, gümüş, para ve ticaret mallarının zekât oranı 1/40 (%2,5)’tir.',
      'Tevbe suresi 60. ayette zekâtın verileceği 8 sınıf belirtilmiştir; bakmakla yükümlü olunan yakınlara (anne, baba, eş, çocuk, torun) zekât verilmez.'
    ],
    reference: 'Bakara suresi, 43. ayet: "Namazı dosdoğru kılın, zekâtı verin..."'
  },
  {
    id: 'sadaka',
    unitId: 2,
    term: 'Sadaka ve Sadaka-i Cariye',
    subtitle: 'Gönüllü iyilik ve kalıcı hayır',
    definition:
      'Sadaka; bir Müslümanın Allah rızası için yaptığı her türlü maddi ve manevi iyiliktir. Sadaka-i cariye ise insan öldükten sonra da sevabı devam eden kalıcı hayır işleridir.',
    keyPoints: [
      'Sadaka vermek için zengin olmak gerekmez; güler yüz, güzel söz ve birine yol göstermek de sadakadır.',
      'Miktarı, zamanı ve verileceği yer konusunda zekât gibi katı sınırlar yoktur.',
      'Okul, çeşme, cami, hastane yaptırmak, ağaç dikmek, faydalı eser bırakmak ve hayırlı evlat yetiştirmek sadaka-i cariyedir.',
      'Sadaka verirken gösterişten (riyadan) ve başa kakmaktan kaçınmak gerekir.'
    ],
    reference: 'Hadis-i Şerif: "Güler yüzle kardeşini karşılaman da bir sadakadır."'
  },
  {
    id: 'infak',
    unitId: 2,
    term: 'İnfak',
    subtitle: 'Allah rızası için harcamak',
    definition:
      'İnfak; Müslümanın Allah’ın (c.c.) rızasını kazanmak amacıyla sahip olduğu mal ve imkânlardan ihtiyaç sahipleri ve hayır işleri için harcama yapmasıdır.',
    keyPoints: [
      'İnfak zekât ve sadakayı da kapsayan daha geniş bir kavramdır.',
      'İnsanı cimrilik, bencillik ve dünya malına aşırı bağlılıktan korur.',
      'Yardımlaşma ve dayanışma kültürünü canlı tutarak toplumsal barışı güçlendirir.',
      'İnfak edilen malın temiz, helal ve kişinin kendi sevdiği şeylerden olması değerini artırır.'
    ],
    reference: 'Âl-i İmrân suresi, 92. ayet: "Sevdiğiniz şeylerden Allah yolunda harcamadıkça iyiliğe asla erişemezsiniz."'
  },
  {
    id: 'nisap',
    unitId: 2,
    term: 'Nisap Miktarı',
    subtitle: 'Dinen zenginlik ölçüsü',
    definition:
      'Nisap; temel ihtiyaçlar ve borçlar dışında bir Müslümanın dinen zengin sayılıp zekât vermekle ve kurban kesmekle yükümlü olması için belirlenen asgari mal miktarıdır.',
    keyPoints: [
      'Altında nisap ölçüsü yaklaşık 80,18 gram (85 gram) altındır.',
      'Gümüşte nisap ölçüsü yaklaşık 561 gram (595 gram) gümüştür.',
      'Nakit para ve ticaret malları altın değerine göre hesaplanır.',
      'Oturulan ev, binek araç, ev eşyaları ve meslek aletleri (aslî ihtiyaçlar) nisap hesabına dâhil edilmez.'
    ],
    reference: 'Zekât oranı mal türüne göre değişir: para/altın 1/40, toprak ürünleri 1/10 (sulamasız) veya 1/20 (sulamalı).'
  },
  {
    id: 'fitre',
    unitId: 2,
    term: 'Fitre (Sadaka-i Fıtır)',
    subtitle: 'Ramazan’a özgü şükür ve dayanışma sadakası',
    definition:
      'Fitre (sadaka-i fıtır); Ramazan ayında, temel ihtiyaçları dışında nisap miktarı mala sahip Müslümanların, kendileri ve bakmakla yükümlü oldukları kişiler için bayram namazından önce ihtiyaç sahiplerine verdikleri vacip bir sadakadır.',
    keyPoints: [
      'Verilmesi vacip bir ibadettir ve Ramazan ayına özgüdür.',
      'Ölçüsü bir kişinin bir günlük normal yiyecek ihtiyacı kadardır.',
      'Bayram namazından önce verilmesi gerekir; böylece yoksullar da bayram sevincine ortak olur.',
      'Ailedeki her birey için ayrı ayrı hesaplanır.'
    ],
    reference: 'Fitre, oruç tutanların eksiklerini tamamlama ve toplumsal dayanışmayı artırma amacı taşır.'
  },

  // 3. ÜNİTE: DİN VE HAYAT
  {
    id: 'din-birey-toplum',
    unitId: 3,
    term: 'Din, Birey ve Toplum',
    subtitle: 'Anlam arayışı ve toplumsal huzur',
    definition:
      'Din; akıl sahibi insanları kendi özgür iradeleriyle iyiliğe ve mutluluğa yönlendiren ilahî kurallar bütünüdür. Bireye hayatın anlamını kazandırırken toplumda adalet, güven, kardeşlik ve huzurun oluşmasını sağlar.',
    keyPoints: [
      'İnsanın doğasında inanma ve yüce bir varlığa sığınma duygusu (fıtrat) vardır.',
      'Din bireyin umudunu güçlendirir, zorluklar karşısında sabır ve dayanıklılık kazandırır.',
      'Toplumsal açıdan hak, hukuk, merhamet, dayanışma ve yardımlaşmayı teşvik eder.',
      'Cami, cuma ve bayram namazları, zekât ve sadaka gibi ibadetler toplumsal birlikteliği pekiştirir.'
    ],
    reference: 'Rûm suresi, 30. ayet: "Yüzünü dosdoğru dine, Allah’ın insanları yarattığı fıtrata çevir."'
  },
  {
    id: 'zarurat-i-hamse',
    unitId: 3,
    term: 'Dinin Temel Gayesi (Zarûrat-ı Hamse)',
    subtitle: 'Beş temel değerin korunması',
    definition:
      'İslam dininin bireyin ve toplumun huzurunu sağlamak için korumayı hedeflediği beş temel değer vardır: canın, aklın, malın, neslin ve dinin korunması. Bunlara Zarûrat-ı Hamse denir.',
    keyPoints: [
      'Canın korunması: İnsan hayatının kutsal sayılması, haksız öldürmenin ve zarar vermenin yasaklanması.',
      'Aklın korunması: Alkollü içki ve uyuşturucu gibi aklı örten maddelerin haram kılınması.',
      'Malın korunması: Hırsızlık, gasp, rüşvet, kumar ve faizin yasaklanıp helal kazancın korunması.',
      'Neslin ve dinin korunması: Aile kurumunun ve sağlığın gözetilmesi; inanç özgürlüğü ile doğru dini bilginin korunması.'
    ],
    reference: 'Mâide suresi, 32. ayet: "Kim bir insanı yaşatırsa bütün insanları yaşatmış gibi olur."'
  },
  {
    id: 'asr-yusuf',
    unitId: 3,
    term: 'Asr Suresi ve Hz. Yusuf Kıssası',
    subtitle: 'Zaman, iman, salih amel, sabır ve iffet',
    definition:
      'Asr suresi insanın zarardan kurtulması için dört temel ilkeyi (iman, salih amel, hakkı ve sabrı tavsiye) öğretir. Hz. Yusuf kıssası ise sabır, iffet, affedicilik, dürüstlük ve Allah’a güvenin en güzel örneklerini sunar.',
    keyPoints: [
      'Asr "zaman, çağ" anlamına gelir ve zamanın insan için en değerli sermaye olduğunu vurgular.',
      'Kurtuluşun dört şartı: iman etmek, salih amel işlemek, hakkı ve sabrı birbirine tavsiye etmektir.',
      'Hz. Yusuf (a.s.) kardeşlerinin kıskançlığına ve haksız hapse rağmen sabretmiş ve iffetini korumuştur.',
      'Mısır’da yetki sahibi olduğunda adaletli ve güvenilir yönetim sergilemiş, kardeşlerini affetmiştir.'
    ],
    reference: 'Asr suresi: "Asra yemin olsun ki insan gerçekten ziyandadır. Ancak iman edip salih amel işleyenler..."'
  },

  // 4. ÜNİTE: HZ. MUHAMMED'İN ÖRNEKLİĞİ
  {
    id: 'emin',
    unitId: 4,
    term: 'Doğruluk ve Güvenilirlik (el-Emîn)',
    subtitle: 'Sözde, davranışta ve emanette dürüstlük',
    definition:
      'Hz. Muhammed (s.a.v.) peygamberliğinden önce de sonra da dürüstlüğü, sözünde durması ve emanetlere sahip çıkması sebebiyle toplumda "Muhammedü’l-Emîn" (güvenilir Muhammed) olarak tanınmıştır.',
    keyPoints: [
      'Sıdk doğruluk, emanet ise güvenilir olmak demektir; ikisi de peygamberlerin temel sıfatlarındandır.',
      'Mekkeliler ona düşmanlık ettikleri dönemlerde bile değerli eşyalarını ona emanet etmişlerdir.',
      'Şaka yaparken dahi yalan söylemekten kaçınmış, verilen sözlerin tutulmasını emretmiştir.',
      'Hicret gecesinde bile emanetlerin sahiplerine iadesi için Hz. Ali’yi (r.a.) geride bırakmıştır.'
    ],
    reference: 'Hadis-i Şerif: "Bizi aldatan bizden değildir."'
  },
  {
    id: 'istisare',
    unitId: 4,
    term: 'İstişare (Danışma)',
    subtitle: 'Ortak akıl ve bilgiye değer verme',
    definition:
      'İstişare; önemli bir konuda karar vermeden önce bilgili, tecrübeli ve güvenilir kimselerin görüşlerine başvurmak, fikir alışverişinde bulunmaktır.',
    keyPoints: [
      'Hz. Muhammed (s.a.v.) vahiy dışındaki toplumsal ve savaşla ilgili işlerde sahabeleriyle istişare ederdi.',
      'Hendek Savaşı’nda Selman-ı Fârisî’nin hendek kazma önerisini kabul etmesi ünlü bir örnektir.',
      'Uhud ve Bedir savaşları öncesinde de ashabın fikirlerini dinlemiştir.',
      'İstişare hata payını azaltır, birlik ve beraberliği güçlendirir ve karşıdaki kişiye değer verildiğini gösterir.'
    ],
    reference: 'Şûrâ suresi, 38. ayet: "Onların işleri aralarında danışma (istişare) iledir."'
  },
  {
    id: 'merhamet-adalet',
    unitId: 4,
    term: 'Merhamet, Affedicilik ve Adalet',
    subtitle: 'Şefkatli kalp ve hakkı gözetme',
    definition:
      'Hz. Muhammed (s.a.v.) tüm insanlara, çocuklara, yaşlılara, hayvanlara ve doğaya karşı merhametli; kin gütmeyen ve affedici; insanlar arasında ayrım yapmadan hakkı gözeten adaletli bir önderdir.',
    keyPoints: [
      'Kur’an-ı Kerim’de "âlemlere rahmet" olarak nitelendirilmiştir.',
      'Mekke’nin fethi sırasında kendisine yıllarca zulmedenleri bile affetmiştir.',
      'Tâif’te taşlanmasına rağmen halkı için beddua değil hidayet duası etmiştir.',
      'Adalet konusunda akrabalık, zenginlik veya makama göre ayrıcalık tanımamış; işçinin ücretinin teri kurumadan verilmesini öğütlemiştir.'
    ],
    reference: 'Enbiyâ suresi, 107. ayet: "Biz seni ancak âlemlere rahmet olarak gönderdik."'
  },
  {
    id: 'cesaret-deger',
    unitId: 4,
    term: 'Cesaret, Kararlılık ve İnsana Değer',
    subtitle: 'Davasında sebat ve eşit insan onuru',
    definition:
      'Hz. Muhammed (s.a.v.) tevhid mücadelesinde baskı, boykot ve tehditler karşısında cesaret ve kararlılık göstermiştir. Irk, cinsiyet, zenginlik veya statü gözetmeden her insana değer vermiştir.',
    keyPoints: [
      'Müşriklerin mal, mülk ve liderlik tekliflerine karşı davasından asla vazgeçmemiştir.',
      'Hicret yolculuğunda Sevr Mağarası’nda Hz. Ebu Bekir’i "Üzülme, Allah bizimledir" sözüyle teselli etmiştir.',
      'Kadınların, çocukların, kölelerin, kimsesizlerin ve farklı inançtan insanların haklarını gözetmiştir.',
      'Veda Hutbesi’nde üstünlüğün ırkta değil takvada olduğunu ilan ederek evrensel insan haklarını vurgulamıştır.'
    ],
    reference: 'Veda Hutbesi: "Arab’ın Arap olmayana üstünlüğü yoktur; üstünlük ancak takva iledir."'
  },

  // 5. ÜNİTE: KUR'AN-I KERİM VE ÖZELLİKLERİ
  {
    id: 'vahiy-kaynaklar',
    unitId: 5,
    term: 'Vahiy ve İslam’ın Temel Kaynakları',
    subtitle: 'Kur’an-ı Kerim ve Sünnet',
    definition:
      'Vahiy, Allah’ın (c.c.) peygamberleri aracılığıyla insanlara gönderdiği ilahî bilgi ve mesajlardır. İslam dininin iki temel kaynağı Allah’ın kelamı olan Kur’an-ı Kerim ve Hz. Muhammed’in (s.a.v.) sünnetidir.',
    keyPoints: [
      'Vahiy meleği Cebrail (a.s.) aracılığıyla Hz. Muhammed’e (s.a.v.) 23 yılda indirilmiştir.',
      'Kur’an-ı Kerim ilk ve en güvenilir ana kaynaktır; ayet ve surelerden oluşur.',
      'Sünnet, Peygamberimizin söz, fiil ve onaylarını ifade eder; Kur’an’ı açıklar ve uygulamalı olarak gösterir.',
      'İlk inen ayetler Alak suresinin ilk beş ayetidir (610 yılı, Kadir Gecesi, Hira Mağarası).'
    ],
    reference: 'Nahl suresi, 44. ayet: "İnsanlara kendilerine indirileni açıklaman için sana bu Zikr’i (Kur’an’ı) indirdik."'
  },
  {
    id: 'kuran-konulari',
    unitId: 5,
    term: 'Kur’an-ı Kerim’in Ana Konuları',
    subtitle: 'İnanç, ibadet, ahlak, kıssa ve muamelat',
    definition:
      'Kur’an-ı Kerim insanın hem dünya hem ahiret mutluluğunu hedefler. Ana konuları inanç (itikat), ibadet, ahlak, kıssalar ve toplumsal hayatı düzenleyen hükümlerdir (muamelat).',
    keyPoints: [
      'İnanç: Allah’ın birliği (tevhid), melekler, kitaplar, peygamberler, ahiret ve kader esasları.',
      'İbadet: Namaz, oruç, zekât, hac, dua ve kurban gibi Allah’a kulluk görevleri.',
      'Ahlak: Doğruluk, sabır, merhamet, adalet, anne-babaya saygı, yalan ve gıybetten sakınma.',
      'Kıssalar ve muamelat: Geçmiş peygamber/toplum hikâyeleri ile aile, ticaret ve hukuk ilkeleri.'
    ],
    reference: 'Kur’an’ın konuları bir bütün oluşturur; inanç ibadeti, ibadet ise güzel ahlakı besler.'
  },
  {
    id: 'kuran-ozellikleri',
    unitId: 5,
    term: 'Kur’an-ı Kerim’in Temel Özellikleri',
    subtitle: 'Hidayet, hıfz, evrensellik ve açıklık',
    definition:
      'Kur’an-ı Kerim son ilahî kitaptır; tüm insanlığa hitap eder (evrensel), değiştirilmeden korunmuştur (hıfz), doğru yolu gösterir (hidayet) ve aklı kullanmaya davet eder.',
    keyPoints: [
      'Hidayet: İnsanı karanlıklardan aydınlığa, doğru yola çıkaran rehberdir.',
      'Hıfz / Korunmuşluk: İndirildiği günden beri tek bir harfi dahi değişmemiştir.',
      'Evrensellik: Belirli bir millete ya da çağa değil, kıyamete kadar tüm insanlığa hitap eder.',
      'Aklı ve düşünmeyi teşvik eder; "düşünmez misiniz, akletmez misiniz?" gibi sorularla sorgulatır.'
    ],
    reference: 'Hicr suresi, 9. ayet: "Şüphesiz o Zikr’i (Kur’an’ı) biz indirdik ve onu mutlaka biz koruyacağız."'
  },
  {
    id: 'kissa',
    unitId: 5,
    term: 'Kıssa ve İbret (Peygamberler)',
    subtitle: 'Hz. Nuh, Hz. Musa, Hz. Şuayb ve Hz. Yusuf',
    definition:
      'Kıssa, Kur’an-ı Kerim’de geçmiş peygamberler ve toplulukların başından geçen, insanlara öğüt ve ibret vermek amacıyla anlatılan gerçek olaylardır.',
    keyPoints: [
      'Hz. Nuh (a.s.): Uzun yıllar tevhidi sabırla tebliğ etmiş, Allah’ın emriyle gemi inşa ederek inananları tufandan kurtarmıştır.',
      'Hz. Musa (a.s.): Firavun’un zulmüne karşı tevhid mücadelesi vermiş, kendisine Tevrat indirilmiştir.',
      'Hz. Şuayb (a.s.): Medyen ve Eyke halkını ölçü ve tartıda hile yapmamaya, dürüst ticarete davet etmiştir.',
      'Hz. Yusuf (a.s.): Sabır, iffet, adalet ve affediciliğiyle örnek olmuş; kıssaların en güzeli (Ahsenü’l-Kasas) olarak anılmıştır.'
    ],
    reference: 'Yûsuf suresi, 111. ayet: "Andolsun onların kıssalarında akıl sahipleri için büyük ibretler vardır."'
  }
];

export const getConceptById = (id) => CONCEPTS.find((c) => c.id === id);
export const getUnitById = (id) => UNITS.find((u) => u.id === id);
