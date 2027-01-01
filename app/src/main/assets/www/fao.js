'use strict';
/* Table de composition des aliments FAO/INFOODS pour l'Afrique de l'Ouest (2019), © FAO 2020, CC BY-NC-SA 3.0 IGO.
   Sélection et noms courts faits pour Cran ; la FAO n'approuve ni l'app ni cette adaptation. Cet extrait garde la même licence.
   Code officiel | français | anglais | espagnol | rôle | kcal | protéines | glucides assimilables | lipides, pour 100 g. */
const FAO = `01_003|Fonio cuit|Boiled fonio|Fonio cocido|c|139|2.9|24.9|1.6
01_005|Maïs blanc bouilli|Boiled white maize|Maíz blanco hervido|c|112|3.1|20.2|1.2
01_007|Maïs jaune bouilli|Boiled yellow maize|Maíz amarillo hervido|c|113|3|21|1.2
01_033|Mil en grains cuit|Boiled pearl millet|Mijo cocido|c|152|3.9|26.8|2.5
01_035|Riz complet cuit|Boiled brown rice|Arroz integral cocido|c|138|3.1|29.1|0.6
01_066|Riz rouge local cuit|Boiled local red rice|Arroz rojo local cocido|c|141|3|29.4|0.9
01_042|Sorgho en grains cuit|Boiled sorghum|Sorgo cocido|c|144|4.8|25.5|1.5
01_048|Pain complet|Wholemeal bread|Pan integral|c|232|11.1|37.6|2.8
01_047|Pain de mie|Sliced white bread|Pan de molde|c|246|8.8|46.4|2.2
01_053|Macaroni cuits|Boiled macaroni|Macarrones cocidos|c|124|4.3|24.9|0.5
01_056|Bouillie légère de maïs jaune|Thin yellow maize porridge|Gachas ligeras de maíz amarillo|c|47|1.1|10.1|0.1
01_061|Bouillie légère de maïs blanc|Thin white maize porridge|Gachas ligeras de maíz blanco|c|47|1.1|10.1|0.1
01_105|Pâte épaisse de maïs complet|Stiff wholegrain maize porridge|Masa espesa de maíz integral|c|128|3.6|23.2|1.4
01_111|Pâte épaisse de farine de maïs raffinée|Stiff refined maize porridge|Masa espesa de maíz refinado|c|130|2.3|26.8|1.1
01_098|Tô de maïs fermenté|Fermented maize tô|Tô de maíz fermentado|c|76|2.1|13.4|1
01_143|Tô de maïs complet|Wholegrain maize tô|Tô de maíz integral|c|69|2|12.5|0.8
01_153|Tô de mil|Millet tô|Tô de mijo|c|93|1.8|16.7|1.5
01_166|Tô de maïs et manioc|Maize and cassava tô|Tô de maíz y yuca|c|90|1.6|19.6|0.3
01_170|Tô de fonio et maïs|Fonio and maize tô|Tô de fonio y maíz|c|71|1.6|15.1|0.3
01_178|Tô de sorgho et maïs|Sorghum and maize tô|Tô de sorgo y maíz|c|81|2.2|15.7|0.6
01_099|Kenkey (dokounou)|Kenkey|Kenkey|c|139|3.7|25.2|2.1
01_100|Ogi, akassan (bouillie de maïs fermentée)|Ogi (fermented maize porridge)|Ogi (gachas de maíz fermentado)|c|52|1.1|8.8|1
01_102|Koko, ben saalga (bouillie de mil fermentée)|Hausa koko (fermented millet porridge)|Koko (gachas de mijo fermentado)|c|69|0.9|8.9|0.8
01_097|Fura, tchobal (pâte de mil)|Fura (millet dough)|Fura (masa de mijo)|c|175|3.8|33.2|2.3
01_176|Fura au lait sucré|Fura with sweetened milk|Fura con leche azucarada|c|108|2.6|19.4|2
01_174|Gappal (mil, lait et sucre)|Gappal (millet, milk, sugar)|Gappal (mijo, leche, azúcar)|c|129|3.4|21.4|3
01_167|Bouillie de mil sucrée|Sweet millet porridge|Gachas de mijo dulces|c|62|1.2|12.6|0.6
01_168|Bouillie de maïs à grumeaux|Lumpy maize porridge|Gachas de maíz con grumos|c|100|2.1|21.7|0.4
01_172|Bouillie de sorgho, pain de singe et lait|Sorghum porridge with baobab and milk|Gachas de sorgo con baobab y leche|c|78|2.5|16.1|0.2
01_161|Bouillie de riz au lait sucrée|Sweet rice and milk porridge|Gachas de arroz con leche|c|75|1.2|16.9|0.3
01_133|Porridge d'avoine|Oat porridge|Gachas de avena|c|65|2.1|10.3|1.4
01_103|Nouilles Indomie cuites|Boiled Indomie noodles|Fideos Indomie cocidos|c|200|5.6|25.3|8.3
01_156|Macaroni au gras, mouton|Jollof macaroni with mutton|Macarrones jollof con cordero|c|201|5.1|20.5|10.6
01_157|Spaghetti au gras, légumes|Jollof spaghetti with vegetables|Espaguetis jollof con verduras|c|210|4.3|23.8|10.4
01_158|Riz au poisson et légumes|Rice with fish and vegetables|Arroz con pescado y verduras|c|157|3.9|22|5.6
01_159|Riz au soumbala et poisson|Rice with soumbala and fish|Arroz con soumbala y pescado|c|170|4.1|22.8|6.8
01_160|Riz cantonais, poisson et vermicelles|Cantonese rice with fish and noodles|Arroz cantonés con pescado y fideos|c|259|5.5|31.7|11.9
01_162|Riz au curry, poisson et légumes|Fish and vegetable curry with rice|Arroz al curry con pescado|c|173|3.8|24.8|6.2
01_163|Galettes de riz frites|Fried rice cakes|Tortitas de arroz fritas|c|303|3.2|54.8|7.6
01_164|Fonio au gras, poisson et légumes|Jollof fonio with fish|Fonio jollof con pescado|c|143|3.3|18.6|6
01_169|Couscous de maïs et voandzou|Maize couscous with bambara beans|Cuscús de maíz y voandzou|c|116|5.2|17.4|1.3
01_175|Boules de mil à la vapeur|Steamed millet balls|Bolas de mijo al vapor|c|190|4.8|33.4|3.1
01_177|Boulettes de mil, poisson frit et légumes|Millet balls with fried fish|Bolas de mijo con pescado frito|c|252|5.4|18|17
01_180|Gnon (feuilles de niébé, mil, arachide)|Gnon (cowpea leaves, millet, peanut)|Gnon (hojas de caupí, mijo, cacahuete)|c|266|6.6|24.6|14.7
01_181|Gonré de fonio et feuilles de niébé|Fonio and cowpea leaf gonré|Gonré de fonio y hojas de caupí|c|133|4|26.4|0.7
01_182|Cornflakes|Cornflakes|Copos de maíz|c|383|6.3|80.6|2.9
01_183|Weetabix|Weet-Bix cereal|Cereal de trigo integral|c|354|6.3|73.6|1.4
01_187|Gâteau nature|Plain cake|Bizcocho|c|363|6.1|51.4|14.5
01_188|Biscuit sec sucré|Plain sweet biscuit|Galleta dulce|c|479|6.2|64.9|21.2
01_189|Croissant|Croissant|Cruasán|c|373|8.3|39.7|19.4
02_006|Macabo blanc bouilli|Boiled white cocoyam|Malanga blanca hervida|c|143|3.4|30.4|0.3
02_016|Taro bouilli|Boiled taro|Taro hervido|c|125|2.6|24.9|0.8
02_018|Igname d'eau bouillie|Boiled water yam|Ñame de agua hervido|c|123|2.5|22.7|0.1
02_020|Igname bouillie|Boiled yam|Ñame hervido|c|132|2.4|26.8|0.4
02_072|Patate douce orange bouillie|Boiled orange sweet potato|Batata naranja hervida|c|91|1|19.8|0.2
02_012|Patate douce jaune bouillie|Boiled yellow sweet potato|Batata amarilla hervida|c|116|1.6|25.5|0.2
02_026|Souchet séché (noix tigrée)|Dried tiger nuts|Chufa seca|c|467|4.8|48.5|25.6
02_041|Foufou de manioc fermenté|Wet cassava fufu|Fufu de yuca fermentada|c|165|1|38.7|0.4
02_038|Farine de manioc fermentée (lafun)|Fermented cassava flour (lafun)|Harina de yuca fermentada (lafun)|c|344|1.5|81.2|0.6
02_057|Banane plantain mûre bouillie|Boiled ripe plantain|Plátano macho maduro hervido|c|151|1.4|34.6|0.2
02_082|Igname frite|Fried yam|Ñame frito|c|262|3.6|39.6|8
02_083|Patate douce frite|Fried sweet potato|Batata frita|c|324|3.1|52.6|9.9
02_085|Ragoût de pommes de terre|Potato stew|Guiso de patata|c|186|1.5|13.5|13.7
02_086|Ragoût d'igname|Yam stew|Guiso de ñame|c|149|1.8|16.5|7.6
02_087|Foufou d'igname à l'huile rouge|Yam fufu with red palm oil|Fufu de ñame con aceite de palma|c|185|2|21.8|9
02_088|Foufou de plantain mûr à l'huile rouge|Ripe plantain fufu with palm oil|Fufu de plátano maduro con aceite de palma|c|181|1.2|28.7|6.4
02_096|Foufou de plantain vert à l'huile rouge|Green plantain fufu with palm oil|Fufu de plátano verde con aceite de palma|c|185|1.5|25.2|7.5
02_090|Foufou d'igname au karité|Yam fufu with shea butter|Fufu de ñame con karité|c|152|1.6|18|7.3
02_091|Foutou manioc et plantain mûr|Cassava and ripe plantain foutou|Foutou de yuca y plátano maduro|c|115|1.1|25.9|0.2
02_092|Foutou igname et manioc|Yam and cassava foutou|Foutou de ñame y yuca|c|102|1.5|21.5|0.3
02_093|Foutou manioc et plantain vert|Cassava and green plantain foutou|Foutou de yuca y plátano verde|c|116|1.2|25|0.5
02_097|Foutou d'igname|Yam foutou|Foutou de ñame|c|97|1.8|19.6|0.3
02_098|Foutou igname et plantain mûr|Yam and ripe plantain foutou|Foutou de ñame y plátano maduro|c|115|1.9|23.9|0.3
02_095|Gari à la tomate|Gari with tomato|Gari con tomate|c|134|0.7|31.3|0.2
03_012|Voandzou bouilli (pois de terre)|Boiled bambara groundnuts|Voandzou hervido|p|161|9.8|16.8|2.9
03_033|Pois d'Angole bouillis|Boiled pigeon peas|Gandules hervidos|p|135|9|18.1|0.9
03_023|Haricots blancs cuits|Boiled white beans|Alubias blancas cocidas|p|123|8.2|17|0.9
03_025|Fèves cuites|Boiled broad beans|Habas cocidas|p|117|9|14.5|0.8
03_117|Haricots de Lima cuits|Boiled lima beans|Judías de Lima cocidas|p|126|8.6|17.9|0.6
03_034|Graines de soja cuites|Boiled soya beans|Soja en grano cocida|p|157|12.9|5.8|7
03_042|Soumbala, afitin (moutarde africaine)|Soumbala, iru (fermented locust beans)|Soumbala (algarroba africana fermentada)|f|375|33.1|18.4|15.6
03_142|Ragoût de niébé et igname|Cowpea and yam porridge|Guiso de caupí y ñame|p|121|6.5|20.3|0.6
03_143|Niébé et riz (atassi, watché)|Cowpeas and rice (waakye)|Caupí con arroz (waakye)|p|125|6.2|22.5|0.4
03_144|Niébé aux légumes|Cowpeas with vegetables|Caupí con verduras|p|177|7.2|16.7|8.2
03_145|Voandzou à la potasse|Bambara groundnuts with potash|Voandzou con potasa|p|163|9.7|17.2|2.9
03_148|Niébé et couscous de mil|Cowpeas with millet couscous|Caupí con cuscús de mijo|p|177|7.2|28|3.1
03_149|Niébé et maïs (abobo, adalou)|Cowpeas and maize (adalu)|Caupí con maíz|p|139|6.5|25.2|0.5
03_150|Niébé et fonio|Cowpeas and fonio|Caupí con fonio|p|207|8.2|28.6|5.7
03_152|Gonré, abla (pâte de niébé à la vapeur)|Steamed cowpea paste (gonré)|Pasta de caupí al vapor|p|146|10.1|22.2|0.6
03_154|Galettes de niébé frites|Fried cowpea pancakes|Tortitas de caupí fritas|p|253|12.6|27.7|8.9
04_007|Carottes cuites|Boiled carrots|Zanahorias cocidas|v|36|1|5.9|0.2
04_024|Feuilles d'amarante cuites (fotètè)|Boiled amaranth leaves|Hojas de amaranto cocidas|v|41|4.2|3.1|0.4
04_025|Feuilles de baobab cuites|Boiled baobab leaves|Hojas de baobab cocidas|v|64|4|5.5|0.4
04_028|Feuilles de manioc cuites|Boiled cassava leaves|Hojas de yuca cocidas|v|95|7.7|9.3|1.2
04_030|Feuilles de niébé cuites|Boiled cowpea leaves|Hojas de caupí cocidas|v|37|4.5|1.8|0.3
04_033|Feuilles de moringa cuites|Boiled moringa leaves|Hojas de moringa cocidas|v|82|8.5|4.6|1.5
04_034|Aubergine cuite|Boiled eggplant|Berenjena cocida|v|33|1.2|4.3|0.3
04_103|Aubergine africaine cuite (gnagnan)|Boiled African eggplant|Berenjena africana cocida|v|35|1.4|4.2|0.4
04_039|Crincrin cuit (corète potagère)|Boiled jute mallow (ewedu)|Yute comestible cocido|v|50|4.4|3.2|0.3
04_056|Feuilles d'oseille de Guinée cuites|Boiled hibiscus leaves|Hojas de hibisco cocidas|v|41|2.8|4.6|0.3
04_070|Vernonia cuite (feuille amère)|Boiled bitterleaf|Hoja amarga cocida|v|66|5.1|6.8|0.9
04_060|Feuilles de patate douce cuites|Boiled sweet potato leaves|Hojas de batata cocidas|v|53|4.8|5.1|0.2
04_058|Épinards cuits|Boiled spinach|Espinacas cocidas|v|25|3|0.8|0.4
04_119|Grassé cuit (waterleaf)|Boiled waterleaf|Waterleaf cocida|v|41|2.4|4.4|0.7
04_043|Oignon cuit|Boiled onion|Cebolla cocida|v|46|1.4|8.7|0.1
04_048|Poivron rouge cuit|Boiled red pepper|Pimiento rojo cocido|v|56|2.3|8.1|0.9
04_050|Poivron vert cuit|Boiled green pepper|Pimiento verde cocido|v|39|1|6.4|0.5
04_052|Courge cuite|Boiled pumpkin|Calabaza cocida|v|37|1.1|6.6|0.1
04_064|Tomate cuite|Boiled tomato|Tomate cocido|v|28|1.4|4.4|0.2
04_066|Concentré de tomate|Tomato paste|Concentrado de tomate|v|80|3.2|13.6|0.5
04_069|Navet cuit|Boiled turnip|Nabo cocido|v|31|1.1|4.8|0.2
04_089|Chou blanc cuit|Boiled cabbage|Col cocida|v|27|1.7|3.7|0.1
05_004|Pain de singe (fruit du baobab)|Baobab fruit|Fruta de baobab|v|305|2.1|70|0.3
05_005|Fruit à pain cru|Breadfruit|Fruta del pan|v|96|1.4|17.9|0.3
05_006|Pomme cajou|Cashew apple|Manzana de cajú|v|55|1|10.9|0.4
05_010|Goyave|Guava|Guayaba|v|68|1|12.3|0.4
05_012|Jujube|Jujube|Azufaifa|v|29|0.7|4.6|0.1
05_014|Citron|Lemon|Limón|v|36|0.7|5.8|0.6
05_020|Tamarin vert|Green tamarind|Tamarindo verde|v|59|2|8.2|0.2
05_021|Tamarin mûr|Ripe tamarind|Tamarindo maduro|v|278|3.7|61.3|0.9
05_022|Pastèque|Watermelon|Sandía|v|25|0.5|5|0.1
05_023|Fruit du rônier|African fan palm fruit|Fruta de palma de abanico|v|43|0.5|8.8|0.1
05_024|Farine de néré|Locust bean fruit flour|Harina de néré|c|299|4.6|52.2|1.3
05_026|Pomme|Apple|Manzana|v|59|0.3|12.2|0.4
05_029|Clémentine|Clementine|Clementina|v|49|0.9|10.3|0.2
05_030|Datte fraîche|Fresh date|Dátil fresco|v|202|1.6|45.8|0.1
05_031|Datte sèche|Dried date|Dátil seco|v|282|2.2|64.1|0.1
05_033|Figue sèche|Dried fig|Higo seco|v|266|3.1|56|1.2
05_035|Pamplemousse|Grapefruit|Pomelo|v|32|0.7|6.2|0.1
05_039|Melon|Cantaloupe melon|Melón|v|38|0.8|8|0.1
05_040|Noix de palme (fruit)|Oil palm fruit|Fruto de palma|f|540|1.9|12.9|52.6
05_041|Grenade|Pomegranate|Granada|v|76|1.3|14.9|0.3
05_050|Carambole|Star fruit|Carambola|v|30|0.8|4.6|0.3
05_051|Raisin|Grapes|Uvas|v|71|0.6|16|0.3
05_052|Prune mombin|Hog plum|Jobo|v|63|1.6|12.6|0.3
05_053|Pomme étoile africaine (azongbobo)|African star apple|Caimito africano|v|132|3.4|16.4|5.2
05_054|Corossol|Soursop|Guanábana|v|77|1.2|13.9|0.8
06_002|Noix de coco mûre|Mature coconut|Coco maduro|f|383|3.3|5|36.8
06_004|Noix de coco tendre|Young coconut|Coco tierno|f|147|1.5|6.1|12.2
06_006|Lait de coco|Coconut milk|Leche de coco|f|201|0.1|3.9|20.3
06_015|Graines de sésame|Sesame seeds|Semillas de sésamo|f|601|16.6|4.9|54.1
06_013|Graines de courge (égoussi, goussi)|Egusi melon seeds|Semillas de egusi|f|574|27.6|11.6|45
06_038|Graines de potiron|Pumpkin seeds|Semillas de calabaza|f|567|27.7|9|45.4
06_018|Noix de cola|Cola nut|Nuez de cola|f|135|2.8|20.2|1
07_010|Bœuf maigre bouilli|Boiled lean beef|Ternera magra hervida|p|219|37.5|0|7.6
07_012|Bœuf mi-gras bouilli|Boiled medium-fat beef|Ternera semigrasa hervida|p|320|31|0|21.7
07_013|Bœuf mi-gras grillé|Grilled medium-fat beef|Ternera semigrasa asada|p|286|25.9|0|20.3
07_016|Bœuf gras grillé|Grilled fatty beef|Ternera grasa asada|p|400|24.3|0|33.7
07_017|Viande de bœuf séchée|Dried cured beef|Carne de ternera seca|p|142|31.1|0|1.9
07_024|Bœuf haché grillé|Grilled ground beef|Carne picada a la plancha|p|217|28.1|0|11.6
07_025|Corned-beef|Corned beef|Carne en conserva|p|208|17.2|3.6|13.8
07_018|Foie de bœuf bouilli|Boiled beef liver|Hígado de ternera hervido|p|194|29.2|5.2|6.3
07_022|Tripes de bœuf bouillies|Boiled beef tripe|Callos hervidos|p|118|16.8|0|5.6
07_090|Rognons de bœuf bouillis|Boiled beef kidney|Riñones hervidos|p|156|26|0.1|5.8
07_028|Cuisse de poulet bouillie, sans peau|Boiled chicken thigh, no skin|Muslo de pollo hervido, sin piel|p|172|25.5|0|7.8
07_029|Cuisse de poulet grillée, sans peau|Grilled chicken thigh, no skin|Muslo de pollo asado, sin piel|p|169|24.8|0|7.8
07_032|Cuisse de poulet grillée, avec peau|Grilled chicken thigh, with skin|Muslo de pollo asado, con piel|p|264|21.4|0|19.8
07_034|Blanc de poulet bouilli|Boiled chicken breast|Pechuga de pollo hervida|p|153|30.3|0|3.6
07_038|Blanc de poulet grillé, avec peau|Grilled chicken breast, with skin|Pechuga asada, con piel|p|194|25.8|0|10.1
07_106|Gésiers et abats de poulet bouillis|Boiled chicken giblets|Menudillos de pollo hervidos|p|167|25.9|1.5|6.4
07_109|Foie de poulet grillé|Grilled chicken liver|Hígado de pollo asado|p|141|22.6|1.6|4.9
07_117|Pintade grillée|Grilled guinea fowl|Pintada asada|p|136|27.6|0|2.9
07_116|Pintade bouillie|Boiled guinea fowl|Pintada hervida|p|140|28.3|0|2.9
07_047|Chèvre bouillie|Boiled goat|Cabra hervida|p|208|26.3|0|11.4
07_048|Chèvre grillée|Grilled goat|Cabra asada|p|204|25.6|0|11.3
07_049|Mouton mi-gras bouilli|Boiled medium-fat mutton|Cordero semigraso hervido|p|324|24.3|0|25.1
07_050|Mouton mi-gras grillé|Grilled medium-fat mutton|Cordero semigraso asado|p|318|23.6|0|24.8
07_127|Mouton maigre grillé|Grilled lean mutton|Cordero magro asado|p|174|27.9|0|6.9
07_058|Porc mi-gras grillé|Grilled medium-fat pork|Cerdo semigraso asado|p|345|23.2|0|28
07_060|Porc gras grillé|Grilled fatty pork|Cerdo graso asado|p|510|17.9|0|48.7
07_119|Porc maigre bouilli|Boiled lean pork|Cerdo magro hervido|p|199|28.5|0|9.5
07_062|Lapin grillé|Grilled rabbit|Conejo asado|p|177|30.9|0|6
07_063|Saucisse de Francfort|Frankfurter sausage|Salchicha de Fráncfort|p|234|12.4|1.2|19.9
07_084|Escargots cuits|Cooked snails|Caracoles cocidos|p|138|25.2|8.3|0.5
07_094|Chameau grillé|Grilled camel|Camello asado|p|182|27.6|0|8
07_135|Kédjénou de poulet|Chicken kedjenou|Kedjenou de pollo|p|48|4.9|2|2.2
08_003|Œuf au plat|Fried egg|Huevo frito|p|197|13.6|2|14.9
08_004|Omelette|Omelette|Tortilla francesa|p|150|10.6|0.6|11.7
08_010|Œuf de poule locale|Local hen egg|Huevo de gallina local|p|147.6|12.7|0.8|10.4
08_013|Œuf de pintade|Guinea fowl egg|Huevo de pintada|p|184.6|12.9|2.2|13.8
08_011|Œuf de caille|Quail egg|Huevo de codorniz|p|180.3|15.6|2.7|11.9
08_014|Œuf de cane|Duck egg|Huevo de pata|p|179.2|11.8|2.4|13.6
09_012|Anchois à l'huile|Anchovies in oil|Anchoas en aceite|p|203|28.9|0|9.7
09_011|Anchois grillé|Grilled anchovy|Boquerón a la plancha|p|167.2|27.4|0|6.4
09_014|Barracuda grillé|Grilled barracuda|Barracuda a la plancha|p|120.8|27.5|0|1.2
09_020|Silure grillé|Grilled catfish|Siluro a la plancha|p|145.5|24|0|5.5
09_019|Silure à la vapeur|Steamed catfish|Siluro al vapor|p|121|19.9|0|4.6
09_023|Carpe grillée|Grilled carp|Carpa a la plancha|p|141.6|25.5|0|4.4
09_025|Maquereau grillé|Grilled mackerel|Caballa a la plancha|p|150.2|24.5|0|5.8
09_024|Maquereau à la vapeur|Steamed mackerel|Caballa al vapor|p|171.4|28|0|6.6
09_071|Chinchard grillé|Grilled horse mackerel|Jurel a la plancha|p|138.2|23.3|0|5
09_109|Chinchard à l'huile|Canned jack mackerel|Jurel en conserva|p|149|23.2|0|6.3
09_034|Capitaine grillé (perche du Nil)|Grilled Nile perch|Perca del Nilo a la plancha|p|134.1|29.7|0|1.7
09_036|Sardine grillée|Grilled sardine|Sardina a la plancha|p|154.4|28.7|0|4.4
09_042|Tilapia à la vapeur|Steamed tilapia|Tilapia al vapor|p|100.9|21.4|0|1.7
09_047|Mérou grillé|Grilled grouper|Mero a la plancha|p|139|28|0|3
09_053|Poisson séché|Dried fish|Pescado seco|p|316|60.4|0|8.2
09_057|Crevettes séchées|Dried shrimp|Gambas secas|p|322|63.1|7.9|4.2
09_067|Cabillaud grillé|Grilled cod|Bacalao a la plancha|p|106.4|24.8|0|0.8
09_084|Mulet grillé|Grilled mullet|Mújol a la plancha|p|135.9|29.7|0|1.9
09_091|Thon grillé|Grilled tuna|Atún a la plancha|p|159.1|31.9|0|3.5
09_110|Thon au naturel|Tuna in water|Atún al natural|p|119|24.9|0|2.2
09_111|Thon à l'huile|Tuna in oil|Atún en aceite|p|186|25.4|0|9.4
09_096|Crabe à la vapeur|Steamed crab|Cangrejo al vapor|p|106.7|18.3|5|1.5
10_001|Lait entier|Whole milk|Leche entera|p|64|3.3|5.1|3.4
10_014|Lait écrémé|Skimmed milk|Leche desnatada|p|37|3.5|4.6|0.6
10_002|Lait en poudre entier|Whole milk powder|Leche entera en polvo|p|493|25.8|37.3|26.8
10_022|Lait caillé|Fermented cow's milk|Leche fermentada|p|62|3.3|4|3.6
10_003|Lait de chèvre|Goat's milk|Leche de cabra|p|83|3.9|4.9|5.3
10_015|Lait concentré sucré|Sweetened condensed milk|Leche condensada|f|329|7.5|55.6|8.5
10_016|Lait concentré non sucré|Evaporated milk|Leche evaporada|p|157|7.4|12.6|8.6
10_025|Yaourt maigre nature|Plain low-fat yogurt|Yogur desnatado natural|p|58|3.8|7.5|1.4
10_026|Yaourt sucré ou aux fruits|Sweetened or fruit yogurt|Yogur azucarado o de frutas|p|83|3.5|14|1.4
10_027|Fromage fondu (type Vache qui rit)|Spreadable processed cheese|Queso fundido para untar|f|271|14.8|7|20.4
10_028|Fromage frais de vache|Fresh cow's milk cheese|Queso fresco de vaca|p|219|15.5|3.8|15.7
10_008|Gouda|Gouda|Gouda|f|380|23.9|0.3|31.5
11_001|Beurre|Butter|Mantequilla|f|743|1|1.2|81.5
11_004|Huile de palme rouge|Red palm oil|Aceite de palma rojo|f|898|0|0|99.8
11_003|Huile d'arachide|Groundnut oil|Aceite de cacahuete|f|900|0|0|100
11_008|Beurre de karité|Shea butter|Manteca de karité|f|900|0|0|100
11_006|Margarine|Margarine|Margarina|f|728|0.4|0.8|80.4
12_011|Jus d'orange frais|Fresh orange juice|Zumo de naranja natural|v|42|0.7|9.3|0.2
12_012|Jus de fruits sucré|Sweetened fruit juice|Zumo de fruta azucarado|v|48|0.1|11.5|0.1
12_014|Nectar de mangue|Mango nectar|Néctar de mango|v|53|0.1|12.8|0.1
12_015|Ovomaltine au lait entier|Ovaltine with whole milk|Ovomaltina con leche entera|p|108|3.6|13.4|4.4
12_022|Citronnade sucrée|Sweetened lemonade|Limonada azucarada|v|45|0.1|11.1|0
12_023|Eau de coco|Coconut water|Agua de coco|v|22|0.2|4.2|0.5
12_024|Soda sucré|Sweet fizzy drink|Refresco azucarado|v|40|0|9.9|0.1
12_009|Café noir|Black coffee|Café solo|v|2|0.1|0.4|0
12_008|Thé sans sucre|Unsweetened tea|Té sin azúcar|v|0|0.1|0|0
13_001|Miel|Honey|Miel|f|326|0.4|81|0
13_002|Sucre|Sugar|Azúcar|f|400|0|100|0
13_021|Chocolat au lait|Milk chocolate|Chocolate con leche|f|532|4.4|55.1|31.1
13_023|Confiture|Jam|Mermelada|f|281|0.4|69.4|0
14_001|Soupe de poisson et légumes|Fish and vegetable soup|Sopa de pescado y verduras|v|64|6.5|5.8|1.4
14_002|Sauce tomate au mouton|Tomato sauce with lamb|Salsa de tomate con cordero|v|188|5.9|4.4|15.9
14_003|Sauce tomate au poisson et soumbala|Tomato sauce with fish and soumbala|Salsa de tomate con pescado|v|195|7.2|4.2|16.2
14_004|Sauce épinards au poisson|Spinach sauce with fish|Salsa de espinacas con pescado|v|168|6.7|3.5|13.6
14_005|Sauce à l'huile rouge et poisson|Red palm oil sauce with fish|Salsa de aceite de palma con pescado|v|127|5.7|3.8|9.5
14_008|Sauce arachide au poisson et légumes|Groundnut sauce with fish|Salsa de cacahuete con pescado|v|166|6.6|5.3|12.5
14_007|Sauce aubergine au poisson|Eggplant sauce with fish|Salsa de berenjena con pescado|v|161|4.1|4.8|13.3
14_009|Sauce feuilles de patate douce|Sweet potato leaf sauce|Salsa de hojas de batata|v|156|5|4.3|12.6
14_010|Yassa au mouton|Lamb yassa|Yassa de cordero|v|226|4.3|5.1|20.5
14_012|Sauce claire au poisson|Clear fish sauce|Salsa clara de pescado|v|81|5.4|2.1|5.4
14_014|Sauce oseille au poisson|Hibiscus leaf sauce with fish|Salsa de hibisco con pescado|v|104|3.5|3.6|7.9
14_015|Sauce crincrin au mouton|Jute mallow sauce with lamb|Salsa de yute con cordero|v|85|3.4|1.6|7
14_016|Sauce crincrin au poisson|Jute mallow sauce with fish|Salsa de yute con pescado|v|75|3.1|2.5|5.5
14_018|Sauce djoumblé au bœuf (gombo sec)|Dried okra sauce with beef|Salsa de okra seca con ternera|v|144|6|2.4|11.7
14_019|Sauce gombo frais au poisson|Fresh okra sauce with fish|Salsa de okra fresca con pescado|v|74|3.4|2.6|5.2
14_022|Sauce feuilles de baobab au poisson|Baobab leaf sauce with fish|Salsa de hojas de baobab|v|60|3.1|1.9|4.1
14_024|Sauce graine au gombo et poisson|Palm nut sauce with okra and fish|Salsa de palma con okra y pescado|v|96|2.7|2.8|8
14_025|Sauce feuilles de manioc au poisson|Cassava leaf sauce with fish|Salsa de hojas de yuca|v|264|6.4|4.6|23.7
14_027|Sauce curry au bœuf|Beef curry sauce|Salsa de curry con ternera|v|110|4.2|3.8|8.4
14_028|Sauce sésame au poisson|Sesame sauce with fish|Salsa de sésamo con pescado|v|203|6.3|3.1|17.7
14_029|Sauce feuilles de niébé et arachide|Cowpea leaf and groundnut sauce|Salsa de hojas de caupí y cacahuete|v|156|7.5|2.9|12.2
14_021|Babenda (feuilles, arachide)|Babenda (leaves, groundnut)|Babenda (hojas, cacahuete)|v|69|3.2|6.4|3
14_030|Babenda au riz|Babenda with rice|Babenda con arroz|v|66|3|6.7|2.6
14_033|Soupe de poulet et légumes|Chicken and vegetable soup|Sopa de pollo y verduras|v|81|5.4|2.1|5.4
14_034|Soupe de chou et légumes|Cabbage and vegetable soup|Sopa de col y verduras|v|21|1.1|3.2|0.1`;
FAO.split('\n').forEach(l => { const [c, fr, en, es, role, k, p, g, f] = l.split('|'); FOOD['w' + c] = [[fr, en, es], +k, +p, +g, +f, '', role, 1]; });
