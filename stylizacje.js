// Stylizacje. sex: 'k' damska, 'm' męska. en: opis dla generatora.
// Rzecz: [typ, nazwa, opis, cena, cena regularna (0 = brak), adres, ostatnie rozmiary]. Adres z przedrostkiem M: to Mohito, R: Reserved, C: Cropp, bez przedrostka Lancerto.
// Zdjęcia: img/<id>-model.jpg (modelka/model AI), img/<id>-rzeczy.jpg (tablica ubrań dla generatora),
// img/rzeczy.jpg (miniatury: rząd = kolejność na tej liście, kolumna = rzecz).
window.LOOKS=[
 {id:'klasyka',sex:'m',en:'a dark navy two-button wool blazer worn closed, a white dress shirt, a burgundy tie, grey wool trousers, a brown leather belt and brown leather oxford shoes',name:'Granat i krawat',sub:'Ważne spotkanie',tag:'praca',items:[
  ['jacket','Marynarka wełniana Pavia','ciemny granat',1199.90,0,'marynarka-ciemnogranatowa-welniana-pavia-ma073226000008-c-granat'],
  ['shirt','Koszula bawełniana Rachel 4','biała, slim',179.90,349.90,'koszula-biala-bawelniana-rachel-4-ko073123000010-bialy'],
  ['tie','Krawat','bordowy',79.90,0,'krawat-bordowy-kr090226000106-bordo-470'],
  ['trousers','Spodnie wełniane Artemio','szare, elastyczny pas',699.90,0,'spodnie-szare-welniane-z-elastycznym-pasem-artemio-sp073225000009-szary'],
  ['belt','Pasek skórzany Saville','brązowy',119.90,0,'pasek-brazowy-skorzany-saville-ps073126000002-braz'],
  ['shoes','Oxfordy Kildare','brązowe',599.90,0,'buty-oxfordy-kildare-brazowe-bt106224000003-braz']]},
 {id:'szara',sex:'m',en:'a plain grey wool blazer worn open, a light blue slim shirt without a tie, navy trousers, a dark brown leather belt and dark brown leather derby shoes',name:'Szara marynarka',sub:'Biuro bez krawata',tag:'praca',items:[
  ['jacket','Marynarka wełniana Ivrea','szara',1199.90,0,'marynarka-szara-welniana-ivrea-ma073226000006-szary'],
  ['shirt','Koszula bawełniana Aitana','błękitna, slim',399.90,0,'koszula-blekitna-bawelniana-slim-aitana-ko073226000069-niebieski'],
  ['trousers','Spodnie Umberto','granatowe, elastyczny pas',399.90,0,'spodnie-granatowe-z-elastycznym-pasem-umberto-sp131224000001-granat'],
  ['belt','Pasek skórzany Saville','ciemny brąz',119.90,0,'pasek-ciemnobrazowy-skorzany-saville-ps073126000003-c-braz'],
  ['shoes','Derby Fortis','ciemny brąz',599.90,0,'buty-derby-fortis-ciemnobrazowe-bt106126000014-c-braz']]},
 {id:'zielona',sex:'m',en:'a dark green blazer worn open, a white slim shirt without a tie, dark navy jeans, a brown leather belt and dark brown suede loafers',name:'Zielona marynarka',sub:'Luźniejszy dzień w pracy',tag:'praca',items:[
  ['jacket','Marynarka Loiano','ciemna zieleń',599.90,899.90,'marynarka-ciemnozielona-loiano-ma131224000008-zielony'],
  ['shirt','Koszula bawełniana Armida','biała, slim',219.90,349.90,'koszula-biala-bawelniana-slim-armida-ko073226000003-bialy'],
  ['jeans','Jeansy Ignazio','granatowe',399.90,0,'jeansy-granatowe-ignazio-sp113225000017-granat'],
  ['belt','Pasek skórzany Neil','brązowy',149.90,0,'pasek-skorzany-brazowy-neil-ps073122000007-braz'],
  ['shoes','Loafersy Filey','ciemny brąz',599.90,0,'buty-loafersy-filey-ciemnobrazowe-bt104125000001-c-braz']]},
 {id:'krata',sex:'m',en:'a dark brown checked wool blazer worn open, a black fine-knit turtleneck, black trousers, a black belt and black suede chelsea boots',name:'Krata i golf',sub:'Kolacja',tag:'wieczor',items:[
  ['jacket','Marynarka wełniana Mantova','brązowa w kratę',1199.90,0,'marynarka-brazowa-welniana-w-krate-mantova-ma073226000002-braz'],
  ['knit','Golf bawełniany Jesse','czarny',199.90,299.90,'golf-meski-czarny-bawelniany-jesse-sw073226000044-czarny'],
  ['trousers','Spodnie Tellaro','czarne, elastyczny pas',399.90,0,'spodnie-czarne-z-elastycznym-pasem-tellaro-sp073226000008-czarny'],
  ['belt','Pasek skórzany Saville','czarny',119.90,0,'pasek-czarny-skorzany-saville-ps073126000005-czarny'],
  ['shoes','Sztyblety Karter','czarne',599.90,0,'sztyblety-karter-czarne-bt104225000002-czarny']]},
 {id:'wieczor',sex:'m',en:'a black jersey blazer worn open, a black band-collar shirt, black trousers, a black leather belt and black suede loafers',name:'Cały na czarno',sub:'Wieczorne wyjście',tag:'wieczor',items:[
  ['jacket','Marynarka dzianinowa Carrara','czarna',599.90,899.90,'marynarka-czarna-dzianinowa-carrara-ma131224000001-czarny'],
  ['shirt','Koszula ze stójką Sveva','czarna, slim',349.90,0,'koszula-czarna-bawelniana-ze-stojka-slim-sveva-ko073226000042-czarny'],
  ['trousers','Spodnie Barolo','czarne',399.90,0,'spodnie-czarne-barolo-sp073226000006-czarny'],
  ['belt','Pasek skórzany Stark','czarny',149.90,0,'pasek-skorzany-czarny-stark-ps073124000007-czarny'],
  ['shoes','Loafersy Loris','czarne',599.90,0,'buty-loafersy-loris-czarne-bt106126000009-czarny']]},
 {id:'dzianina',sex:'m',en:'a navy blazer worn open, a plain white crew-neck T-shirt, beige chinos and plain white leather sneakers',name:'Marynarka i T-shirt',sub:'Kawa, spotkanie na mieście',tag:'wieczor',items:[
  ['jacket','Marynarka Sezze','granatowa',629.90,899.90,'sezze-ma131224000006-granat'],
  ['knit','T-shirt Kieran','biały',139.90,0,'koszulka-z-bawelna-biala-kieran-ts073226000008-bialy'],
  ['trousers','Chinosy Mikkeli','beżowe, elastyczny pas',399.90,0,'spodnie-bezowe-2-chino-z-elastycznym-pasem-z-bawelna-mikkeli-sp082125000012-bez2'],
  ['shoes','Sneakersy Callan','białe',399.90,599.90,'sneakersy-callan-biale-bt104124000009-bialy']]},
 {id:'camel',sex:'m',en:'a camel single-breasted wool coat worn open, a dark navy fine-knit turtleneck, dark navy jeans, a dark leather belt and dark brown leather derby shoes',name:'Beżowy płaszcz',sub:'Jesień w mieście',tag:'chlodno',items:[
  ['jacket','Płaszcz z wełną Berno','beżowy',1199.90,0,'plaszcz-bezowy-z-welna-berno-ku073224000001-bez'],
  ['knit','Golf bawełniany Willie','ciemny granat',179.90,299.90,'golf-ciemnogranatowy-bawelniany-willie-sw073226000055-c-granat'],
  ['jeans','Jeansy Guido','ciemny granat',399.90,0,'jeansy-ciemnogranatowe-guido-sp113225000012-c-granat'],
  ['belt','Pasek z klamrą Rogue','bardzo ciemny brąz',149.90,0,'pasek-z-klamra-ciemnobrazowy-skorzany-rogue-ps073124000005-braz'],
  ['shoes','Derby Raniero','ciemny brąz',599.90,0,'buty-derby-raniero-ciemnobrazowe-bt106126000015-c-braz']]},
 {id:'czarny',sex:'m',en:'a black single-breasted wool coat worn open, a beige-brown fine-knit turtleneck, charcoal grey chinos and black suede lace-up ankle boots',name:'Czarny płaszcz',sub:'Zimowy spacer, praca',tag:'chlodno',items:[
  ['jacket','Płaszcz z wełną Berno','czarny',1199.90,0,'plaszcz-czarny-z-welna-berno-ku073224000003-czarny'],
  ['knit','Golf bawełniany Jesse','beżowy',199.90,299.90,'golf-meski-bezowy-bawelniany-jesse-sw073226000050-bez'],
  ['trousers','Chinosy Maroko','szare',199.90,299.90,'spodnie-szare-chino-z-bawelna-maroko-sp082124000007-szary'],
  ['shoes','Trzewiki Remigio','czarne',599.90,0,'trzewiki-remigio-czarne-bt104226000001-czarny']]},
 {id:'kurtka',sex:'m',en:'a dark green hooded parka with flap pockets worn open, a beige crew-neck sweater, blue jeans and brown suede lace-up ankle boots',name:'Zielona kurtka',sub:'Las, weekend',tag:'chlodno',items:[
  ['jacket','Kurtka Larvik','zielona',699.90,999.90,'kurtka-zielona-larvik-ku097224000003-zielony'],
  ['knit','Sweter bawełniany Zachary','beżowy',149.90,249.90,'sweter-bezowy-bawelniany-zachary-sw073226000041-bez'],
  ['jeans','Jeansy Guido','niebieskie',399.90,0,'jeansy-niebieskie-guido-sp113225000013-niebieski'],
  ['shoes','Trzewiki Remigio','brązowe',599.90,0,'trzewiki-remigio-brazowe-bt104226000002-braz']]},
 {id:'puch',sex:'m',en:'a black hooded down parka with flap pockets worn open, a plain charcoal crew-neck sweater, black slim jeans and all-black leather sneakers',name:'Czarna puchówka',sub:'Mróz, miasto',tag:'chlodno',items:[
  ['jacket','Kurtka puchowa Boudry','czarna',1399.90,0,'kurtka-czarna-puchowa-boudry-ku073225000011-czarny','48, 56, 58, 60'],
  ['knit','Sweter Morey','ciemnoszary',79.90,249.90,'sweter-ciemnoszary-z-bawelna-gladki-morey-sw073223000016-c-szary','S, 2XL'],
  ['jeans','Jeansy Ignazio','czarne',399.90,0,'jeansy-czarne-ignazio-sp113225000015-czarny'],
  ['shoes','Sneakersy Yorkton','czarne',599.90,0,'yorkton-bt104125000003-czarny']]},
 {id:'kardigan',sex:'m',en:'a navy ribbed shawl-collar cardigan with buttons worn open, a plain white crew-neck T-shirt, light grey jeans and beige leather sneakers',name:'Granatowy kardigan',sub:'Dom, znajomi',tag:'luz',items:[
  ['knit','Kardigan bawełniany Folke','granatowy',349.90,0,'kardigan-granatowy-bawelniany-folke-sw073226000078-granat'],
  ['knit','T-shirt bawełniany Blaine','biały',119.90,0,'koszulka-biala-bawelniana-blaine-ts073126000010-bialy'],
  ['jeans','Jeansy Guido','szare',399.90,0,'jeansy-szare-guido-sp113225000011-szary'],
  ['shoes','Sneakersy Marsilio','beżowe',599.90,0,'sneakersy-marsilio-bezowe-bt104125000009-bez']]},
 {id:'polo',sex:'m',en:'a brown short-sleeved knitted polo shirt with a full button front, light beige chinos, a brown and beige braided belt and brown suede loafers',name:'Dzianinowe polo',sub:'Lato, wyjazd',tag:'luz',items:[
  ['knit','Polo rozpinane Renato','brązowe, z wiskozą',249.90,0,'koszulka-polo-dzianinowa-brazowa-rozpinana-z-wiskoza-renato-po073126000024-braz','S, XL, 2XL'],
  ['trousers','Chinosy Mikkeli','jasny beż, elastyczny pas',399.90,0,'spodnie-jasnobezowe-chino-z-elastycznym-pasem-z-bawelna-mikkeli-sp082125000005-j-bez'],
  ['belt','Pasek pleciony Twain 20','brązowo-beżowy',119.90,0,'pasek-pleciony-brazowo-bezowy-twain-20-ps073126000025-braz'],
  ['shoes','Loafersy Loris','brązowe',599.90,0,'buty-loafersy-loris-brazowe-bt106126000011-braz']]},
 {id:'d-granat',sex:'k',en:'a navy single-button blazer with a gold button worn closed, a white cotton shirt with a collar, navy high-waisted wide-leg trousers with gold buttons at the waist, black pointed pumps and a black structured handbag held in one hand',name:'Granatowy garnitur',sub:'Ważne spotkanie',tag:'praca',items:[
  ['jacket','Marynarka Albana','granatowa, z wiskozą',899.90,0,'marynarka-damska-granatowa-albana-ma073125000007-granat'],
  ['shirt','Koszula bawełniana Asmara','biała, slim',349.90,0,'koszula-damska-biala-bawelniana-asmara-slim-ko073226000026-bialy'],
  ['trousers','Spodnie wide leg Cosmia','granatowe',499.90,0,'spodnie-damskie-wide-leg-granatowe-cosmia-sp073126000019-granat'],
  ['shoes','Czółenka na szpilce','czarne',139.99,0,'M:czolenka-na-szpilce-952me-99x'],
  ['bag','Torebka city bag','czarna, z zawieszką',149.99,0,'M:torebka-city-bag-z-motywem-logo-829kh-mlc']]},
 {id:'d-braz',sex:'k',en:'a dark brown single-button blazer worn open, a beige fitted cotton tank top tucked in, dark brown high-waisted wide-leg trousers with gold buttons at the waist, brown suede horsebit loafers and a dark brown handbag held in one hand',name:'Brązowy garnitur',sub:'Biuro na luzie',tag:'praca',items:[
  ['jacket','Marynarka Calcata','brązowa, z wiskozą',899.90,0,'marynarka-damska-brazowa-z-wiskoza-calcata-ma073226000062-braz'],
  ['knit','Top bawełniany Lavena','beżowy',139.90,0,'top-damski-z-bawelna-bezowy-lavena-ts073226000023-bez'],
  ['trousers','Spodnie wide leg Cosmia','brązowe',499.90,0,'spodnie-damskie-wide-leg-brazowe-cosmia-sp073126000020-braz'],
  ['shoes','Zamszowe loafersy','brązowe',169.99,0,'M:zamszowe-loafersy-784le-89x'],
  ['bag','Torebka na ramię','ciemny brąz',159.99,0,'M:torebka-na-ramie-2-509kh-89x']]},
 {id:'d-czarna',sex:'k',en:'a black short-sleeved A-line midi dress with a thin white trim at the round neckline and a black fabric belt, black suede closed pointed slingback heels and a black leather shopper bag on the shoulder',name:'Czarna sukienka midi',sub:'Praca, uroczystość',tag:'praca',items:[
  ['dress','Sukienka midi z paskiem','czarna, biała lamówka',119.99,179.99,'M:sukienka-midi-z-kontrastowa-lamowka-i-paskiem-607jw-99x'],
  ['shoes','Czółenka na szpilce','czarne, odkryta pięta',95.99,159.99,'M:czolenka-na-szpilce-911md-99x'],
  ['bag','Torebka shopper','czarna, z kosmetyczką',139.99,0,'M:torebka-shopper-z-kosmetyczka-469mo-99x']]},
 {id:'d-prazek',sex:'k',en:'a light blue and white finely striped cotton shirt tucked in, navy slim cropped cigarette trousers with an elastic waistband, black leather chunky-sole loafers (not the tan heels visible on the board) and a cream handbag held in one hand',name:'Koszula w prążek',sub:'Zwykły dzień w biurze',tag:'praca',items:[
  ['shirt','Koszula bawełniana Calogera','błękitna w prążek',349.90,0,'koszula-damska-blekitna-bawelniana-w-prazek-calogera-regular-ko073226000064-blekit'],
  ['trousers','Cygaretki Mossi','granatowe',399.90,0,'spodnie-damskie-cygaretki-granatowe-mossi-sp073125000002-granat'],
  ['shoes','Loafersy','czarne, gruba podeszwa',139.99,0,'M:loafersy-846on-99x'],
  ['bag','Torebka na ramię','kremowa',69.99,159.99,'M:torebka-na-ramie-143iq-01x']]},
 {id:'d-plisa',sex:'k',en:'a burgundy long-sleeved wrap-front midi dress with a pleated skirt and a thin black belt, black pointed pumps and a black patent flap bag with a gold chain',name:'Bordowa plisowana',sub:'Kolacja, wesele',tag:'wieczor',items:[
  ['dress','Plisowana sukienka midi','bordowa, z paskiem',139.99,0,'M:plisowana-sukienka-midi-z-paskiem-484ku-92x'],
  ['shoes','Czółenka na szpilce','czarne',139.99,0,'M:czolenka-na-szpilce-952me-99x'],
  ['bag','Torebka z łańcuszkiem','czarna',99.99,0,'M:torebka-z-lancuszkiem-858kh-99x']]},
 {id:'d-welur',sex:'k',en:'a navy velvet long-sleeved wrap-front midi dress draped to one side with a small silver brooch at the waist, metallic pewter pointed slingback heels (not the brown pumps visible on the board) and a black patent flap bag with a gold chain',name:'Granatowy welur',sub:'Wieczorne wyjście',tag:'wieczor',items:[
  ['dress','Welurowa sukienka midi','granatowa, z broszką',119.99,179.99,'M:welurowa-sukienka-midi-z-broszka-413ls-59x'],
  ['shoes','Czółenka','metaliczne, odkryta pięta',179.99,0,'M:czolenka-369mr-slv'],
  ['bag','Torebka z łańcuszkiem','czarna',99.99,0,'M:torebka-z-lancuszkiem-858kh-99x']]},
 {id:'d-czern',sex:'k',en:'a black blazer with one gold button worn open, a black fitted cotton tank top tucked in, black high-waisted flared trousers, black suede closed pointed slingback heels and a burgundy patent flap bag with a gold chain',name:'Cała na czarno',sub:'Wyjście na miasto',tag:'wieczor',items:[
  ['jacket','Marynarka Calcata','czarna, z wiskozą',899.90,0,'marynarka-damska-czarna-z-wiskoza-calcata-ma073226000061-czarny'],
  ['knit','Top bawełniany Lavena','czarny',139.90,0,'top-damski-z-bawelna-czarny-lavena-ts073226000022-czarny'],
  ['trousers','Spodnie dzwony Noli','czarne',399.90,0,'spodnie-damskie-dzwony-flare-czarne-noli-sp073226000011-czarny'],
  ['shoes','Czółenka na szpilce','czarne, odkryta pięta',95.99,159.99,'M:czolenka-na-szpilce-911md-99x'],
  ['bag','Torebka z łańcuszkiem','bordowa',99.99,0,'M:torebka-z-lancuszkiem-581kh-93x']]},
 {id:'d-camel',sex:'k',en:'a camel double-breasted wool coat with a tie belt worn open, a black fine-knit turtleneck tucked in, blue high-waisted wide-leg jeans, black leather block-heel ankle boots and a cognac brown shopper bag on the shoulder',name:'Camelowy płaszcz',sub:'Jesień w mieście',tag:'chlodno',items:[
  ['jacket','Płaszcz z wełną Fulvia','camelowy, dwurzędowy',999.90,1299.90,'plaszcz-camelowy-z-welna-dwurzedowy-damski-fulvia-pc073226000011-camel'],
  ['knit','Golf Lorella','czarny, z wiskozą',199.90,349.90,'golf-damski-czarny-z-wiskoza-lorella-sw073226000098-czarny'],
  ['jeans','Jeansy wide leg Callisto','granatowe',399.90,0,'jeansy-damskie-wide-leg-granatowe-callisto-sp113226000014-granat'],
  ['shoes','Botki na obcasie','czarne',115.99,159.99,'M:botki-na-obcasie-251lu-99x'],
  ['bag','Torebka shopper','brązowa',85.99,139.99,'M:torebka-shopper-522kh-80x']]},
 {id:'d-szary',sex:'k',en:'a charcoal grey wool wrap coat with a tie belt worn open, a burgundy fine-knit turtleneck tucked in, black flared jeans, black leather block-heel ankle boots and a black leather shopper bag on the shoulder',name:'Szary płaszcz',sub:'Zima, praca',tag:'chlodno',items:[
  ['jacket','Płaszcz z wełną Adelma','szary, wiązany',1299.90,0,'plaszcz-szary-z-welna-wiazany-damski-adelma-pc073226000001-szary'],
  ['knit','Golf Lorella','bordowy, z wiskozą',199.90,349.90,'golf-damski-bordowy-z-wiskoza-lorella-sw073226000102-bordo'],
  ['jeans','Jeansy dzwony Brenno','czarne',399.90,0,'jeansy-damskie-dzwony-flare-czarne-brenno-sp113226000007-czarny'],
  ['shoes','Botki na obcasie','czarne',115.99,159.99,'M:botki-na-obcasie-251lu-99x'],
  ['bag','Torebka shopper','czarna, z kosmetyczką',139.99,0,'M:torebka-shopper-z-kosmetyczka-469mo-99x']]},
 {id:'d-puch',sex:'k',en:'a glossy caramel hooded quilted down jacket reaching mid-thigh with a black zip worn open with the hood down, a taupe fine-knit turtleneck, dark navy wide-leg jeans and white low-top sneakers with a beige heel tab',name:'Beżowa puchówka',sub:'Mróz, spacer',tag:'chlodno',items:[
  ['jacket','Kurtka puchowa Silvana','beżowa',699.90,1399.90,'kurtka-puchowa-bezowa-silvana-ku073224000015-bez'],
  ['knit','Golf Lorella','beżowy, z wiskozą',199.90,349.90,'golf-damski-bezowy-z-wiskoza-lorella-sw073226000100-bez'],
  ['jeans','Jeansy wide leg Callisto','ciemny granat',399.90,0,'jeansy-damskie-wide-leg-ciemnogranatowe-callisto-sp113226000015-c-granat'],
  ['shoes','Sneakersy','białe',99.99,0,'M:sneakersy-9253a-00x']]},
 {id:'d-szmizjerka',sex:'k',en:'a russet brown long-sleeved midi dress in smooth jersey with a stand-up zip collar, vertical pin-tucks and a drawstring waist, tall dark brown leather boots with a block heel and a dark brown suede and leather shoulder bag with a gold clasp',name:'Rudobrązowa sukienka',sub:'Weekend, kawa',tag:'luz',items:[
  ['dress','Szmizjerka midi','rudobrązowa, z modalem',99.99,169.99,'M:szmizjerka-midi-z-modalem-412mj-89x'],
  ['shoes','Kozaki na obcasie','ciemny brąz',179.99,239.99,'M:kozaki-na-obcasie-234lu-89x'],
  ['bag','Torebka listonoszka','brązowa',139.99,0,'M:torebka-listonoszka-783mb-89x']]},
 {id:'d-luz',sex:'k',en:'a brown textured-weave single-button blazer worn open, a white round-neck fitted T-shirt tucked in, blue high-waisted wide-leg jeans, white low-top sneakers with a beige heel tab and a cream handbag held in one hand',name:'Marynarka i jeansy',sub:'Miasto, znajomi',tag:'luz',items:[
  ['jacket','Marynarka Cortona','brązowa',899.90,0,'marynarka-damska-brazowa-cortona-ma131126000041-braz'],
  ['knit','T-shirt bawełniany Arlena','biały',139.90,0,'koszulka-damska-z-bawelna-biala-arlena-ts073226000015-bialy'],
  ['jeans','Jeansy wide leg Callisto','granatowe',399.90,0,'jeansy-damskie-wide-leg-granatowe-callisto-sp113226000014-granat'],
  ['shoes','Sneakersy','białe',99.99,0,'M:sneakersy-9253a-00x'],
  ['bag','Torebka na ramię','kremowa',69.99,159.99,'M:torebka-na-ramie-143iq-01x']]},
 {id:'d-dres',sex:'k',en:'a light grey cropped hoodie, a white sleeveless ribbed top underneath barely visible at the neck, light grey balloon sweatpants with cuffs and plain white low sneakers with a beige heel',name:'Szary dres',sub:'Dom, spacer, podróż',tag:'luz',items:[
  ['knit','Bluza z kapturem','jasnoszara, krótsza',99.99,129.99,'R:bluza-z-kapturem-607ke-09m'],
  ['knit','Top z bawełną','biały, prążkowany',35.99,0,'R:top-z-bawelna-156iv-00x','S, M'],
  ['sweat','Spodnie dresowe','jasnoszare, balonowe',79.99,109.99,'R:spodnie-dresowe-z-bawelna-815ke-09m','XS, M, L'],
  ['shoes','Sneakersy','białe',65.99,119.99,'R:sneakersy-z-imitacji-skory-311kc-00x']]},
 {id:'d-czekolada',sex:'k',en:'a dark brown zip-up hoodie worn half open over a white sleeveless ribbed top, matching dark brown wide-leg soft trousers and brown suede sneakers',name:'Czekoladowy komplet',sub:'Weekend, kawa na mieście',tag:'luz',items:[
  ['knit','Bluza z modalem','ciemny brąz, na zamek',139.99,0,'R:bluzka-z-modalem-651ke-89x'],
  ['knit','Top z bawełną','biały, prążkowany',35.99,0,'R:top-z-bawelna-156iv-00x','S, M'],
  ['sweat','Szerokie spodnie z modalem','ciemny brąz',119.99,0,'R:szerokie-spodnie-z-modalem-833ke-89x'],
  ['shoes','Zamszowe sneakersy','brązowe',109.99,199.99,'R:zamszowe-sneakersy-304kc-88x']]},
 {id:'d-lampas',sex:'k',en:'a navy oversized zip-up hoodie worn open, a white fitted T-shirt, navy wide track pants with a light side stripe and navy sneakers with a gum sole',name:'Spodnie z lampasem',sub:'Miasto, znajomi',tag:'luz',items:[
  ['knit','Bluza oversize z kapturem','granatowa, na zamek',99.99,0,'C:granatowa-bluza-oversize-z-kapturem-908hw-59x','L'],
  ['knit','T-shirt z modalem','biały',49.99,0,'R:t-shirt-z-modalem-143kf-00x'],
  ['sweat','Spodnie z lampasem','granatowe, szerokie',69.99,129.99,'R:spodnie-z-dodatkiem-modalu-856ke-59x'],
  ['shoes','Sneakersy','granatowe',59.99,119.99,'C:granatowe-sneakersy-z-imitacji-skory-173fz-59x']]},
 {id:'d-blekit',sex:'k',en:'a bright blue cropped sweatshirt, light grey cuffed sweatpants and cream retro sneakers with a blue heel',name:'Niebieska bluza',sub:'Spacer, zakupy',tag:'luz',items:[
  ['knit','Bluza z bawełną','niebieska, krótsza',89.99,0,'R:bluzka-z-bawelna-660ke-55x'],
  ['sweat','Spodnie dresowe','jasnoszare, ze ściągaczem',55.99,89.99,'R:spodnie-dresowe-z-bawelna-832ke-09m','XS, M, L'],
  ['shoes','Sneakersy retro','kremowe, niebieska pięta',79.99,199.99,'R:sneakersy-z-laczonych-materialow-225kc-mlc']]},
 {id:'d-raglan',sex:'k',en:'a cropped raglan hoodie with a cream body and red sleeves and hood, light blue wide knee-length denim bermuda shorts and white sneakers with charms on the laces',name:'Raglan i bermudy',sub:'Ciepły dzień',tag:'luz',items:[
  ['knit','Bluza z kapturem','kremowo-czerwona',89.99,0,'R:bluza-z-dodatkiem-bawelny-677ke-33x'],
  ['jeans','Jeansowe bermudy','jasnoniebieskie',45.99,99.99,'R:jeansowe-bermudy-315ks-50j'],
  ['shoes','Sneakersy z zawieszkami','białe',79.99,179.99,'R:sneakersy-z-zawieszkami-175kc-00x']]},
 {id:'d-szorty',sex:'k',en:'a light grey oversized zip-up hoodie worn open, a white boxy T-shirt, navy cotton shorts with white piping and navy suede retro sneakers',name:'Szorty z lamówką',sub:'Lato, wyjazd',tag:'luz',items:[
  ['knit','Bluza oversize z kapturem','jasnoszara, na zamek',99.99,0,'C:jasnoszara-bluza-oversize-z-kapturem-908hw-09m'],
  ['knit','T-shirt z bawełną','biały',59.99,0,'R:t-shirt-z-bawelna-011kw-00x'],
  ['sweat','Bawełniane szorty','granatowe z lamówką',49.99,89.99,'R:bawelniane-szorty-519og-59x'],
  ['shoes','Sneakersy retro','granatowe',69.99,159.99,'R:sneakersy-z-imitacji-zamszu-196kc-59x']]},
 {id:'d-jeans',sex:'k',en:'a pale yellow regular T-shirt loosely tucked in, blue denim mid-thigh shorts and plain white leather sneakers with a burgundy heel',name:'Jeansowe szorty',sub:'Lato w mieście',tag:'luz',items:[
  ['knit','T-shirt regular','jasnożółty',29.99,0,'R:t-shirt-regular-951ed-10x'],
  ['jeans','Jeansowe szorty','niebieskie',59.99,99.99,'R:jeansowe-szorty-829jw-50j'],
  ['shoes','Skórzane sneakersy','białe, bordowa pięta',119.99,169.99,'R:skorzane-sneakersy-176kc-00x','40']]},
 {id:'d-bermudy',sex:'k',en:'a brown and cream striped boxy T-shirt, black wide knee-length bermuda shorts and black retro sneakers with a white side detail and a gum sole',name:'Paski i bermudy',sub:'Urlop, spacer',tag:'luz',items:[
  ['knit','T-shirt w paski','brązowo-kremowy',45.99,59.99,'R:t-shirt-z-bawelna-011kw-mlc','XL'],
  ['sweat','Szorty bermudy','czarne, bawełniane',79.99,129.99,'R:bawelniane-szorty-bermudy-528lc-99x'],
  ['shoes','Sneakersy retro','czarne',49.99,99.99,'C:sneakersy-w-stylu-retro-165fz-99x']]},
 {id:'d-roz',sex:'k',en:'a light pink oversized zip-up hoodie worn open, a white sleeveless ribbed top, dusty pink washed wide-leg sweatpants and white chunky sneakers',name:'Różowy dres',sub:'Leniwa niedziela',tag:'luz',items:[
  ['knit','Bluza z kapturem z uszami','różowa, na zamek',139.99,0,'C:rozowa-bluza-z-kapturem-z-uszami-570ka-30x','XS, L'],
  ['knit','Top z bawełną','biały, prążkowany',35.99,0,'R:top-z-bawelna-156iv-00x','S, M'],
  ['sweat','Spodnie dresowe','brudny róż, sprane',65.99,89.99,'R:spodnie-dresowe-z-efektem-sprania-836ke-39x','XS'],
  ['shoes','Sneakersy chunky','białe',79.99,139.99,'C:biale-sneakersy-chunky-401ig-00x']]},
 {id:'d-cargo',sex:'k',en:'a washed black sweatshirt with a zipped stand collar worn unzipped at the neck, a black slim T-shirt underneath, washed dark grey cargo sweatpants and black chunky sneakers',name:'Czerń i cargo',sub:'Koncert, miasto',tag:'luz',items:[
  ['knit','Bluza z efektem sprania','czarna, ze stójką',79.99,139.99,'R:bluza-z-efektem-sprania-659ke-99x'],
  ['knit','T-shirt slim fit','czarny',25.99,0,'R:t-shirt-slim-fit-155iv-99x'],
  ['sweat','Spodnie z kieszeniami cargo','ciemnoszare',79.99,139.99,'R:spodnie-z-kieszeniami-cargo-845ke-90x'],
  ['shoes','Sneakersy chunky','czarne',79.99,159.99,'C:czarne-sneakersy-chunky-397ig-99x']]},
 {id:'dres',sex:'m',en:'a light grey zip-up hoodie worn open, a plain white boxy T-shirt, light grey cuffed sweatpants and white textured sneakers',name:'Szary dres',sub:'Dom, spacer, podróż',tag:'luz',items:[
  ['tee','Bluza z kapturem','jasnoszara, na zamek',119.99,0,'C:jasnoszara-rozpinana-bluza-z-kapturem-101ml-09m'],
  ['tee','T-shirt boxy','biały',79.99,0,'R:t-shirt-boxy-z-bawelna-161la-00x'],
  ['sweat','Spodnie dresowe','jasnoszare, ze ściągaczem',119.99,0,'R:spodnie-dresowe-z-bawelna-164ef-09m'],
  ['shoes','Sneakersy','białe',49.99,119.99,'C:biale-sneakersy-z-ozdobna-tekstura-031dc-00x']]},
 {id:'zielen',sex:'m',en:'a dark green zip-up hoodie worn open, a plain white boxy T-shirt, matching dark green cuffed sweatpants and white leather sneakers with a brown heel',name:'Zielony komplet',sub:'Weekend, kawa na mieście',tag:'luz',items:[
  ['tee','Bluza z kapturem','ciemnozielona, na zamek',139.99,0,'R:rozpinana-bluza-z-kapturem-434hm-79x'],
  ['tee','T-shirt z bawełny merceryzowanej','biały, boxy',89.99,119.99,'R:t-shirt-boxy-z-bawelny-merceryzowanej-045is-00x','S, M, XL'],
  ['sweat','Spodnie dresowe','ciemnozielone',139.99,0,'R:spodnie-dresowe-regular-fit-560hm-79x'],
  ['shoes','Skórzane sneakersy','białe, brązowa pięta',109.99,179.99,'R:skorzane-sneakersy-270cr-00x']]},
 {id:'bordo',sex:'m',en:'a burgundy-brown half-zip sweatshirt with a stand collar, black wide-leg baggy sweatpants and white sneakers with a gum sole',name:'Bordowa bluza',sub:'Miasto, znajomi',tag:'luz',items:[
  ['tee','Bluza ze stójką','bordowy brąz',129.99,0,'R:bluza-ze-stojka-149ee-88x'],
  ['sweat','Spodnie baggy','czarne',99.99,129.99,'R:spodnie-baggy-187ef-99x'],
  ['shoes','Sneakersy','białe, gumowa podeszwa',39.99,99.99,'C:biale-sneakersy-079av-00x']]},
 {id:'sport',sex:'m',en:'a charcoal boxy oversized T-shirt, light grey knee-length sweat shorts, plain white crew socks and black running sneakers with a white sole',name:'Dresowe spodenki',sub:'Trening, lato',tag:'luz',items:[
  ['tee','T-shirt boxy','ciemnoszary',69.99,0,'R:bawelniany-t-shirt-boxy-612io-90x'],
  ['sweat','Spodenki z kieszenią na zamek','jasnoszare',69.99,0,'C:spodenki-z-kieszenia-na-zamek-174kd-09m'],
  ['shoes','Sneakersy','czarne, biała podeszwa',79.99,159.99,'C:czarne-sneakersy-z-kontrastowa-podeszwa-250dd-99x']]},
 {id:'jorty',sex:'m',en:'an off-white boxy T-shirt, light blue washed knee-length denim shorts with a drawstring, white crew socks and black low sneakers with a white sole',name:'Jeansowe szorty',sub:'Lato w mieście',tag:'luz',items:[
  ['tee','T-shirt boxy','złamana biel',69.99,0,'R:bawelniany-t-shirt-boxy-612io-01x'],
  ['waist','Jeansowe szorty jogger','jasnoniebieskie',99.99,0,'C:jeansowe-szorty-jogger-z-efektem-sprania-708dd-50j'],
  ['shoes','Sneakersy','czarne',49.99,119.99,'C:czarne-sneakersy-457az-99x']]},
 {id:'zamsz',sex:'m',en:'a burgundy boxy T-shirt, light grey-beige knee-length shorts with a drawstring and brown suede sneakers with a cream sole',name:'Bordowy T-shirt',sub:'Urlop, spacer',tag:'luz',items:[
  ['tee','T-shirt boxy','bordowy',69.99,0,'R:bawelniany-t-shirt-boxy-612io-83x'],
  ['sweat','Szorty regular fit','jasny szarobeż',45.99,89.99,'R:szorty-regular-fit-336ef-09x'],
  ['shoes','Zamszowe sneakersy','brązowe',119.99,199.99,'R:zamszowe-sneakersy-269cr-88x']]},
 {id:'oliwka',sex:'m',en:'a light olive-grey boxy T-shirt, plain black knee-length sweat shorts without a drawstring and beige suede-look sneakers with a cream sole',name:'Oliwka i czerń',sub:'Ciepły dzień',tag:'luz',items:[
  ['tee','T-shirt boxy','oliwkowy',69.99,0,'R:bawelniany-t-shirt-boxy-612io-91x'],
  ['sweat','Szorty regular fit','czarne',55.99,89.99,'R:szorty-regular-fit-658ef-99x'],
  ['shoes','Sneakersy','beżowe',49.99,139.99,'C:bezowe-sneakersy-z-imitacji-zamszu-580ig-80x']]},
 {id:'paski',sex:'m',en:'a navy and cream wide-striped rugby sweatshirt with a light blue collar and the HAMPTON NEW YORK lettering on the chest exactly as on the board, khaki-grey baggy sweatpants and white sneakers with a beige heel',name:'Bluza rugby',sub:'Mecz ze znajomymi',tag:'luz',items:[
  ['tee','Bluza z kołnierzem','granatowo-kremowa',119.99,149.99,'R:wzorzysta-bluza-z-kolnierzem-140ee-59x'],
  ['sweat','Spodnie baggy','szare khaki',79.99,129.99,'R:spodnie-baggy-199ef-09x'],
  ['shoes','Trampki','białe, beżowa pięta',49.99,99.99,'C:biale-trampki-568ig-00x']]},
 {id:'niebieski',sex:'m',en:'a washed blue zip-up hoodie worn open, a plain white boxy T-shirt, matching washed blue straight sweatpants and off-white sneakers with a grey heel',name:'Niebieski dres',sub:'Leniwa niedziela',tag:'luz',items:[
  ['tee','Bluza z kapturem','niebieska, na zamek',99.99,129.99,'R:rozpinana-bluza-z-kapturem-555ef-95x'],
  ['tee','T-shirt boxy','biały',55.99,69.99,'R:bawelniany-t-shirt-boxy-590io-00x'],
  ['sweat','Spodnie dresowe','niebieskie',99.99,129.99,'R:spodnie-dresowe-180ef-95x'],
  ['shoes','Sneakersy','białe',49.99,139.99,'C:biale-sneakersy-247dd-00x']]},
 {id:'bojowki',sex:'m',en:'a plain black hoodie, dark green cuffed cargo trousers and black and green mid-top sneakers',name:'Hoodie i bojówki',sub:'Koncert, wypad za miasto',tag:'luz',items:[
  ['tee','Bluza basic z kapturem','czarna',119.99,0,'C:czarna-bluza-basic-z-kapturem-096ml-99x'],
  ['waist','Spodnie jogger cargo','zielone',139.99,0,'C:spodnie-jogger-z-kieszeniami-cargo-767mk-97x'],
  ['shoes','Sneakersy za kostkę','zielono-czarne',79.99,179.99,'C:zimowe-sneakersy-za-kostke-261dd-91x']]}];
