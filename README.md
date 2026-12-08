# Suivi de la mémorisation du Coran (v1.27)

Application web gratuite (PWA) pour suivre la mémorisation et la révision du Coran des enfants, sourate par sourate, en riwaya Warsh ou Hafs. Elle s'installe sur l'écran d'accueil du téléphone. Interface en arabe.

*(النسخة العربية أسفل هذه الصفحة · Arabic version below)*

## Contenu du dépôt
- `www/` : l'application, à publier telle quelle sur Cloudflare Pages (avec `_worker.js` et `_routes.json`, qui font fonctionner le téléchargement audio).
- `firestore.rules` : règles de la base Firebase, à copier dans l'onglet Rules. Elles incluent la gestion de l'administrateur : la page `www/admin.html` (connexion Google ; le premier compte connecté devient propriétaire et peut créer, lister et supprimer les familles, avec liens et QR). **Important : le premier compte Google qui se connecte à `admin.html` devient propriétaire du projet. Connectez-vous donc vous-même tout de suite après avoir publié les règles, avant de partager l'adresse du site.** Ouvrez `https://VOTRE-SITE.pages.dev/admin.html` et ajoutez votre domaine `pages.dev` dans Firebase > Authentication > Domaines autorisés. Vous pouvez aussi créer les familles à la main dans la console.
- `LICENSE` : licence PolyForm Noncommercial 1.0.0 (usage non commercial : personnel, familial, associatif, caritatif).

## Ce qu'il faut
Un compte Google (pour Firebase et Cloudflare), un ordinateur ou un téléphone, et environ 20 à 30 minutes. **Chaque famille ou hébergeur crée son propre Firebase et son propre Cloudflare** : aucune donnée n'est partagée avec l'auteur.

## Installation en bref
1. Télécharger le dernier zip dans l'onglet **Releases** (ou le dépôt via *Code > Download ZIP*), puis le décompresser.
2. Créer un projet **Firebase**, activer **Firestore** (mode production), copier le contenu de `firestore.rules` dans l'onglet *Rules*, puis *Publish*.
3. Dans les paramètres du projet, enregistrer une application Web et noter le **Project ID** et la **Web API Key**.
4. Dans Firestore, créer la collection `families` et un document dont l'identifiant est **le code de votre famille** (long et aléatoire, au moins 12 caractères : lettres, chiffres, `-` ou `_`) avec le champ `state` (boolean) = `true`.
5. Créer un compte **Cloudflare**, puis *Workers & Pages > Create > Pages > Upload assets*, nommer le projet, glisser le **dossier `www`** lui-même (pas un zip) et cliquer *Deploy*. Ne pas le lier à GitHub.
6. Ouvrir `https://VOTRE-SITE.pages.dev/#pid=PROJECT_ID&key=API_KEY&code=CODE_FAMILLE` puis installer l'application sur l'écran d'accueil.

Les identifiants Firebase ne sont jamais dans le code : chaque utilisateur les saisit (ou les passe dans le lien ci-dessus) et ils restent dans son navigateur.

## Mise à jour
Télécharger la nouvelle version, puis dans Cloudflare : projet > *Deployments > Create deployment*, déposer de nouveau le dossier `www`.

## Écoute et mushaf
- Audio : `cdn.islamic.network` et `everyayah.com` (choix dans les réglages). Les huitièmes viennent toujours de `everyayah.com`.
- Écoute en direct ou depuis l'appareil après téléchargement (hors ligne).
- Bouton 📖 : page du mushaf (Warsh ou Hafs) avec la sourate ou le huitième coloré et suivi du verset pendant l'écoute. Les pages viennent de `cdn.quran.ws` (tracé du Complexe du Roi Fahd, positions des versets de quran.ws sous CC BY 4.0), avec repli sur `raw.githubusercontent.com`. Elles ne passent pas par votre site.

## Rester dans les offres gratuites
- **Firebase** (gratuit : 50 000 lectures, 20 000 écritures, 20 000 suppressions par jour) : synchronisation adaptative de 20 à 300 s, regroupement des modifications, un document par enfant. Un compte Firebase suffit pour plus de 50 familles.
- **Cloudflare Pages** (fichiers illimités, fonctions 100 000 requêtes par jour) : seul le téléchargement complet depuis `cdn.islamic.network` passe par votre site (`_worker.js`). Activez le champ `canDownload` (boolean = true) dans le document d'un nombre limité de familles.

Les quotas et prix peuvent changer : vérifiez les pages officielles.

## Remarques
- Les données de chaque famille sont dans le projet Firebase de son hébergeur, qui peut les consulter dans la console.
- Sécurité : l'accès repose sur le code famille secret ; gardez-le long, aléatoire et privé.
- L'application ne contient pas le texte du Coran (seulement noms des sourates, nombre de versets, découpage en huitièmes et hizb). Audio et pages du mushaf viennent de services externes soumis à leurs conditions.
- Polices Amiri et Cairo : licence SIL OFL (voir `www/fonts/`).

---

# برنامج متابعة حفظ القرآن الكريم (الإصدار 1.27)

برنامج مجاني لمتابعة حفظ الأبناء ومراجعتهم سورةً سورة، برواية ورش أو حفص، يعمل على الهاتف كتطبيق (PWA).

## محتوى الحزمة
- `www/` : ملفات البرنامج، وهو المجلد الذي تنشره على Cloudflare Pages. انشره كاملاً بكل ملفاته (ومنها `_worker.js` و`_routes.json` اللذان يشغّلان تنزيل التلاوات).
- `firestore.rules` : قواعد قاعدة البيانات التي تنسخها إلى Firebase، وفيها إدارة المالك لصفحة `www/admin.html` (دخول Google، أول حساب يصبح المالك). **تنبيه: أول حساب Google يدخل إلى `admin.html` يصبح مالك المشروع، فادخل بنفسك فور نشر القواعد وقبل مشاركة عنوان الموقع.**
- `LICENSE` : الترخيص.

## ما تحتاجه
حساب Google واحد للدخول إلى Firebase وإلى Cloudflare، وحاسوب أو هاتف، ونحو 20 إلى 30 دقيقة.

## ملخص التثبيت
1. أنشئ مشروعاً في Firebase وفعّل Firestore (وضع الإنتاج)، وانسخ محتوى `firestore.rules` في تبويب Rules ثم Publish.
2. من إعدادات المشروع انسخ **Project ID** و**Web API Key** (بتسجيل تطبيق ويب).
3. في Firestore أنشئ مجموعة `families` ووثيقة معرّفها **رمز عائلتك** (طويل وعشوائي) وفيها الحقل `state` (boolean) = `true`.
4. أنشئ حساباً في Cloudflare، ثم: Workers & Pages ← Create ← Pages ← Upload assets، وسمِّ المشروع، ثم اسحب المجلد `www` نفسه (لا الملف المضغوط) واضغط Deploy. لا تربطه بـ GitHub.
5. افتح الرابط: `https://موقعك.pages.dev/#pid=PROJECT_ID&key=API_KEY&code=FAMILY_CODE` ثم ثبّت البرنامج على الشاشة الرئيسية.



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
- لذلك فعّل الحقل `canDownload` (boolean = true) في وثيقة عدد محدود من الأسر فقط. وتستطيع بقية الأسر الاستماع مباشرة أو التنزيل من `everyayah.com`.

الحصص والأسعار قابلة للتغيير من مزوّديها، فراجع صفحاتهم الرسمية.

## ملاحظات
- بيانات كل أسرة تُحفظ في مشروع Firebase الخاص بصاحب الاستضافة، وهو قادر على الاطلاع عليها من لوحة Firebase.
- المقاطع الصوتية تُجلب من خادمين خارجيين (`cdn.islamic.network` و`everyayah.com`) ولا تخصّنا، وتخضع لشروط مزوّديها.
- لا يحتوي البرنامج نفسه على نص القرآن، فقط أسماء السور وأعداد الآيات وتقسيم الأثمان والأحزاب. صفحات المصحف تُجلب من `cdn.quran.ws` عند فتحها، وتخضع لشروط مزوّدها.
