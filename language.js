if(location.protocol!=='file:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{})
const language=el('language')
try{language.value=localStorage.getItem('naqlaLang')||'ar'}catch{}
const phrases=`نقلة|Naqla|Naqla
الرئيسية|Home|Accueil
الألعاب|Games|Jeux
الشطرنج|Chess|Échecs
الرياضيات|Maths|Maths
المظهر|Style|Style
نقطة|points|points
تحدّي اليوم|Daily challenge|Défi du jour
المستوى|Level|Niveau
نادي الشطرنج والرياضيات|Chess & maths club|Club échecs et maths
العبها|Play|Joue
بذكاء!|smart!|malin !
خطّط لنقلتك، فكّ شيفرة الأعداد، واختبر ذاكرتك.|Plan a move, crack a code and test your memory.|Prévois un coup, déchiffre un code et teste ta mémoire.
٤٨ لغزًا وثلاثة مستويات في انتظارك.|48 puzzles across three levels.|48 énigmes sur trois niveaux.
ابدأ اللعب|Play now|Jouer
لغز عشوائي|Random puzzle|Au hasard
اختر لعبتك|Choose a game|Choisis un jeu
الوزيرات الثماني|Eight queens|Huit dames
أطفئ الأنوار|Lights out|Éteins les lumières
رتّب الأرقام|Sliding tiles|Taquin
إكس أو|Tic-tac-toe|Morpion
اللعبة التالية|Next game|Jeu suivant
هذا المربع تحت الهجوم|This square is attacked|Cette case est attaquée
فاز الكمبيوتر|Computer wins|L’ordinateur gagne
ضع ثماني وزيرات دون أن تتشارك أي اثنتين صفًا أو عمودًا أو قطرًا. اضغط مجددًا لإزالة القطعة.|Place eight queens without sharing a row, column or diagonal. Tap again to remove.|Place huit dames sans partager une ligne, une colonne ou une diagonale. Appuie encore pour retirer une dame.
كل ضغطة تعكس حالة المصباح وجيرانه الأفقيين والعموديين. أطفئها كلها.|Tap a light to toggle it and its horizontal and vertical neighbors. Turn them all off.|Chaque clic inverse la lampe et ses voisines horizontales et verticales. Éteins-les toutes.
حرّك البلاطات المجاورة للفراغ لترتيب الأرقام من اليسار إلى اليمين، والفراغ في النهاية.|Slide adjacent tiles into the gap. Sort left to right, leaving the gap last.|Fais glisser les cases voisines du vide. Classe de gauche à droite, le vide à la fin.
أنت X والكمبيوتر O. اصنع صفًا من ثلاث علامات أفقيًا أو عموديًا أو قطريًا.|You are X. Make a row of three horizontally, vertically or diagonally against O.|Tu joues X contre O. Aligne trois signes horizontalement, verticalement ou en diagonale.
١٣ لعبة|13 games|13 jeux
مسارات الحصان|Knight paths|Parcours du cavalier
ألغاز الرياضيات|Math puzzles|Défis maths
من 24 لغزًا|of 24 puzzles|sur 24 énigmes
ذاكرة الرقعة|Memory|Mémoire
اعثر على ٦ أزواج|Find 6 pairs|Trouve 6 paires
سباق الأعداد|Number race|Sprint de calcul
كم تحلّ في ٣٠ ثانية؟|30-second challenge|Défi de 30 secondes
مباراة شطرنج|Chess match|Partie d’échecs
كمبيوتر أو صديق|Computer or friend|Ordinateur ou ami
كش مات|Checkmate|Échec et mat
نقلة أو نقلتان|One or two moves|Un ou deux coups
سودوكو|Sudoku|Sudoku
شبكة ٩ × ٩|9 × 9 grid|Grille 9 × 9
المنطق والتخمين|Logic & guessing|Logique et devinettes
استنتج العدد واختبر تفكيرك|Find the number|Trouve le nombre
نادي الشطرنج|Chess club|Club d’échecs
بداية جديدة|New game|Nouvelle partie
كمبيوتر|Computer|Ordinateur
سهل|Easy|Facile
متوسط|Medium|Moyen
صعب|Hard|Difficile
صديق على الجهاز|Local multiplayer|À deux en local
مات في نقلتين|Mate in two|Mat en deux
مات في نقلة|Mate in one|Mat en un
دور الأبيض|White to move|Aux blancs
دور الأسود|Black to move|Aux noirs
اختر قطعة ثم مربعًا مميزًا للنقل. تلعب بالأبيض ضد الكمبيوتر.|Pick a piece, then a marked square. You play White against the computer.|Choisis une pièce puis une case marquée. Tu joues les blancs contre l’ordinateur.
ترقية البيدق|Promotion|Promotion
وزير|Queen|Dame
قلعة|Rook|Tour
فيل|Bishop|Fou
حصان|Knight|Cavalier
فاز الأبيض|White wins|Les blancs gagnent
فاز الأسود|Black wins|Les noirs gagnent
تعادل|Draw|Nulle
انتهت النقلات. جرّب مجددًا.|Out of moves. Try again.|Plus de coups. Réessaie.
استخدم الأرقام من ١ إلى ٩ مرة واحدة في كل صف وعمود ومربع من تسع خانات. يظهر التكرار بالأحمر.|Use 1–9 once in each row, column and block. Duplicates appear in red.|Place 1 à 9 une fois par ligne, colonne et bloc. Les doublons sont rouges.
شبكة جديدة|New grid|Nouvelle grille
خمّن العدد|Guess the number|Devine le nombre
اختر عددًا من ١ إلى ١٠٠. لديك ٧ محاولات.|Guess 1 to 100 in seven tries.|Devine entre 1 et 100 en sept essais.
جرّب|Try|Essayer
عدد جديد|New number|Autre nombre
أكبر من|Higher than|Plus grand que
أصغر من|Lower than|Plus petit que
أصبت!|Correct!|Bravo !
العدد هو|The number was|Le nombre était
اختبر منطقك|Logic quiz|Quiz logique
ذاكرة جديدة|Shuffle|Mélanger
اقلب بطاقتين في كل محاولة لتجد القطع المتطابقة.|Flip two cards to find matching pieces.|Retourne deux cartes pour trouver les paires.
الأزواج|Pairs|Paires
المحاولات|Attempts|Essais
أحسنت! اكتملت الرقعة|All pairs found!|Toutes les paires trouvées !
اختر الإجابة الصحيحة. لديك ٣٠ ثانية من لحظة البدء.|Choose the right answer. You have 30 seconds.|Choisis la bonne réponse en 30 secondes.
ابدأ السباق|Start race|Démarrer
العب مجددًا|Play again|Rejouer
الإجابات الصحيحة|Correct answers|Bonnes réponses
ثانية|seconds|secondes
الصحيح كان|Answer|Réponse
انتهى الوقت! أجبت بشكل صحيح عن|Time! Correct answers|Temps écoulé ! Bonnes réponses
ساحة الألغاز|Puzzle room|Salle des énigmes
أقصر طريق للحصان|Shortest knight path|Trajet minimal du cavalier
أوصل الحصان إلى النجمة بأقل عدد من النقلات. اضغط على المربّع الذي تريد الانتقال إليه.|Reach the star in the fewest moves. Tap a destination square.|Atteins l’étoile en un minimum de coups. Choisis une case.
تجنّب المربعات المعلّمة بعلامة ×.|Avoid × squares.|Évite les cases ×.
النقلات المتبقية|Moves left|Coups restants
تلميح|Hint|Indice
إعادة المحاولة|Retry|Réessayer
اللغز التالي|Next puzzle|Énigme suivante
اللغز|Puzzle|Énigme
من 24|of 24|sur 24
نقاط|points|points
تم الحل|Solved|Résolu
اختر الإجابة الصحيحة من الخيارات الأربعة.|Pick the correct answer.|Choisis la bonne réponse.
كم مربعًا صغيرًا في رقعة الشطرنج؟|How many small squares are on a chessboard?|Combien de petites cases sur un échiquier ?
جرّب إجابة أخرى.|Try another answer.|Essaie une autre réponse.
جرّب المربّع المحدّد بالبرتقالي.|Try the orange outline.|Essaie la case entourée en orange.
يتحرك الحصان مربعين في اتجاه ثم مربعًا واحدًا بشكل عمودي عليه.|Move two squares then one at right angles.|Avance de deux cases puis d’une à angle droit.
انتهت النقلات. اضغط على إعادة المحاولة.|Out of moves. Tap Retry.|Plus de coups. Réessaie.
لن تكفي النقلات المتبقية. أعد المحاولة.|Not enough moves. Retry.|Pas assez de coups. Réessaie.
وصل الحصان بأقصر طريق.|Shortest path found.|Trajet minimal trouvé.
أحسنت!|Great!|Bravo !
ملفي|My profile|Mon profil
الاسم|Name|Nom
الصورة|Avatar|Avatar
الصوت|Sound|Son
خبرة آخر ٧ أيام|XP this week|XP des 7 derniers jours
متجر الرقعات|Board shop|Boutique
مفعّل|Active|Actif
تفعيل|Use|Utiliser
الرصيد غير كافٍ|Not enough points|Solde insuffisant
حلّ أول لغز لتربح نجمة|Solve a puzzle for a star|Résous une énigme pour une étoile
العودة للأعلى|Back to top|Retour en haut
أدوات التصميم|Appearance|Apparence
لون الموقع|Accent|Couleur
مرجاني|Coral|Corail
زمردي|Emerald|Émeraude
بنفسجي|Purple|Violet
حجم النص|Text size|Taille du texte
الخط|Font|Police
الوضع الليلي|Dark mode|Mode sombre
استعادة الأصل|Reset|Réinitialiser
تم|Done|OK
الحساب السريع|Speed maths|Calcul rapide
الذاكرة|Memory|Mémoire
المنطق|Logic|Logique
المتتاليات|Sequences|Suites
الهندسة|Geometry|Géométrie
التالي|Next|Suivant
تجاوزت المتسابق الثاني. ما ترتيبك؟|You pass the second runner. Your rank?|Tu dépasses le deuxième. Ton rang ?
الأول|First|Premier
الثاني|Second|Deuxième
الثالث|Third|Troisième
كل وردة زهرة. هل كل زهرة وردة؟|All roses are flowers. Are all flowers roses?|Toutes les roses sont des fleurs. L’inverse est-il vrai ?
نعم|Yes|Oui
لا|No|Non
أبوان وابنان تقاسموا ثلاث تفاحات. لكل واحد تفاحة. كم شخصًا؟|Two fathers and two sons share three apples, one each. How many people?|Deux pères et deux fils partagent trois pommes, une chacun. Combien de personnes ?
ثلاثة|Three|Trois
أربعة|Four|Quatre
خمسة|Five|Cinq
أمس كان الأحد. ما اليوم بعد غد؟|Yesterday was Sunday. What day is the day after tomorrow?|Hier c’était dimanche. Quel jour sera-t-on après-demain ?
الثلاثاء|Tuesday|Mardi
الخميس|Thursday|Jeudi
الأربعاء|Wednesday|Mercredi
إذا استغرقت خمس آلات خمس دقائق لصنع خمس قطع، فكم دقيقة تحتاج مئة آلة لصنع مئة قطعة؟|Five machines make five parts in five minutes. Minutes for 100 machines to make 100 parts?|Cinq machines font cinq pièces en cinq minutes. Combien de minutes pour 100 pièces avec 100 machines ?
مئة|100|100
خمس|5|5
عشر|10|10
سلمى أطول من ريم وريم أطول من ليلى. من الأقصر؟|Salma is taller than Reem who is taller than Layla. Who is shortest?|Salma est plus grande que Reem qui est plus grande que Layla. Qui est la plus petite ?
ليلى|Layla|Layla
سلمى|Salma|Salma
ريم|Reem|Reem`.split('\n').map(row=>row.split('|'))
const mathWords=`Missing number|Nombre manquant|Compare successive differences.|Compare les écarts successifs.
Find x|Trouve x|Subtract 7, then divide by 3.|Soustrais 7 puis divise par 3.
Board squares|Cases de l’échiquier|Eight rows of eight squares.|Huit rangées de huit cases.
Powers|Puissances|Evaluate each power separately.|Calcule chaque puissance séparément.
Sequence|Suite|Add the two preceding terms.|Additionne les deux termes précédents.
Square area|Aire du carré|Multiply the side by itself.|Multiplie le côté par lui-même.
Halving|Moitié|Halve 80 and 6 separately.|Divise 80 et 6 séparément par deux.
Pattern|Suite|Double each time.|Double à chaque étape.
Order of operations|Priorités|Multiply first.|Multiplie en premier.
Square root|Racine carrée|Which number squared gives 169?|Quel nombre au carré donne 169 ?
Find x|Trouve x|Add 9 and divide by 5.|Ajoute 9 puis divise par 5.
Square numbers|Carrés|Square the number after 5.|Calcule le carré du nombre après 5.
Percentage|Pourcentage|Add 10% and half of that.|Additionne 10 % et sa moitié.
Angles|Angles|Subtract both angles from 180.|Soustrais les deux angles de 180.
Exponent|Exposant|Count the factors of 2.|Compte les facteurs 2.
Difference of squares|Différence de carrés|Multiply the sum by the difference.|Multiplie la somme par la différence.
Series|Somme|Make ten pairs of 21.|Forme dix paires de somme 21.
Factorial|Factorielle|Cancel factors 1 to 4.|Simplifie les facteurs de 1 à 4.
Equation|Équation|Expand then subtract 2x.|Développe puis soustrais 2x.
Roots|Racines|Add the squares before taking the root.|Additionne les carrés avant de prendre la racine.
Alternating pattern|Suite alternée|Alternate multiplying by 3 and subtracting 1.|Alterne multiplication par 3 et soustraction de 1.
Remainder|Reste|Subtract the largest multiple of 11 below 137.|Soustrais le plus grand multiple de 11 inférieur à 137.
Pairs|Paires|Multiply 9 by 8 and halve it.|Multiplie 9 par 8 puis divise par 2.
Positive root|Racine positive|Find factors of 84 differing by 5.|Trouve deux facteurs de 84 dont la différence vaut 5.`.split('\n')
mathWords.forEach((line,i)=>{
 const [a,b,c,d]=line.split('|'),[title,,,n,hint,why]=puzzles[i]
 phrases.push([title,a,b],[hint,c,d],[why,c+' '+n,d+' '+n])
})
phrases.push(['أكملت جميع الألغاز!','All solved!','Tout est résolu !'],['كش','Check','Échec'],['لاعب','Player','Joueur'])
phrases.push(['الرقعة الحمراء','Red board','Échiquier rouge'],['الأبيض والأسود','Black and white','Noir et blanc'])
phrases.sort((a,b)=>b[0].length-a[0].length)
const original=new WeakMap()
function translate(node){
  if(node.nodeType===3){
    const parent=node.parentElement
    if(!parent||parent.closest('script,style,#nickname,#avatar,#typeface,#language'))return
    if(!original.has(node))original.set(node,node.data)
    let value=original.get(node)
    if(language.value!=='ar'&&/[\u0600-\u06ff]/.test(value)){
      for(const entry of phrases)value=value.replaceAll(entry[0],entry[language.value==='en'?1:2])
    }
    if(node.data!==value)node.data=value
  }else for(const child of node.childNodes)translate(child)
}
function setLanguage(){
  document.documentElement.lang=language.value
  document.documentElement.dir=language.value==='ar'?'rtl':'ltr'
  translate(document.body)
  try{localStorage.setItem('naqlaLang',language.value)}catch{}
}
language.onchange=setLanguage
setLanguage()
new MutationObserver(records=>records.forEach(r=>r.addedNodes.forEach(translate))).observe(document.body,{subtree:true,childList:true})





