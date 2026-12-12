export const SITE = 'https://sparkparking.gr'
export const CONTACT_EMAIL = 'sales@sparkparking.gr'
export const SOCIALS = [
  { id: 'facebook', name: 'Facebook', url: 'https://www.facebook.com/sParkParkingGR' },
  { id: 'instagram', name: 'Instagram', url: 'https://www.instagram.com/sparkparking.gr' },
  { id: 'tiktok', name: 'TikTok', url: 'https://www.tiktok.com/@spark.parking' },
  { id: 'linkedin', name: 'LinkedIn', url: 'https://www.linkedin.com/company/spark-parking-gr' },
]
export const PRIVACY_EMAIL = 'privacy@sparkparking.gr'

export const COMPANY = {
  vatNumber: '176108920',
  legalName: { el: 'Κωνσταντίνος Θωμασιάδης', en: 'Konstantinos Thomasiadis' },
  taxOffice: { el: 'ΔΟΥ Βέροιας', en: 'Veria Tax Office' },
  courts: { el: 'Θεσσαλονίκης', en: 'Thessaloniki' },
}

export const RETENTION = { logDays: 30, auditMonths: 24, financialYears: 10 }

export const INTEREST = {
  endpoint: 'https://n8n.sparkparking.gr/webhook/spark-interest',
  turnstileSiteKey: '0x4AAAAAAGUcn6jg09ZvMwQv',
  turnstileScript: 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit',
}

export const LAST_UPDATED = '2026-12-08'

export const AUDIENCES = ['drivers', 'business']
export const AUDIENCE_DIR = { drivers: '', business: 'business/' }
export const pagePath = (locale, audience) => `${locale.path}${AUDIENCE_DIR[audience]}`

export const LOCALES = {
  el: {
    code: 'el',
    label: 'Ελληνικά',
    short: 'ΕΛ',
    path: '/',
    dir: '',
    fonts: ['manrope-latin.woff2', 'manrope-greek.woff2'],
    meta: {
      imageAlt: 'Λογότυπο sPark',
      siteDescription:
        'Δωρεάν και επί πληρωμή χώροι στάθμευσης κοντά σου ή στον προορισμό σου, σε όλη την Ελλάδα.',
      appDescription:
        'Εφαρμογή που δείχνει πού υπάρχουν χώροι στάθμευσης κοντά σου ή κοντά στον προορισμό σου, δωρεάν και επί πληρωμή, σε όλη την Ελλάδα. Δεν δείχνει αν υπάρχει ελεύθερη θέση εκείνη τη στιγμή.',
      serviceName: 'Προβολή πάρκινγκ στο sPark',
      serviceType: 'Καταχώριση και προβολή επιχειρήσεων στάθμευσης',
      audienceName: 'Επιχειρήσεις πάρκινγκ',
      trialOffer: 'Δωρεάν δοκιμαστική περίοδος',
      country: 'Ελλάδα',
      cities: ['Αθήνα', 'Θεσσαλονίκη'],
      driversPageName: 'sPark για οδηγούς',
      businessPageName: 'sPark για επιχειρήσεις πάρκινγκ',
      home: 'Αρχική',
    },
    nav: { drivers: 'Για οδηγούς', business: 'Για επιχειρήσεις' },
    audience: { drivers: 'Για οδηγούς', business: 'Για επιχειρήσεις', label: 'Επιλογή κοινού' },
    themeToggle: 'Εναλλαγή θέματος',
    langLabel: 'Γλώσσα',
    drivers: {
      meta: {
        title: 'sPark: Πάρκινγκ κοντά σου, δωρεάν και επί πληρωμή χώροι',
        description:
          'Δες από πριν πού να παρκάρεις. Το sPark δείχνει δωρεάν και επί πληρωμή χώρους στάθμευσης κοντά σου ή στον προορισμό σου, σε όλη την Ελλάδα.',
        ogDescription:
          'Δωρεάν και επί πληρωμή χώροι στάθμευσης κοντά σου ή στον προορισμό σου, σε όλη την Ελλάδα.',
      },
      eyebrow: 'Για οδηγούς · εφαρμογή για κινητό',
      headline: 'Δες από πριν πού να παρκάρεις, κοντά σου ή στον προορισμό σου.',
      sub: 'Το sPark δείχνει σε έναν χάρτη τους χώρους στάθμευσης γύρω από εκεί που πας: δημόσιους δωρεάν χώρους και πάρκινγκ επί πληρωμή, με απόσταση και οδηγίες, σε όλη την Ελλάδα.',
      cta1: 'Μπες στη λίστα αναμονής',
      cta2: 'Δες πώς λειτουργεί',
      badges: {
        label: 'Σύντομα στα καταστήματα εφαρμογών',
        soon: 'Σύντομα στο',
        appStore: 'App Store',
        googlePlay: 'Google Play',
      },
      chips: ['Δωρεάν χρήση', 'Δωρεάν και επί πληρωμή χώροι', 'Σε όλη την Ελλάδα'],
      what: {
        eyebrow: 'Με μια ματιά',
        title: 'Τι είναι το sPark;',
        def: 'Το sPark είναι δωρεάν εφαρμογή για κινητά που δείχνει πού υπάρχουν χώροι στάθμευσης κοντά σου ή κοντά στον προορισμό σου. Βλέπεις μαζί δημόσιους δωρεάν χώρους και πάρκινγκ επί πληρωμή, με την απόσταση και οδηγίες, ώστε να ξέρεις πού θα πας πριν ξεκινήσεις.',
        note: 'Σημείωση: το sPark δείχνει πού υπάρχουν χώροι στάθμευσης. Δεν δείχνει αν υπάρχει ελεύθερη θέση εκείνη τη στιγμή.',
        factsLabel: 'Βασικά στοιχεία',
        facts: [
          ['Τι δείχνει', 'Δωρεάν και επί πληρωμή χώρους στάθμευσης'],
          ['Πού', 'Σε όλη την Ελλάδα, με τους περισσότερους χώρους σε Αθήνα και Θεσσαλονίκη'],
          ['Κινητά', 'iPhone (iOS) και Android'],
          ['Κόστος', 'Δωρεάν για οδηγούς'],
          ['Κυκλοφορία', 'Σύντομα στο App Store και στο Google Play'],
        ],
      },
      stepsEyebrow: 'Πώς λειτουργεί',
      stepsTitle: 'Πώς βρίσκεις πάρκινγκ με το sPark',
      steps: [
        {
          n: '01',
          t: 'Γράψε πού πας',
          d: 'Μια διεύθυνση, μια περιοχή ή ένα μέρος, όπως «Σύνταγμα» ή «Λευκός Πύργος». Ή απλώς «κοντά μου».',
        },
        {
          n: '02',
          t: 'Δες τους χώρους γύρω του',
          d: 'Δωρεάν και επί πληρωμή σε μία λίστα, ταξινομημένοι με βάση την απόσταση από τον προορισμό σου.',
        },
        {
          n: '03',
          t: 'Πάτα «Οδηγίες»',
          d: 'Η πλοήγηση ανοίγει προς τον χώρο που διάλεξες. Ξεκινάς ξέροντας πού θα αφήσεις το αυτοκίνητο.',
        },
      ],
      featEyebrow: 'Γιατί sPark',
      featTitle: 'Όλο το πάρκινγκ της περιοχής σε μία λίστα.',
      featSub: 'Δωρεάν και επί πληρωμή μαζί, για να διαλέξεις αυτό που σου ταιριάζει.',
      features: [
        {
          t: 'Δωρεάν και επί πληρωμή μαζί',
          d: 'Δημόσιοι δωρεάν χώροι και πάρκινγκ επιχειρήσεων στον ίδιο χάρτη.',
        },
        {
          t: 'Γύρω από τον προορισμό σου',
          d: 'Όχι μόνο εκεί που είσαι τώρα. Βλέπεις τι υπάρχει εκεί που πας.',
        },
        {
          t: 'Απόσταση και οδηγίες',
          d: 'Για κάθε χώρο βλέπεις πόσο απέχει και ανοίγεις οδηγίες με ένα πάτημα.',
        },
        {
          t: 'Σε όλη την Ελλάδα',
          d: 'Από την Αθήνα και τη Θεσσαλονίκη ως την Πάτρα και το Ηράκλειο.',
        },
      ],
      scope: {
        does: {
          t: 'Τι κάνει το sPark',
          items: [
            'Δείχνει πού υπάρχουν χώροι στάθμευσης κοντά σου ή στον προορισμό σου',
            'Ξεχωρίζει τους δωρεάν από τους επί πληρωμή',
            'Δίνει απόσταση και οδηγίες προς κάθε χώρο',
          ],
        },
        doesnt: {
          t: 'Τι δεν κάνει',
          items: [
            'Δεν ξέρει αν υπάρχει ελεύθερη θέση εκείνη τη στιγμή',
            'Δεν κρατάει θέση για σένα',
            'Δεν αντικαθιστά τα σήματα και τους κανόνες στάθμευσης του δρόμου',
          ],
        },
      },
      cities: {
        eyebrow: 'Πόλεις',
        title: 'Πάρκινγκ σε Αθήνα, Θεσσαλονίκη και σε όλη την Ελλάδα',
        sub: 'Το sPark λειτουργεί σε όλη τη χώρα. Οι περισσότεροι χώροι είναι σε Αθήνα και Θεσσαλονίκη.',
        athens: {
          t: 'Πάρκινγκ στην Αθήνα',
          d: 'Γράψε την περιοχή που πας και δες δωρεάν και επί πληρωμή χώρους γύρω της, για ψώνια, φαγητό, συναυλίες ή το λιμάνι.',
          chips: [
            'Σύνταγμα',
            'Μοναστηράκι',
            'Ψυρρή',
            'Κολωνάκι',
            'Γκάζι',
            'Πειραιάς',
            'Κηφισιά',
            'Γλυφάδα',
          ],
        },
        thessaloniki: {
          t: 'Πάρκινγκ στη Θεσσαλονίκη',
          d: 'Γράψε την περιοχή που πας και δες δωρεάν και επί πληρωμή χώρους γύρω της, για το κέντρο, την παραλία ή μια βόλτα στα ανατολικά.',
          chips: [
            'Λαδάδικα',
            'Αριστοτέλους',
            'Λευκός Πύργος',
            'Άνω Πόλη',
            'ΑΠΘ και ΔΕΘ',
            'Καλαμαριά',
            'Πυλαία',
          ],
        },
        more: 'Και σε Πάτρα, Ηράκλειο, Λάρισα, Βόλο, Ιωάννινα, Καβάλα, Χανιά, Ρόδο και όπου αλλού πας.',
      },
      faq: {
        eyebrow: 'Συχνές ερωτήσεις',
        title: 'Ό,τι ρωτάνε οι οδηγοί για το sPark',
        items: [
          [
            'Τι είναι το sPark;',
            'Το sPark είναι δωρεάν εφαρμογή για iPhone και Android που δείχνει πού υπάρχουν χώροι στάθμευσης κοντά σου ή κοντά στον προορισμό σου: δημόσιους δωρεάν χώρους και πάρκινγκ επί πληρωμή, σε όλη την Ελλάδα.',
          ],
          [
            'Δείχνει το sPark αν υπάρχει ελεύθερη θέση;',
            'Όχι. Το sPark δείχνει πού υπάρχουν χώροι στάθμευσης, όχι αν υπάρχει ελεύθερη θέση εκείνη τη στιγμή. Έτσι ξέρεις από πριν πού να πας, και έχεις ήδη τον επόμενο χώρο στη λίστα.',
          ],
          [
            'Πόσο κοστίζει;',
            'Για τους οδηγούς η εφαρμογή είναι δωρεάν. Τα πάρκινγκ επί πληρωμή χρεώνουν με τις δικές τους τιμές, ενώ οι δημόσιοι δωρεάν χώροι δεν χρεώνουν.',
          ],
          [
            'Σε ποιες πόλεις λειτουργεί;',
            'Σε όλη την Ελλάδα. Οι περισσότεροι χώροι είναι σε Αθήνα και Θεσσαλονίκη, και η κάλυψη μεγαλώνει καθώς μπαίνουν νέοι χώροι και επιχειρήσεις.',
          ],
          [
            'Πού βρίσκω δωρεάν πάρκινγκ στην Αθήνα ή στη Θεσσαλονίκη;',
            'Γράψε στο sPark την περιοχή που πας, για παράδειγμα «Σύνταγμα» ή «Λαδάδικα», και διάλεξε «Δωρεάν». Θα δεις τους δημόσιους δωρεάν χώρους γύρω της με την απόσταση.',
          ],
          [
            'Πώς βρίσκω πάρκινγκ κοντά στον προορισμό μου;',
            'Γράφεις τον προορισμό στην αναζήτηση, βλέπεις τους χώρους γύρω του με την απόσταση, διαλέγεις έναν και πατάς «Οδηγίες».',
          ],
          [
            'Πότε κυκλοφορεί η εφαρμογή;',
            'Σύντομα στο App Store και στο Google Play. Μπες στη λίστα αναμονής για να σου στείλουμε email τη μέρα που θα κυκλοφορήσει.',
          ],
        ],
      },
      ctaHead: 'Μάθε πρώτος πότε κυκλοφορεί.',
      ctaSub:
        'Σύντομα στο App Store και στο Google Play. Μπες στη λίστα αναμονής και θα σε ειδοποιήσουμε.',
    },
    business: {
      meta: {
        title: 'Έχεις επιχείρηση πάρκινγκ; Προβολή στο sPark, δωρεάν δοκιμή',
        description:
          'Δείξε το πάρκινγκ σου στους οδηγούς πριν ξεκινήσουν. Πίνακας ελέγχου για τιμές, ωράριο και παροχές. Ξεκίνα με δωρεάν δοκιμαστική περίοδο.',
        ogDescription:
          'Δείξε το πάρκινγκ σου στους οδηγούς πριν ξεκινήσουν. Ξεκίνα με δωρεάν δοκιμαστική περίοδο.',
      },
      eyebrow: 'Για επιχειρήσεις · πίνακας ελέγχου',
      headline: 'Έχεις επιχείρηση πάρκινγκ; Οι οδηγοί σε βρίσκουν πριν ξεκινήσουν.',
      sub: 'Το sPark δείχνει το πάρκινγκ σου σε όσους ψάχνουν πού να σταθμεύσουν κοντά στην περιοχή σου, με απόσταση και οδηγίες ως την είσοδο. Τιμές, ωράριο και παροχές τα ενημερώνεις εσύ από έναν πίνακα ελέγχου.',
      cta1: 'Κλείσε παρουσίαση',
      cta2: 'Δες πώς λειτουργεί',
      chips: ['Δωρεάν δοκιμαστική περίοδος', 'Χωρίς κόστος εγκατάστασης', 'Ακύρωση όποτε θες'],
      what: {
        eyebrow: 'Με μια ματιά',
        title: 'Τι κερδίζει ένα πάρκινγκ από το sPark;',
        def: 'Το sPark είναι εφαρμογή στάθμευσης για οδηγούς σε όλη την Ελλάδα. Οι επιχειρήσεις πάρκινγκ εμφανίζονται στον χάρτη της με τα δικά τους στοιχεία, ώστε οι οδηγοί να τις βλέπουν τη στιγμή που σχεδιάζουν πού θα αφήσουν το αυτοκίνητο.',
        factsLabel: 'Βασικά στοιχεία για επιχειρήσεις',
        facts: [
          ['Για ποιον', 'Υπαίθρια και υπόγεια πάρκινγκ επί πληρωμή'],
          ['Τι εμφανίζεται', 'Διεύθυνση, είσοδος, ωράριο, τιμές, παροχές'],
          ['Διαχείριση', 'Online πίνακας ελέγχου, από υπολογιστή ή κινητό'],
          ['Κόστος', 'Δωρεάν δοκιμαστική περίοδος, μετά μηνιαία συνδρομή'],
          ['Περιοχή', 'Όλη η Ελλάδα'],
        ],
      },
      stepsEyebrow: 'Πώς λειτουργεί',
      stepsTitle: 'Στον χάρτη του sPark σε τρία βήματα',
      steps: [
        {
          n: '01',
          t: 'Κλείσε μια παρουσίαση',
          d: 'Σου δείχνουμε τον πίνακα ελέγχου σε 20 λεπτά και ανοίγουμε τον λογαριασμό σου.',
        },
        {
          n: '02',
          t: 'Πρόσθεσε τους χώρους σου',
          d: 'Διεύθυνση και είσοδος, ωράριο, τιμές και παροχές για κάθε σημείο που λειτουργείς.',
        },
        {
          n: '03',
          t: 'Οι οδηγοί σε βλέπουν',
          d: 'Εμφανίζεσαι σε όσους ψάχνουν κοντά σου και βλέπεις προβολές και πατήματα «Οδηγίες».',
        },
      ],
      featEyebrow: 'Ο πίνακας ελέγχου',
      featTitle: 'Ό,τι χρειάζεσαι για να σε βρίσκουν.',
      features: [
        {
          t: 'Προβολή τη στιγμή της απόφασης',
          d: 'Ο οδηγός σε βλέπει όταν σχεδιάζει τη διαδρομή, όχι όταν έχει ήδη φτάσει.',
        },
        {
          t: 'Τιμές και ωράριο από ένα σημείο',
          d: 'Αλλάζεις ό,τι χρειάζεται και ενημερώνεται αμέσως στην εφαρμογή.',
        },
        {
          t: 'Πολλά σημεία, ένας λογαριασμός',
          d: 'Αν έχεις περισσότερα πάρκινγκ, τα διαχειρίζεσαι μαζί, με πολλούς διαχειριστές.',
        },
        { t: 'Αναλύσεις', d: 'Προβολές και πατήματα «Οδηγίες» ανά σημείο και ανά ημέρα.' },
      ],
      trial: {
        t: 'Δωρεάν δοκιμαστική περίοδος',
        d: 'Δοκίμασε το sPark χωρίς κόστος και χωρίς δέσμευση. Αν δεν σου κάνει, σταματάς με ένα email.',
        steps: [
          'Παρουσίαση 20 λεπτών',
          'Ενεργοποίηση του λογαριασμού σου',
          'Δοκιμαστική περίοδος χωρίς χρέωση',
        ],
      },
      faq: {
        eyebrow: 'Συχνές ερωτήσεις',
        title: 'Ό,τι ρωτάνε οι επιχειρήσεις πάρκινγκ',
        items: [
          [
            'Πόσο κοστίζει για μια επιχείρηση πάρκινγκ;',
            'Ξεκινάς με δωρεάν δοκιμαστική περίοδο, χωρίς κόστος εγκατάστασης. Μετά συνεχίζεις με μηνιαία συνδρομή, αν θέλεις. Τις τιμές τις βλέπουμε μαζί στην παρουσίαση.',
          ],
          [
            'Τι στοιχεία του πάρκινγκ βλέπουν οι οδηγοί;',
            'Όνομα, διεύθυνση και είσοδο, ωράριο, τιμές και παροχές, όπως τα ορίζεις εσύ στον πίνακα ελέγχου.',
          ],
          [
            'Δείχνει το sPark πόσες θέσεις έχω ελεύθερες;',
            'Όχι. Οι οδηγοί βλέπουν πού είναι το πάρκινγκ σου και τα στοιχεία του, όχι πόσες θέσεις είναι ελεύθερες εκείνη τη στιγμή.',
          ],
          [
            'Χρειάζομαι εξοπλισμό ή αισθητήρες;',
            'Όχι. Αρκεί ένας υπολογιστής ή ένα κινητό για τον πίνακα ελέγχου.',
          ],
          [
            'Σε ποιες πόλεις μπορώ να μπω;',
            'Σε όλη την Ελλάδα. Οι περισσότεροι οδηγοί είναι σε Αθήνα και Θεσσαλονίκη.',
          ],
        ],
      },
      ctaHead: 'Δείξε το πάρκινγκ σου σε όσους ψάχνουν κοντά σου.',
      ctaSub: 'Ξεκίνα με δωρεάν δοκιμαστική περίοδο και μια παρουσίαση 20 λεπτών.',
    },
    interest: {
      eyebrow: 'Εκδήλωση ενδιαφέροντος',
      drivers: {
        title: 'Μπες στη λίστα αναμονής',
        sub: 'Άφησε το email σου και θα σου στείλουμε μήνυμα τη μέρα που το sPark θα είναι στο App Store και στο Google Play.',
        submit: 'Μπες στη λίστα αναμονής',
        success: 'Είσαι στη λίστα! Σου στείλαμε email επιβεβαίωσης.',
      },
      business: {
        title: 'Κλείσε παρουσίαση',
        sub: 'Πες μας λίγα λόγια για τον χώρο σου και θα επικοινωνήσουμε μαζί σου για μια παρουσίαση 20 λεπτών.',
        submit: 'Στείλε το αίτημα',
        success:
          'Λάβαμε το αίτημά σου! Θα επικοινωνήσουμε σύντομα. Σου στείλαμε και email επιβεβαίωσης.',
      },
      fields: {
        email: 'Email',
        fullName: 'Ονοματεπώνυμο',
        city: 'Πόλη',
        os: 'Κινητό',
        osNone: 'Επίλεξε',
        osAndroid: 'Android',
        osIos: 'iPhone (iOS)',
        osBoth: 'Και τα δύο',
        businessName: 'Όνομα επιχείρησης',
        phone: 'Τηλέφωνο',
        address: 'Διεύθυνση χώρου',
        spaces: 'Αριθμός θέσεων',
        currentSetup: 'Πώς διαχειρίζεσαι σήμερα τον χώρο;',
        notes: 'Σχόλια',
      },
      optional: 'προαιρετικό',
      consentBefore:
        'Συμφωνώ να επεξεργαστεί το sPark τα στοιχεία μου για να με ενημερώσει και να επικοινωνήσει μαζί μου, όπως περιγράφεται στην ',
      consentLink: 'Πολιτική απορρήτου',
      consentAfter: '.',
      sending: 'Αποστολή…',
      checking: 'Ολοκληρώνεται ο έλεγχος ασφαλείας…',
      errors: {
        invalid: 'Έλεγξε τα στοιχεία της φόρμας και δοκίμασε ξανά.',
        verify: 'Ο έλεγχος ασφαλείας δεν ολοκληρώθηκε. Δοκίμασε ξανά.',
        rate: 'Πολλές προσπάθειες σε λίγο χρόνο. Περίμενε λίγα δευτερόλεπτα και δοκίμασε ξανά.',
        server: 'Κάτι πήγε στραβά από τη μεριά μας. Δοκίμασε ξανά σε λίγο ή γράψε μας στο',
        network: 'Δεν ήταν δυνατή η σύνδεση. Έλεγξε τη σύνδεσή σου και δοκίμασε ξανά.',
      },
      noscript: 'Η φόρμα χρειάζεται JavaScript. Μπορείς επίσης να μας γράψεις στο',
    },
    legal: {
      privacy: 'Πολιτική απορρήτου',
      terms: 'Όροι χρήσης',
      'delete-account': 'Διαγραφή λογαριασμού',
      updated: 'Τελευταία ενημέρωση',
      toc: 'Περιεχόμενα',
      home: 'Αρχική σελίδα sPark',
      footerLabel: 'Νομικά',
    },
    footer: {
      tag: 'Κάνε το παρκάρισμα έξυπνο.',
      desc: 'Χώροι στάθμευσης κοντά σου ή στον προορισμό σου, δωρεάν και επί πληρωμή, σε όλη την Ελλάδα.',
      driversTitle: 'Οδηγοί',
      driversLinks: [
        'Μπες στη λίστα αναμονής',
        'Πώς λειτουργεί',
        'Αθήνα και Θεσσαλονίκη',
        'Συχνές ερωτήσεις',
      ],
      businessTitle: 'Επιχειρήσεις',
      businessLinks: ['Πώς λειτουργεί', 'Κλείσε παρουσίαση', 'Συχνές ερωτήσεις'],
      contactTitle: 'Επικοινωνία',
      followOn: 'Ακολούθησέ μας στο',
      followTitle: 'Ακολούθησέ μας',
      contactNote: 'Οδηγοί και επιχειρήσεις, στείλτε μας email και θα σας απαντήσουμε άμεσα.',
      generalSubject: 'sPark — γενική επικοινωνία',
      rights: '© 2026 sPark. Με επιφύλαξη παντός δικαιώματος.',
      place: 'Για όλη την Ελλάδα',
    },
    phone: {
      label: 'Οθόνη της εφαρμογής sPark με χώρους στάθμευσης κοντά στα Λαδάδικα',
      caption: 'Δείγμα οθόνης με ενδεικτικά ονόματα χώρων',
      search: 'πάρκινγκ κοντά στα Λαδάδικα',
      areas: '4 χώροι στάθμευσης',
      swipe: 'Σύρε για λίστα',
      tabs: ['Κοντά', 'Δωρεάν', 'Επί πληρωμή'],
      free: 'Δωρεάν',
      paid: 'Επί πληρωμή',
      directions: 'Οδηγίες',
      places: [
        { n: 'Πάρκινγκ Λαδάδικα', paid: true, d: '160 μ.' },
        { n: 'Δημόσιος χώρος Φράγκων', paid: false, d: '420 μ.' },
        { n: 'Port Parking', paid: true, d: '550 μ.' },
        { n: 'Ανοιχτός χώρος Κατούνη', paid: false, d: '700 μ.' },
      ],
    },
    dash: {
      label: 'Πίνακας ελέγχου sPark για επιχειρήσεις πάρκινγκ',
      caption: 'Δείγμα πίνακα ελέγχου με ενδεικτικά νούμερα',
      nav: ['Επισκόπηση', 'Χώροι', 'Τιμές και ωράριο', 'Παροχές', 'Διαχειριστές', 'Αναλύσεις'],
      title: 'Πίνακας ελέγχου',
      overview: 'Επισκόπηση',
      snapshot: 'Πώς σε βλέπουν οι οδηγοί αυτή την εβδομάδα.',
      kpis: [
        { l: 'Χώροι', v: '3' },
        { l: 'Προβολές στον χάρτη', v: '1.240' },
        { l: 'Πατήματα «Οδηγίες»', v: '186' },
      ],
      chart: 'Προβολές · τελευταίες 7 ημέρες',
    },
  },

  en: {
    code: 'en',
    label: 'English',
    short: 'EN',
    path: '/en/',
    dir: 'en',
    fonts: ['manrope-latin.woff2', 'sora-latin.woff2'],
    meta: {
      imageAlt: 'sPark logo',
      siteDescription: 'Free and paid parking places near you or your destination, across Greece.',
      appDescription:
        'An app that shows where parking places are near you or near your destination, free and paid, across Greece. It does not show whether a space is free at that moment.',
      serviceName: 'Parking listing on sPark',
      serviceType: 'Listing and promotion of parking businesses',
      audienceName: 'Parking businesses',
      trialOffer: 'Free trial period',
      country: 'Greece',
      cities: ['Athens', 'Thessaloniki'],
      driversPageName: 'sPark for drivers',
      businessPageName: 'sPark for parking businesses',
      home: 'Home',
    },
    nav: { drivers: 'For drivers', business: 'For businesses' },
    audience: { drivers: 'For drivers', business: 'For businesses', label: 'Choose audience' },
    themeToggle: 'Toggle color theme',
    langLabel: 'Language',
    drivers: {
      meta: {
        title: 'sPark: Parking near you, free and paid places',
        description:
          'See where to park before you set off. sPark shows free and paid parking places near you or your destination, across Greece.',
        ogDescription: 'Free and paid parking places near you or your destination, across Greece.',
      },
      eyebrow: 'For drivers · mobile app',
      headline: 'See where to park before you set off, near you or at your destination.',
      sub: 'sPark shows the parking places around where you’re going on one map: free public spaces and paid car parks, with distance and directions, across Greece.',
      cta1: 'Join the waitlist',
      cta2: 'See how it works',
      badges: {
        label: 'Coming soon to the app stores',
        soon: 'Coming soon to',
        appStore: 'App Store',
        googlePlay: 'Google Play',
      },
      chips: ['Free to use', 'Free and paid places', 'Across Greece'],
      what: {
        eyebrow: 'At a glance',
        title: 'What is sPark?',
        def: 'sPark is a free mobile app that shows where parking places are near you or near your destination. You see free public spaces and paid car parks together, with distance and directions, so you know where you’re heading before you leave.',
        note: 'Note: sPark shows where parking places are. It does not show whether a space is free at that moment.',
        factsLabel: 'Key facts',
        facts: [
          ['What it shows', 'Free and paid parking places'],
          ['Where', 'Across Greece, with most places in Athens and Thessaloniki'],
          ['Phones', 'iPhone (iOS) and Android'],
          ['Cost', 'Free for drivers'],
          ['Release', 'Coming soon to the App Store and Google Play'],
        ],
      },
      stepsEyebrow: 'How it works',
      stepsTitle: 'How to find parking with sPark',
      steps: [
        {
          n: '01',
          t: 'Type where you’re going',
          d: 'An address, an area or a place, like “Syntagma” or “White Tower”. Or just “near me”.',
        },
        {
          n: '02',
          t: 'See the places around it',
          d: 'Free and paid in one list, sorted by distance from your destination.',
        },
        {
          n: '03',
          t: 'Tap “Directions”',
          d: 'Navigation opens towards the place you picked. You set off knowing where you’ll leave the car.',
        },
      ],
      featEyebrow: 'Why sPark',
      featTitle: 'All the parking in the area in one list.',
      featSub: 'Free and paid together, so you can pick what suits you.',
      features: [
        {
          t: 'Free and paid together',
          d: 'Free public spaces and business car parks on the same map.',
        },
        {
          t: 'Around your destination',
          d: 'Not only where you are right now. You see what’s there where you’re going.',
        },
        {
          t: 'Distance and directions',
          d: 'For each place you see how far it is and open directions with one tap.',
        },
        {
          t: 'Across Greece',
          d: 'From Athens and Thessaloniki to Patras and Heraklion.',
        },
      ],
      scope: {
        does: {
          t: 'What sPark does',
          items: [
            'Shows where parking places are near you or your destination',
            'Tells free places from paid ones',
            'Gives distance and directions to each place',
          ],
        },
        doesnt: {
          t: 'What it doesn’t do',
          items: [
            'It doesn’t know whether a space is free at that moment',
            'It doesn’t hold a space for you',
            'It doesn’t replace street signs and parking rules',
          ],
        },
      },
      cities: {
        eyebrow: 'Cities',
        title: 'Parking in Athens, Thessaloniki and across Greece',
        sub: 'sPark works across the country. Most places are in Athens and Thessaloniki.',
        athens: {
          t: 'Parking in Athens',
          d: 'Type the area you’re going to and see free and paid places around it, for shopping, food, concerts or the port.',
          chips: [
            'Syntagma',
            'Monastiraki',
            'Psyrri',
            'Kolonaki',
            'Gazi',
            'Piraeus',
            'Kifisia',
            'Glyfada',
          ],
        },
        thessaloniki: {
          t: 'Parking in Thessaloniki',
          d: 'Type the area you’re going to and see free and paid places around it, for the centre, the waterfront or a walk in the east.',
          chips: [
            'Ladadika',
            'Aristotelous',
            'White Tower',
            'Ano Poli',
            'AUTh and TIF',
            'Kalamaria',
            'Pylaia',
          ],
        },
        more: 'And in Patras, Heraklion, Larissa, Volos, Ioannina, Kavala, Chania, Rhodes and wherever else you go.',
      },
      faq: {
        eyebrow: 'FAQ',
        title: 'What drivers ask about sPark',
        items: [
          [
            'What is sPark?',
            'sPark is a free app for iPhone and Android that shows where parking places are near you or near your destination: free public spaces and paid car parks, across Greece.',
          ],
          [
            'Does sPark show whether a space is free?',
            'No. sPark shows where parking places are, not whether a space is free at that moment. That way you know in advance where to go, and you already have the next place on your list.',
          ],
          [
            'How much does it cost?',
            'The app is free for drivers. Paid car parks charge their own prices, while free public spaces don’t charge.',
          ],
          [
            'Which cities does it cover?',
            'All of Greece. Most places are in Athens and Thessaloniki, and coverage grows as new places and businesses join.',
          ],
          [
            'Where do I find free parking in Athens or Thessaloniki?',
            'Type the area you’re going to in sPark, for example “Syntagma” or “Ladadika”, and choose “Free”. You’ll see the free public spaces around it with their distance.',
          ],
          [
            'How do I find parking near my destination?',
            'Type your destination in the search, see the places around it with their distance, pick one and tap “Directions”.',
          ],
          [
            'When does the app launch?',
            'Coming soon to the App Store and Google Play. Join the waitlist and we’ll email you the day it launches.',
          ],
        ],
      },
      ctaHead: 'Be the first to know when it launches.',
      ctaSub:
        'Coming soon to the App Store and Google Play. Join the waitlist and we’ll let you know.',
    },
    business: {
      meta: {
        title: 'Run a parking business? Get listed on sPark, free trial',
        description:
          'Show your parking to drivers before they set off. A dashboard for prices, hours and amenities. Start with a free trial period.',
        ogDescription:
          'Show your parking to drivers before they set off. Start with a free trial period.',
      },
      eyebrow: 'For businesses · dashboard',
      headline: 'Run a parking business? Drivers find you before they set off.',
      sub: 'sPark shows your parking to people looking for somewhere to park near you, with distance and directions to the entrance. You update prices, hours and amenities yourself from a dashboard.',
      cta1: 'Book a demo',
      cta2: 'See how it works',
      chips: ['Free trial period', 'No setup fee', 'Cancel anytime'],
      what: {
        eyebrow: 'At a glance',
        title: 'What does a parking business get from sPark?',
        def: 'sPark is a parking app for drivers across Greece. Parking businesses appear on its map with their own details, so drivers see them at the moment they’re planning where to leave the car.',
        factsLabel: 'Key facts for businesses',
        facts: [
          ['Who it’s for', 'Outdoor and underground paid car parks'],
          ['What’s shown', 'Address, entrance, hours, prices, amenities'],
          ['Management', 'Online dashboard, from a computer or a phone'],
          ['Cost', 'Free trial period, then a monthly subscription'],
          ['Area', 'All of Greece'],
        ],
      },
      stepsEyebrow: 'How it works',
      stepsTitle: 'On the sPark map in three steps',
      steps: [
        {
          n: '01',
          t: 'Book a demo',
          d: 'We show you the dashboard in 20 minutes and set up your account.',
        },
        {
          n: '02',
          t: 'Add your places',
          d: 'Address and entrance, hours, prices and amenities for each site you run.',
        },
        {
          n: '03',
          t: 'Drivers see you',
          d: 'You appear to people searching near you, and you see views and “Directions” taps.',
        },
      ],
      featEyebrow: 'The dashboard',
      featTitle: 'Everything you need to be found.',
      features: [
        {
          t: 'Visibility at the moment of decision',
          d: 'Drivers see you while planning the route, not once they’ve already arrived.',
        },
        {
          t: 'Prices and hours in one place',
          d: 'Change what you need and it updates in the app straight away.',
        },
        {
          t: 'Many sites, one account',
          d: 'If you run more than one car park, you manage them together, with several administrators.',
        },
        { t: 'Analytics', d: 'Views and “Directions” taps per site and per day.' },
      ],
      trial: {
        t: 'Free trial period',
        d: 'Try sPark at no cost and with no commitment. If it isn’t for you, you stop with one email.',
        steps: ['A 20-minute demo', 'Your account is activated', 'A trial period with no charge'],
      },
      faq: {
        eyebrow: 'FAQ',
        title: 'What parking businesses ask',
        items: [
          [
            'How much does it cost for a parking business?',
            'You start with a free trial period, with no setup fee. After that you continue with a monthly subscription, if you want to. We go through the prices together in the demo.',
          ],
          [
            'What details of the car park do drivers see?',
            'Name, address and entrance, hours, prices and amenities, as you set them in the dashboard.',
          ],
          [
            'Does sPark show how many spaces I have free?',
            'No. Drivers see where your car park is and its details, not how many spaces are free at that moment.',
          ],
          [
            'Do I need equipment or sensors?',
            'No. A computer or a phone is enough for the dashboard.',
          ],
          [
            'Which cities can I join in?',
            'All of Greece. Most drivers are in Athens and Thessaloniki.',
          ],
        ],
      },
      ctaHead: 'Show your parking to people searching near you.',
      ctaSub: 'Start with a free trial period and a 20-minute demo.',
    },
    interest: {
      eyebrow: 'Register your interest',
      drivers: {
        title: 'Join the waitlist',
        sub: 'Leave your email and we’ll message you the day sPark is available on the App Store and Google Play.',
        submit: 'Join the waitlist',
        success: 'You’re on the list! We’ve sent you a confirmation email.',
      },
      business: {
        title: 'Book a demo',
        sub: 'Tell us a little about your parking and we’ll get in touch to set up a 20-minute demo.',
        submit: 'Send request',
        success:
          'We’ve received your request and will be in touch soon. We’ve also sent you a confirmation email.',
      },
      fields: {
        email: 'Email',
        fullName: 'Full name',
        city: 'City',
        os: 'Phone',
        osNone: 'Choose',
        osAndroid: 'Android',
        osIos: 'iPhone (iOS)',
        osBoth: 'Both',
        businessName: 'Business name',
        phone: 'Phone number',
        address: 'Facility address',
        spaces: 'Number of spaces',
        currentSetup: 'How do you manage the facility today?',
        notes: 'Comments',
      },
      optional: 'optional',
      consentBefore:
        'I agree that sPark may process my details to keep me informed and contact me, as described in the ',
      consentLink: 'Privacy Policy',
      consentAfter: '.',
      sending: 'Sending…',
      checking: 'Finishing the security check…',
      errors: {
        invalid: 'Please check the form and try again.',
        verify: 'The security check did not complete. Please try again.',
        rate: 'Too many attempts in a short time. Wait a few seconds and try again.',
        server: 'Something went wrong on our side. Please try again shortly or email us at',
        network: 'Could not connect. Check your connection and try again.',
      },
      noscript: 'The form needs JavaScript. You can also email us at',
    },
    legal: {
      privacy: 'Privacy Policy',
      terms: 'Terms of Use',
      'delete-account': 'Delete account',
      updated: 'Last updated',
      toc: 'Contents',
      home: 'sPark home page',
      footerLabel: 'Legal',
    },
    footer: {
      tag: 'Make Parking Smart.',
      desc: 'Parking places near you or your destination, free and paid, across Greece.',
      driversTitle: 'Drivers',
      driversLinks: ['Join the waitlist', 'How it works', 'Athens and Thessaloniki', 'FAQ'],
      businessTitle: 'Businesses',
      businessLinks: ['How it works', 'Book a demo', 'FAQ'],
      contactTitle: 'Contact',
      followOn: 'Follow us on',
      followTitle: 'Follow us',
      contactNote:
        'Whether you’re a driver or run a business, drop us an email — a real person will get back to you, not a bot.',
      generalSubject: 'sPark — general enquiry',
      rights: '© 2026 sPark. All rights reserved.',
      place: 'Made for all of Greece',
    },
    phone: {
      label: 'sPark app screen showing parking places near Ladadika',
      caption: 'Sample screen with illustrative place names',
      search: 'parking near Ladadika',
      areas: '4 parking places',
      swipe: 'Swipe for list',
      tabs: ['Nearby', 'Free', 'Paid'],
      free: 'Free',
      paid: 'Paid',
      directions: 'Directions',
      places: [
        { n: 'Ladadika Parking', paid: true, d: '160 m' },
        { n: 'Frangon public space', paid: false, d: '420 m' },
        { n: 'Port Parking', paid: true, d: '550 m' },
        { n: 'Katouni open lot', paid: false, d: '700 m' },
      ],
    },
    dash: {
      label: 'sPark dashboard for parking businesses',
      caption: 'Sample dashboard with illustrative numbers',
      nav: ['Overview', 'Places', 'Prices and hours', 'Amenities', 'Administrators', 'Analytics'],
      title: 'Dashboard',
      overview: 'Overview',
      snapshot: 'How drivers see you this week.',
      kpis: [
        { l: 'Places', v: '3' },
        { l: 'Map views', v: '1,240' },
        { l: '“Directions” taps', v: '186' },
      ],
      chart: 'Views · last 7 days',
    },
  },
}

export const LOCALE_CODES = Object.keys(LOCALES)
export const DEFAULT_LOCALE = 'el'
