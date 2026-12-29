# Suivi de la mémorisation du Coran (v1.27)

Application web gratuite (PWA) pour suivre la mémorisation et la révision du Coran des enfants, sourate par sourate, en riwaya Warsh ou Hafs. Elle s'installe sur l'écran d'accueil du téléphone. Interface en arabe.

*(النسخة العربية أسفل هذه الصفحة · Arabic version below)*

## Contenu du dépôt
- `www/` : l'application, à publier telle quelle sur Cloudflare Pages (avec `_worker.js` et `_routes.json`, qui font fonctionner le téléchargement audio).
- `firestore.rules` : règles de la base Firebase, à copier dans l'onglet *Rules*. Elles donnent à l'application ses droits habituels et au propriétaire (page `www/admin.html`) la gestion des familles.
- `LICENSE` : licence PolyForm Noncommercial 1.0.0 (usage non commercial : personnel, familial, associatif, caritatif).

## Installation automatique (Windows)
Sous Windows, un installateur fait tout à votre place : projet Firebase, base de données, publication sur Cloudflare Pages et création de la famille.
1. Ouvrez le [guide d'installation](https://quran-hifz-manuel.pages.dev/installation), section « Installation automatique », cliquez sur **Télécharger hifz-installateur** et décompressez le zip entièrement dans un nouveau dossier.
2. Double-cliquez sur `Installer-Hifz.bat` (il télécharge Node.js tout seul si besoin).
3. Suivez la page qui s'ouvre : connexion Google, connexion Cloudflare, puis 3 clics dans l'administration.

L'application est téléchargée depuis la dernière release de ce dépôt (le zip du dossier `www`). Pour mettre à jour : publiez une nouvelle release, puis utilisez « Mettre à jour » dans l'installateur.
Sans Windows, ou pour tout contrôler vous-même, suivez l'installation manuelle ci-dessous.

## Installation en bref
1. **Télécharger** le zip dans **Releases** et le décompresser.
2. **Cloudflare Pages** : *Create application → Continue to Pages → Direct Upload*, puis glisser le dossier `www` et cliquer *Deploy*. Noter l'adresse `….pages.dev`.
3. **Firebase** : créer un projet, puis une base **Firestore** (mode production). Coller `firestore.rules` dans *Règles* et cliquer *Publier*.
4. **Firebase** : enregistrer une application Web et noter `apiKey` et `projectId`.
5. **Firebase Authentication** : activer **Google**, puis ajouter l'adresse `….pages.dev` aux **domaines autorisés**.
6. Ouvrir `….pages.dev/admin`, se connecter avec Google et **devenir propriétaire tout de suite**.
7. **Créer une famille**, puis envoyer le **lien parents** ou le **QR** aux membres de la famille.
8. Sur chaque téléphone : ouvrir le lien, puis **installer l'application** sur l'écran d'accueil.

Le détail de chaque étape suit ci-dessous.

# Installation en détail

## Avant de commencer
- **Il faut** : un compte Google (gratuit), un ordinateur et environ 30 minutes. Tout est gratuit : offre gratuite de Cloudflare et plan **Spark** de Firebase, sans carte bancaire.
- **Le principe** : vous créez votre propre copie de l'application, avec un site sur **Cloudflare Pages** (l'application) et une base **Firebase** (les données de vos familles). Personne d'autre, ni l'auteur, n'a accès à vos données.
- **Télécharger** : prenez `quran-hifz-tracker-v1.27.zip` dans l'onglet **Releases** de ce dépôt, puis décompressez-le. Il contient `www/` (l'application) et `firestore.rules` (les règles de sécurité).
- Les noms de boutons sont donnés en français, avec l'anglais entre parenthèses. Les écrans de Cloudflare et Firebase changent parfois : suivez le sens plus que la position exacte.

Ordre des étapes : **Cloudflare → Firebase → administration → téléphones**.

## 1. Cloudflare : mettre l'application en ligne
1. Créez un compte gratuit sur [dash.cloudflare.com](https://dash.cloudflare.com) (ou connectez-vous). Ouvrez **Workers & Pages** (Compute) et cliquez **Create application**.
2. ⚠️ **Piège** : l'écran « Upload your static files » crée un *Worker*, et avec lui le téléchargement audio ne marche pas. Cliquez **Continue to Pages** en haut de la page.
3. Sur l'écran « Select a method », cliquez de nouveau **Continue to Pages**, en bas.
4. Choisissez **Direct Upload** (glisser-déposer). Ne liez pas le projet à GitHub.
5. Donnez un nom au projet (par exemple `quran-hifz`) et cliquez **Create project**. L'adresse sera du type `quran-hifz-xyz.pages.dev` : **notez-la**.
6. Glissez **le dossier `www` lui-même** dans la zone. `_worker.js` et `_routes.json` doivent être à la racine, car ils servent au téléchargement audio. L'avertissement « _routes.json is an experimental feature » est normal.
7. Cliquez **Deploy site**.
8. Quand « Success! » s'affiche, ouvrez `https://…pages.dev` : l'application doit apparaître.

## 2. Firebase : la base de données
1. Allez sur [console.firebase.google.com](https://console.firebase.google.com), cliquez **Créer un projet** (Create a project) et donnez-lui un nom (par exemple `hifz-famille`).
2. Écran Gemini : facultatif, cliquez **Continuer**.
3. **Google Analytics** : désactivez-le (inutile ici), puis cliquez **Créer un projet**.
4. Quand « Votre projet Firebase est prêt » s'affiche, cliquez **Continuer**.
5. Dans le menu de gauche : **Bases de données et stockage** (Databases) → **Firestore**.
6. Dans **Firestore**, cliquez **Créer une base de données** (Create database), puis choisissez l'édition **Standard** (Standard edition).
7. Laissez l'ID `(default)` et choisissez l'emplacement **eur3 (Europe)**, ou le plus proche de vous. Ce choix est définitif. Cliquez **Suivant**.
8. Laissez **Démarrer en mode de production**, cliquez **Suivant** puis **Créer**. L'écran « Sauvegardes planifiées » est facultatif.
9. Une fois la base créée, ouvrez l'onglet **Règles** (Rules).
10. Dans le dossier décompressé, ouvrez `firestore.rules` (il est **à côté** du dossier `www`, pas dedans) avec un éditeur de texte et copiez tout son contenu. Dans l'onglet **Règles** de Firebase, dans l'éditeur, sélectionnez tout (Ctrl+A), collez, puis cliquez **Publier** (Publish).
11. **Enregistrer une application Web** : roue dentée → **Paramètres du projet** → **Général** → « Vos applications », cliquez l'icône **`</>`** (Web).
12. Donnez un pseudo (par exemple `hifz-web`), **ne cochez pas** Firebase Hosting, puis cliquez **Enregistrer l'application**.
13. Dans le bloc `firebaseConfig`, notez seulement **`apiKey`** et **`projectId`**. Cliquez ensuite **Accéder à la console**.
14. **Connexion Google de l'administrateur** : menu **Authentication** → **Commencer** (Get started).
15. Dans « Sign-in method », choisissez **Google**.
16. Activez-le, choisissez votre e-mail d'assistance (obligatoire), puis cliquez **Enregistrer**.
17. **Autoriser votre site** : **Authentication** → **Paramètres** → **Domaines autorisés** → **Ajouter un domaine**.
18. Saisissez l'adresse Cloudflare **sans `https://` ni `/`** (par exemple `quran-hifz-xyz.pages.dev`), puis cliquez **Ajouter**.
**Optionnel : seulement si vous voulez installer l'administration comme appli sur votre téléphone (étapes 19 à 21).** Sans elles, `/admin` fonctionne normalement dans le navigateur.
19. **Relais de connexion Google (iPhone et Android)** : dans l'admin installée en appli, la connexion Google passe par votre propre site (`/__/auth/…`, relayé par `_worker.js`). Dans Cloudflare : **Workers et Pages** (Workers & Pages) → votre projet → **Paramètres** (Settings) → **Variables et secrets** (Variables and Secrets) → **Ajouter** (Add) : nom `FIREBASE_PROJECT_ID`, type *Texte* (Text), valeur = votre **identifiant de projet** Firebase (Project ID). Redéployez ensuite `www`.
20. **Dans Google Cloud (ce n'est ni Firebase ni Cloudflare)** : allez sur console.cloud.google.com, connectez-vous avec le même compte Google que Firebase et choisissez le **même projet** (même nom que dans Firebase). Ensuite : **API et services** (APIs & Services) → **Identifiants** (Credentials) → ouvrez l'**ID client OAuth 2.0** de type *Application Web* créé par Firebase (« Web client (auto created by Google Service) »). Dans **URI de redirection autorisés** (Authorized redirect URIs), ajoutez `https://VOTRE-SITE.pages.dev/__/auth/handler` (adresse complète, avec `https://`), puis **Enregistrer** (Save). Gardez l'adresse existante en `….firebaseapp.com/__/auth/handler`. Les changements peuvent prendre quelques minutes.
21. Le domaine de votre site doit être dans **Authentication → Paramètres → Domaines autorisés** (étapes 17-18).

## 3. La page d'administration
1. Ouvrez `https://VOTRE-SITE.pages.dev/admin` et saisissez le **Project ID** et la **clé API** notés plus haut. Le bouton en haut de la page change la langue (français ou arabe).
2. Cliquez **Se connecter avec Google**. La première fois, cliquez aussi **Devenir propriétaire du projet avec ce compte** : ce sera le seul compte autorisé à administrer.

   > ⚠️ **Important** : le premier compte Google connecté devient propriétaire. Faites-le **tout de suite** après avoir publié les règles, et ne partagez pas l'adresse `/admin` avant.
3. **Créer une famille** : donnez un nom (pour vous y retrouver) et réglez les options de départ, dont `canDownload`, le téléchargement complet de l'audio et du mushaf. Cliquez ensuite **Créer la famille**. Le code est un secret aléatoire long : ne le publiez pas.
4. La fiche de la famille montre les réglages, le **lien parents** avec son **QR code**, la liste des enfants et une sauvegarde complète (JSON). Le mode avancé permet de corriger les données d'un enfant.

## 4. Liens et installation sur les téléphones
1. Dans la fiche famille, cliquez **Copier** sur « Lien parents » (ou faites scanner le QR) et envoyez-le aux membres de la famille. Ce lien contient le secret de la famille : ne l'envoyez qu'à eux.
2. **Android (Chrome)** : ouvrez le lien → menu **⋮** → **Installer l'application** (ou « Ajouter à l'écran d'accueil »).
3. **iPhone (Safari uniquement)** : ouvrez le lien → bouton **Partager** → **Sur l'écran d'accueil** → **Ajouter**.

Les identifiants Firebase ne sont jamais dans le code. Ils sont dans le lien de la famille et restent dans le navigateur de chaque utilisateur.

## 5. Mises à jour
Une mise à jour n'est jamais obligatoire. Quand une nouvelle version sort dans **Releases** :
1. Téléchargez-la et décompressez-la.
2. Dans Cloudflare, ouvrez votre projet → **Deployments** → **Create deployment**.
3. Glissez de nouveau le dossier `www`, en gardant `_worker.js` et `_routes.json`.

Les données Firebase ne sont pas touchées. Les téléphones se mettent à jour à l'ouverture suivante. Si une nouvelle version modifie `firestore.rules`, les notes de version le signalent : il faut alors republier les règles.

## 6. Problèmes courants
- **« auth/unauthorized-domain »** à la connexion Google : le domaine du site manque dans Firebase → Authentication → Paramètres → Domaines autorisés (étape 2.17). Vérifiez l'orthographe exacte.
- **« permission denied »** dans l'admin : les règles ne sont pas publiées (étape 2.10), ou vous n'êtes pas connecté avec le compte propriétaire.
- **`/admin` affiche l'application** : redéployez `www` (`admin.html` doit y être), puis ouvrez la page en navigation privée.
- **Le téléchargement audio échoue** : le projet Cloudflare a été créé comme *Worker* au lieu de *Pages*, ou `_worker.js` / `_routes.json` manquent à la racine. Refaites l'étape 1.
- **Ancien écran après une mise à jour** : fermez complètement l'application et rouvrez-la deux fois, ou ouvrez le lien dans le navigateur.
- *Optionnel* : vous pouvez restreindre votre clé API à l'adresse de votre site (Google Cloud Console → Identifiants). Ce n'est pas nécessaire au fonctionnement.

# Autres informations

## Écoute et mushaf
- Audio : `cdn.islamic.network` et `everyayah.com` (choix dans les réglages). Les huitièmes viennent toujours de `everyayah.com`.
- Écoute en direct ou depuis l'appareil après téléchargement (hors ligne).
- Bouton 📖 : page du mushaf (Warsh ou Hafs) avec la sourate ou le huitième coloré et suivi du verset pendant l'écoute. Les pages viennent de `cdn.quran.ws` (tracé du Complexe du Roi Fahd, positions des versets de quran.ws sous CC BY 4.0), avec repli sur `raw.githubusercontent.com`. Elles ne passent pas par votre site.

## Rester dans les offres gratuites
- **Firebase** (gratuit : 50 000 lectures, 20 000 écritures, 20 000 suppressions par jour) : synchronisation adaptative de 20 à 300 s, regroupement des modifications, un document par enfant. Un compte Firebase suffit pour plus de 50 familles.
- **Cloudflare Pages** (fichiers illimités, fonctions 100 000 requêtes par jour) : seul le téléchargement complet depuis `cdn.islamic.network` passe par votre site (`_worker.js`). Activez `canDownload` (dans la page admin) pour un nombre limité de familles seulement.

Les quotas et prix peuvent changer : vérifiez les pages officielles.

## Remarques
- Les données de chaque famille sont dans le projet Firebase de son hébergeur, qui peut les consulter dans la console.
- Sécurité : l'accès repose sur le code famille secret ; gardez-le long, aléatoire et privé.
- Les pages du mushaf s'affichent dans l'application (bouton 📖), mais elles ne sont pas stockées dans ce dépôt : elles sont chargées à l'ouverture depuis `cdn.quran.ws` (tracé du Complexe du Roi Fahd, CC BY 4.0), avec repli sur `raw.githubusercontent.com`, puis gardées en cache sur l'appareil (60 dernières pages, ou le mushaf complet si `canDownload`). Les récitations viennent aussi de services externes. Les deux sont soumis aux conditions de leurs fournisseurs.
- Polices Amiri et Cairo : licence SIL OFL (voir `www/fonts/`).

---

# برنامج متابعة حفظ القرآن الكريم (الإصدار 1.27)

برنامج مجاني لمتابعة حفظ الأبناء ومراجعتهم سورةً سورة، برواية ورش أو حفص، يعمل على الهاتف كتطبيق (PWA).

## محتوى الحزمة
- `www/` : ملفات البرنامج، وهو المجلد الذي تنشره على Cloudflare Pages. انشره كاملاً بكل ملفاته (ومنها `_worker.js` و`_routes.json` اللذان يشغّلان تنزيل التلاوات).
- `firestore.rules` : قواعد قاعدة البيانات التي تنسخها إلى Firebase. تعطي البرنامج صلاحياته المعتادة، وتعطي المالك (صفحة `www/admin.html`) إدارة الأسر.
- `LICENSE` : الترخيص.

## التثبيت التلقائي (Windows)
على ويندوز يقوم المثبّت بكل شيء: مشروع Firebase وقاعدة البيانات والنشر على Cloudflare Pages وإنشاء العائلة.
1. افتح [دليل التثبيت](https://quran-hifz-manuel.pages.dev/installation) في قسم «التثبيت التلقائي»، واضغط **تحميل hifz-installateur** ثم فكّ ضغط الملف كاملاً في مجلد جديد.
2. انقر مرتين على `Installer-Hifz.bat` (ينزّل Node.js تلقائياً عند الحاجة).
3. اتبع الصفحة التي تفتح: الدخول إلى Google ثم Cloudflare ثم ثلاث نقرات في الإدارة.

يُنزَّل البرنامج من آخر إصدار (Release) في هذا المستودع (ملف zip لمجلد `www`). للتحديث: انشر إصداراً جديداً ثم اختر «تحديث» في المثبّت.
بدون ويندوز، أو للتحكم في كل شيء بنفسك، اتبع التثبيت اليدوي أدناه.

## ملخص التثبيت
1. **نزّل** الملف من **Releases** وفُكّ ضغطه.
2. **Cloudflare Pages**: Create application ← Continue to Pages ← Direct Upload، ثم اسحب مجلد `www` واضغط Deploy. دوّن العنوان `….pages.dev`.
3. **Firebase**: أنشئ مشروعاً وقاعدة **Firestore** (وضع الإنتاج)، والصق `firestore.rules` في Règles ثم Publier.
4. **Firebase**: سجّل تطبيق ويب ودوّن `apiKey` و`projectId`.
5. **Firebase Authentication**: فعّل **Google** وأضف `….pages.dev` إلى **النطاقات المصرّح بها**.
6. افتح `….pages.dev/admin` وادخل بحساب Google و**كن المالك فوراً**.
7. **أنشئ أسرة** وأرسل **رابط الأهل** أو **رمز QR** لأفرادها.
8. على كل هاتف: افتح الرابط و**ثبّت البرنامج** على الشاشة الرئيسية.

التفاصيل الكاملة لكل خطوة أدناه.

# التثبيت بالتفصيل

## قبل البدء
- **تحتاج إلى**: حساب Google (مجاني)، وحاسوب، ونحو 30 دقيقة. كل شيء مجاني: الباقة المجانية من Cloudflare وخطة **Spark** من Firebase، دون بطاقة بنكية.
- **الفكرة**: تنشئ نسختك الخاصة من البرنامج: موقعاً على **Cloudflare Pages** (البرنامج) وقاعدة بيانات على **Firebase** (بيانات أسرك). لا أحد غيرك، ولا المطوّر، يصل إلى بياناتك.
- **التحميل**: نزّل `quran-hifz-tracker-v1.27.zip` من تبويب **Releases** في هذا المستودع وفُكّ ضغطه. فيه `www/` (البرنامج) و`firestore.rules` (قواعد الأمان).
- قد تتغيّر شاشات Cloudflare وFirebase قليلاً مع الوقت: اتبع المعنى لا الموضع بالضبط.

ترتيب الخطوات: **Cloudflare ← Firebase ← الإدارة ← الهواتف**.

## 1. Cloudflare: نشر البرنامج على الإنترنت
1. أنشئ حساباً مجانياً على [dash.cloudflare.com](https://dash.cloudflare.com) (أو سجّل الدخول). افتح **Workers & Pages** واضغط **Create application**.
2. ⚠️ **تنبيه مهم**: شاشة « Upload your static files » تنشئ *Worker* ولا يعمل معها تحميل الصوتيات. اضغط **Continue to Pages** أعلى الصفحة.
3. في شاشة « Select a method » اضغط مرة أخرى **Continue to Pages** أسفل الصفحة.
4. اختر **Direct Upload** (سحب وإفلات). لا تربطه بـ GitHub.
5. اختر اسماً للمشروع (مثلاً `quran-hifz`) واضغط **Create project**. سيكون العنوان مثل `quran-hifz-xyz.pages.dev`: **دوّنه**.
6. اسحب **مجلد `www` نفسه** إلى المنطقة. يجب أن يكون `_worker.js` و`_routes.json` في الجذر (لتحميل الصوتيات). تحذير « _routes.json is an experimental feature » عادي.
7. اضغط **Deploy site**.
8. عند ظهور « Success! » افتح `https://…pages.dev`: يجب أن يظهر البرنامج.

## 2. Firebase: قاعدة البيانات
1. ادخل إلى [console.firebase.google.com](https://console.firebase.google.com) واضغط **Créer un projet** (Create a project) واختر اسماً (مثلاً `hifz-famille`).
2. شاشة Gemini: اختيارية، اضغط **Continuer**.
3. **Google Analytics**: عطّله (غير مطلوب) ثم اضغط **Créer un projet**.
4. عند ظهور « Votre projet Firebase est prêt » اضغط **Continuer**.
5. من القائمة اليسرى: **Bases de données et stockage** (Databases) ← **Firestore**.
6. في **Firestore** اضغط **Créer une base de données** (Create database) ثم اختر النسخة **Standard** (Standard edition).
7. اترك المعرّف `(default)` واختر الموقع **eur3 (Europe)** أو الأقرب إليك. لا يمكن تغييره لاحقاً. اضغط **Suivant**.
8. اترك **Démarrer en mode de production** واضغط **Suivant** ثم **Créer** (شاشة « Sauvegardes planifiées » اختيارية).
9. بعد إنشاء القاعدة افتح تبويب **Règles** (Rules).
10. في المجلد بعد فك الضغط افتح `firestore.rules` (هو **بجانب** مجلد `www` وليس بداخله) بمحرر نصوص وانسخ كامل محتواه. في تبويب **Règles** (القواعد) في Firebase، في المحرر حدّد الكل (Ctrl+A) والصق، ثم اضغط **Publier** (Publish).
11. **تسجيل تطبيق ويب**: أيقونة الترس ← **Paramètres du projet** ← **Général** ← « Vos applications »، اضغط أيقونة **`</>`** (Web).
12. اختر اسماً (مثلاً `hifz-web`) و**لا تحدّد** Firebase Hosting، ثم اضغط **Enregistrer l'application**.
13. في الكتلة `firebaseConfig` دوّن قيمتين فقط: **`apiKey`** و**`projectId`**. ثم اضغط **Accéder à la console**.
14. **دخول Google للمسؤول**: قائمة **Authentication** ← **Commencer** (Get started).
15. في « Sign-in method » اختر **Google**.
16. فعّله واختر بريدك للدعم (إلزامي) ثم **Enregistrer**.
17. **السماح بموقعك**: **Authentication** ← **Paramètres** ← **Domaines autorisés** ← **Ajouter un domaine**.
18. اكتب عنوان موقعك على Cloudflare **بدون `https://` ولا `/`** (مثال: `quran-hifz-xyz.pages.dev`) ثم **Ajouter**.
**اختياري: فقط إذا أردت تثبيت الإدارة كتطبيق على هاتفك (الخطوات 19 إلى 21).** بدونها تعمل `/admin` عادياً في المتصفح.
19. **تمرير تسجيل الدخول بـ Google (iPhone وAndroid)**: في الإدارة المثبّتة كتطبيق يمر الدخول بحساب Google عبر موقعك نفسه (`/__/auth/…` يمرّره `_worker.js`). في Cloudflare: **Workers & Pages** ← مشروعك ← **Settings** ← **Variables and Secrets** ← **Add**: الاسم `FIREBASE_PROJECT_ID`، النوع *Text*، القيمة = **Project ID** في Firebase. ثم أعد نشر `www`.
20. **في Google Cloud (وليس Firebase ولا Cloudflare)**: افتح console.cloud.google.com بحساب Google نفسه المستعمل في Firebase واختر **المشروع نفسه**. ثم: **APIs & Services** ← **Credentials** ← افتح **OAuth 2.0 Client ID** من نوع *Web application* الذي أنشأه Firebase. في **Authorized redirect URIs** أضف `https://موقعك.pages.dev/__/auth/handler` (العنوان كاملاً مع `https://`) ثم **Save**. أبقِ العنوان الموجود `….firebaseapp.com/__/auth/handler`. قد يستغرق التغيير دقائق.
21. يجب أن يكون نطاق موقعك ضمن **Authentication ← Paramètres ← Domaines autorisés** (الخطوتان 17 و18).

## 3. صفحة الإدارة
1. افتح `https://موقعك.pages.dev/admin` وأدخل **Project ID** و**مفتاح API**. يمكنك تغيير اللغة (فرنسي / عربي) بالزر في الأعلى.
2. اضغط **Se connecter avec Google**. في المرة الأولى اضغط أيضاً **Devenir propriétaire du projet avec ce compte**: سيكون هذا الحساب الوحيد المخوَّل بالإدارة.

   > ⚠️ **تنبيه**: أول حساب Google يدخل يصبح المالك. افعل ذلك **فور** نشر القواعد، ولا تشارك عنوان `/admin` قبل ذلك.
3. **إنشاء أسرة**: اكتب اسماً (للتمييز فقط) واضبط الخيارات الأولية (ومنها `canDownload`: التحميل الكامل للصوت والمصحف) ثم **Créer la famille**. الرمز سرّ عشوائي طويل: لا تنشره علناً.
4. تعرض بطاقة الأسرة: الإعدادات، و**رابط الأهل** مع **رمز QR**، وقائمة الأطفال، ونسخة احتياطية كاملة (JSON). الوضع المتقدم يتيح تصحيح بيانات الطفل.

## 4. الروابط والتثبيت على الهواتف
1. في بطاقة الأسرة اضغط **نسخ** على « رابط الأهل » (أو دعهم يمسحون رمز QR) وأرسله لأفراد الأسرة فقط، لأنه يحتوي سرّها.
2. **أندرويد (Chrome)**: افتح الرابط ← القائمة **⋮** ← **تثبيت التطبيق** (أو « إضافة إلى الشاشة الرئيسية »).
3. **آيفون (Safari فقط)**: افتح الرابط ← زر **مشاركة** ← **إضافة إلى الشاشة الرئيسية** ← **إضافة**.

## 5. التحديثات
التحديث ليس إلزامياً. عند صدور نسخة جديدة في **Releases**: نزّلها وفُكّ ضغطها، ثم في Cloudflare افتح مشروعك ← **Deployments** ← **Create deployment** واسحب مجلد `www` من جديد (مع `_worker.js` و`_routes.json`). بيانات Firebase لا تتأثر، وتتحدّث الهواتف عند الفتح التالي. إذا تغيّر `firestore.rules` في نسخة جديدة فستذكره ملاحظات الإصدار، فأعد نشر القواعد.

## 6. مشاكل شائعة
- **« auth/unauthorized-domain »** عند دخول Google: نطاق موقعك غير مضاف في Domaines autorisés (الخطوة 2.17). تحقق من الإملاء.
- **« permission denied »** في الإدارة: لم تُنشر القواعد (الخطوة 2.10) أو لم تدخل بحساب المالك.
- **`/admin` يعرض البرنامج**: أعد نشر `www` (يجب أن يكون `admin.html` بداخله) ثم افتح الصفحة في نافذة تصفح خاصة.
- **فشل تحميل الصوتيات**: أُنشئ المشروع كـ *Worker* بدل *Pages*، أو `_worker.js` / `_routes.json` غير موجودين في الجذر. أعد الخطوة 1.
- **شاشة قديمة بعد التحديث**: أغلق البرنامج تماماً وأعد فتحه مرتين، أو افتح الرابط في المتصفح.
- *اختياري*: يمكنك تقييد مفتاح API بعنوان موقعك (Google Cloud Console ← Identifiants). هذا غير ضروري.

# معلومات أخرى

## الاستماع
- الصوت من خادمين تختار بينهما من الإعدادات: `cdn.islamic.network` و`everyayah.com`.
- تختار القارئ لكل رواية ولكل خادم.
- الأثمان تُجلب دائماً من `everyayah.com`.
- طريقتان: استماع مباشر عبر الإنترنت، أو استماع من الجهاز بعد التنزيل (دون اتصال).
- تُعرض التلاوات المحمّلة وتُحذف من الإعدادات.

## المصحف 📖
- زر 📖 في كل سورة وفي كل ثمن يفتح صفحة المصحف برواية الطفل (ورش أو حفص)، مع تلوين السورة أو الثمن، وتتبّع الآية أثناء الاستماع وتقليب الصفحات تلقائياً.
- الصفحات من `cdn.quran.ws` (رسم مجمع الملك فهد لطباعة المصحف الشريف، ومواضع الآيات من quran.ws بترخيص CC BY 4.0)، واحتياطياً من `raw.githubusercontent.com`.
- تُحفظ على الجهاز آخر 60 صفحة مفتوحة. تحميل المصحف كاملاً (نحو 100 ميجابايت) متاح لمن عنده `canDownload`.
- من الإعدادات ⚙ «صفحات المصحف»: عدد الصفحات المحفوظة وحجمها لكل رواية ولكل حزب، وحذفها (حزب أو رواية أو الكل)، وتحميل المصحف كاملاً.
- إذا لم يستجب `cdn.quran.ws` خلال 6 ثوانٍ تُجلب الصفحة من `raw.githubusercontent.com`.
- الصفحات لا تمر عبر موقعك.

## المظهر
- من الإعدادات ⚙ «المظهر»: نهاري أو ليلي أو تلقائي (يتبع إعداد الهاتف). يُحفظ على هذا الجهاز فقط.

## ليبقى ضمن الباقات المجانية

**Firebase** (الباقة المجانية: 50 ألف قراءة و20 ألف كتابة و20 ألف حذف يومياً): صُمّم التطبيق لتقليص العمليات إلى أدنى حد: المزامنة متكيّفة من 20 إلى 300 ثانية، وتبقى كل 300 ثانية والصفحة مخفية، وتجميع التعديلات في كتابة واحدة بعد ثانية واحدة، وقراءة واحدة لكل دورة مزامنة خاملة، ووثيقة واحدة لكل طفل (الأهداف والإعدادات داخلها). وبحسب تقديراتنا للاستعمال المعتاد يتّسع حساب Firebase واحد لأكثر من 50 أسرة.

**Cloudflare Pages** (الباقة المجانية: ملفات الموقع بلا حدّ للنطاق الترددي، والوظائف 100 ألف طلب يومياً):
- تنزيل ملفات السور كاملة من `cdn.islamic.network` يمر عبر موقعك (الملف `_worker.js`) فيحسب طلباً واحداً لكل ملف، ولا يخصم من رصيد بالنقاط.
- الاستماع المباشر، والتنزيل من `everyayah.com`، يأتيان من خادم الصوت دون المرور بموقعك، فلا يستهلكان منه.
- لذلك فعّل `canDownload` (من صفحة الإدارة) لعدد محدود من الأسر فقط. وتستطيع بقية الأسر الاستماع مباشرة أو التنزيل من `everyayah.com`.

الحصص والأسعار قابلة للتغيير من مزوّديها، فراجع صفحاتهم الرسمية.

## ملاحظات
- بيانات كل أسرة تُحفظ في مشروع Firebase الخاص بصاحب الاستضافة، وهو قادر على الاطلاع عليها من لوحة Firebase.
- المقاطع الصوتية تُجلب من خادمين خارجيين (`cdn.islamic.network` و`everyayah.com`) ولا تخصّنا، وتخضع لشروط مزوّديها.
- صفحات المصحف تُعرض داخل البرنامج (زر 📖)، لكنها غير محفوظة في هذا المستودع: تُجلب عند فتحها من `cdn.quran.ws` (رسم مجمع الملك فهد، CC BY 4.0) واحتياطياً من `raw.githubusercontent.com`، ثم تُحفظ على الجهاز (آخر 60 صفحة، أو المصحف كاملاً لمن عنده `canDownload`). والتلاوات كذلك من خوادم خارجية، وكلاهما يخضع لشروط مزوّديه.

