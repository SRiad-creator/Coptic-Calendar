// ============================================================
// COPTIC ORTHODOX CALENDAR 2027 — DATA
// Coptic Years 1743–1744 AM (1743 AM is a Coptic Leap Year: 6 days of Nesi)
// ============================================================

const CALENDAR_DATA = [
    // ============================================================
    // JANUARY — Kiahk 23 to Tobe 23
    // ============================================================
    {
        month: 'January',
        year: 2027,
        firstWeekday: 5, // Friday (0=Sun)
        days: 31,
        copticStart: { month: 'Kiahk', day: 23 },
        copticTransitionDay: 9,
        copticNext: 'Tobe',
        synaxarium: [
            '02: St. Ignatius of Antioch',
            '03: St. John Kama',
            '06: Nativity Fast Ends',
            '07: Feast of the Nativity',
            '10: Pope Theonas (16th Pope)',
            '11: Children of Bethlehem',
            '12: St. John the Apostle',
            '14: Circumcision / St. Basil the Great',
            '17: St. Abraam of Scetis',
            '18: Paramouni of Theophany',
            '19: Theophany',
            '21: Miracle at Cana / St. Demiana & 40 Virgins',
            '22: St. Maximus',
            '24: St. Philotheus',
            '25: St. Domadius',
            '30: St. Anthony the Great',
            '31: St. Timothy the Apostle / Pope Cyril IV'
        ],
        quote: 'He became man that we might become divine.',
        quoteAuthor: 'St. Athanasius the Apostolic',
        scripture: '"For unto us a Child is born, unto us a Son is given." — Isaiah 9:6',
        fastingTip: 'The Nativity Fast ends January 6. Rejoice in the Incarnation!',
        feasts: [
            { day: 2, type: 'c', name: 'St. Ignatius of Antioch', icon: 'st_ignatius_antioch' },
            { day: 3, type: 'c', name: 'St. John Kama', icon: 'st_john_kama' },
            { day: 6, type: 'e', name: 'Nativity Fast Ends' },
            { day: 7, type: 'M', name: 'Feast of Nativity', icon: 'feast_nativity' },
            { day: 10, type: 'c', name: 'Pope Theonas', icon: 'pope_theonas' },
            { day: 11, type: 'c', name: 'Children of Bethlehem', icon: 'children_bethlehem' },
            { day: 12, type: 'c', name: 'St. John the Apostle', icon: 'st_john_apostle' },
            { day: 14, type: 'm', name: 'Circumcision', icon: 'feast_circumcision' },
            { day: 14, type: 'c', name: 'St. Basil the Great', icon: 'st_basil' },
            { day: 17, type: 'c', name: 'St. Abraam of Scetis', icon: 'st_abraam_scetis' },
            { day: 18, type: 'f', name: 'Paramouni of Theophany' },
            { day: 19, type: 'M', name: 'Theophany', icon: 'feast_theophany' },
            { day: 21, type: 'm', name: 'Miracle at Cana', icon: 'feast_cana' },
            { day: 21, type: 'c', name: 'St. Demiana & the 40 Virgins', icon: 'st_demiana' },
            { day: 22, type: 'c', name: 'St. Maximus', icon: 'st_maximus' },
            { day: 24, type: 'c', name: 'St. Philotheus', icon: 'st_philotheus' },
            { day: 25, type: 'c', name: 'St. Domadius', icon: 'st_domadius' },
            { day: 30, type: 'c', name: 'St. Anthony the Great', icon: 'st_anthony' },
            { day: 31, type: 'c', name: 'St. Timothy the Apostle', icon: 'st_timothy_apostle' },
        ],
        excludeMonthly: 0
    },
    // ============================================================
    // FEBRUARY — Tobe 24 to Meshir 21
    // ============================================================
    {
        month: 'February',
        year: 2027,
        firstWeekday: 1, // Monday
        days: 28,
        copticStart: { month: 'Tobe', day: 24 },
        copticTransitionDay: 8,
        copticNext: 'Meshir',
        synaxarium: [
            '01: St. Mary the Ascetic',
            '07: Sts. Sophia & 3 Daughters',
            '08: Council of Constantinople (381 AD)',
            '09: St. Paul the First Hermit',
            '13: Sts. Abakir (Cyrus) & John',
            '14: Pope Alexandros II',
            '15: Presentation into the Temple',
            '15: 21 Coptic Martyrs of Libya',
            '17: St. James son of Alphaeus',
            '21: St. Severus of Antioch',
            '22: Jonah\'s Fast Begins',
            '23: St. Elizabeth / Hegumen Michael El Behairy',
            '24: St. Mina the Monk / Jonah\'s Fast Ends',
            '25: Feast of Jonah'
        ],
        quote: 'Fasting is the sacrifice of distancing from sins.',
        quoteAuthor: 'St. John Chrysostom',
        scripture: '"Create in me a clean heart, O God, and renew a steadfast spirit within me." — Psalm 51:10',
        fastingTip: 'Jonah\'s Fast (Feb 22–24) prepares our hearts for Great Lent!',
        feasts: [
            { day: 1, type: 'c', name: 'St. Mary the Ascetic', icon: 'st_mary_ascetic' },
            { day: 7, type: 'c', name: 'Sts. Sophia & 3 Daughters', icon: 'sts_sophia_daughters' },
            { day: 8, type: 'c', name: 'Council of Constantinople (381 AD)', icon: 'council_constantinople' },
            { day: 9, type: 'c', name: 'St. Paul the First Hermit', icon: 'st_paul_hermit' },
            { day: 14, type: 'c', name: 'Pope Alexandros II', icon: 'pope_alexandros_ii' },
            { day: 15, type: 'm', name: 'Presentation into the Temple', icon: 'feast_presentation' },
            { day: 15, type: 'c', name: '21 Coptic Martyrs of Libya', icon: 'coptic_martyrs_libya' },
            { day: 17, type: 'c', name: 'St. James son of Alphaeus', icon: 'st_james_alphaeus' },
            { day: 21, type: 'c', name: 'St. Severus of Antioch', icon: 'st_severus' },
            { day: 22, type: 'f', name: 'Jonah\'s Fast Begins' },
            { day: 23, type: 'c', name: 'St. Elizabeth', icon: 'st_elizabeth' },
            { day: 24, type: 'e', name: 'Jonah\'s Fast Ends' },
            { day: 24, type: 'c', name: 'St. Mina the Monk', icon: 'st_mina' },
            { day: 25, type: 'm', name: 'Feast of Jonah', icon: 'feast_jonah' },
        ],
        excludeMonthly: 0
    },
    // ============================================================
    // MARCH — Meshir 22 to Paremhotep 22
    // ============================================================
    {
        month: 'March',
        year: 2027,
        firstWeekday: 1, // Monday
        days: 31,
        copticStart: { month: 'Meshir', day: 22 },
        copticTransitionDay: 10,
        copticNext: 'Paremhotep',
        synaxarium: [
            '02: St. Eusebius, son of Basilides',
            '07: St. Theodore the Oriental',
            '08: Great Lent Begins / St. Polycarp of Smyrna',
            '09: Pope Cyril VI',
            '14: St. Sarapamon the Archpriest',
            '17: St. Matthias the Apostle',
            '17: Pope Shenouda III',
            '17: Fr. Faltaous',
            '19: Feast of the Holy Cross',
            '21: Fr. Pishoy Kamel',
            '26: St. Sidhom Bishay',
            '26: Fr. Mikhail Ibrahim',
            '28: St. Aristobulus the Apostle'
        ],
        quote: 'Let yourself be persecuted, but do not persecute.',
        quoteAuthor: 'St. Isaac the Syrian',
        scripture: '"The Lord is my light and my salvation; whom shall I fear?" — Psalm 27:1',
        fastingTip: 'Great Lent begins March 8 — fast from all animal products and deepen your prayer.',
        feasts: [
            { day: 2, type: 'c', name: 'St. Eusebius, son of Basilides', icon: 'st_eusebius' },
            { day: 7, type: 'c', name: 'St. Theodore the Oriental', icon: 'st_theodore' },
            { day: 8, type: 'f', name: 'Great Lent Begins' },
            { day: 8, type: 'c', name: 'St. Polycarp of Smyrna', icon: 'st_polycarp' },
            { day: 9, type: 'c', name: 'Pope Cyril VI', icon: 'st_cyril_vi' },
            { day: 14, type: 'c', name: 'St. Sarapamon', icon: 'st_sarapamon' },
            { day: 17, type: 'c', name: 'St. Matthias the Apostle', icon: 'st_matthias' },
            { day: 19, type: 'm', name: 'Feast of the Holy Cross', icon: 'feast_cross' },
            { day: 21, type: 'c', name: 'Fr. Pishoy Kamel', icon: 'fr_pishoy_kamel_v2' },
            { day: 26, type: 'c', name: 'St. Sidhom Bishay', icon: 'st_sidhom_bishay' },
            { day: 28, type: 'c', name: 'St. Aristobulus', icon: 'st_aristobulus' },
        ],
        excludeMonthly: 0
    },
    // ============================================================
    // APRIL — Paremhotep 23 to Parmoute 22
    // ============================================================
    {
        month: 'April',
        year: 2027,
        firstWeekday: 4, // Thursday
        days: 30,
        copticStart: { month: 'Paremhotep', day: 23 },
        copticTransitionDay: 9,
        copticNext: 'Parmoute',
        synaxarium: [
            '02: Apparition at Zeitoun',
            '04: St. Euphrasia the Virgin',
            '05: St. Macarius the Great',
            '06: Emperor Constantine the Great',
            '07: Annunciation',
            '11: Pope Michael II',
            '14: St. Mary of Egypt',
            '18: St. Isaac, Disciple of Abba Apollo',
            '23: Last Friday of Lent',
            '24: Lazarus Saturday',
            '25: Palm Sunday / St. James the Apostle',
            '29: Covenant Thursday',
            '30: Good Friday'
        ],
        quote: 'Yesterday I was crucified with Him; today I am glorified with Him.',
        quoteAuthor: 'St. Gregory the Theologian',
        scripture: '"I am the resurrection and the life. He who believes in Me, though he may die, he shall live." — John 11:25',
        fastingTip: 'Holy Week (Apr 25–May 1): the most intense fast of the year. No food until sunset, if possible.',
        feasts: [
            { day: 2, type: 'c', name: 'Apparition at Zeitoun', icon: 'apparition_zeitoun' },
            { day: 4, type: 'c', name: 'St. Euphrasia', icon: 'st_euphrasia' },
            { day: 5, type: 'c', name: 'St. Macarius the Great', icon: 'st_macarius' },
            { day: 6, type: 'c', name: 'Emperor Constantine', icon: 'emperor_constantine' },
            { day: 7, type: 'M', name: 'Annunciation', icon: 'feast_annunciation' },
            { day: 11, type: 'c', name: 'Pope Michael II', icon: 'pope_michael_ii' },
            { day: 14, type: 'c', name: 'St. Mary of Egypt', icon: 'st_mary_egypt' },
            { day: 18, type: 'c', name: 'St. Isaac of Scetis', icon: 'st_isaac_apollo' },
            { day: 23, type: 'e', name: 'Last Friday of Lent' },
            { day: 24, type: 'm', name: 'Lazarus Saturday', icon: 'feast_lazarus' },
            { day: 25, type: 'M', name: 'Palm Sunday', icon: 'feast_palm_sunday' },
            { day: 25, type: 'c', name: 'St. James the Apostle', icon: 'st_james_apostle' },
            { day: 29, type: 'm', name: 'Covenant Thursday', icon: 'feast_covenant' },
            { day: 30, type: 'f', name: 'Good Friday', icon: 'feast_good_friday' },
        ],
        excludeMonthly: 7
    },
    // ============================================================
    // MAY — Parmoute 23 to Pashons 23
    // ============================================================
    {
        month: 'May',
        year: 2027,
        firstWeekday: 6, // Saturday
        days: 31,
        copticStart: { month: 'Parmoute', day: 23 },
        copticTransitionDay: 9,
        copticNext: 'Pashons',
        synaxarium: [
            '01: St. George the Martyr',
            '02: The Glorious Resurrection',
            '08: St. Mark the Evangelist',
            '09: Thomas Sunday',
            '15: St. Athanasius the Apostolic',
            '16: St. Daniel of Scetis',
            '22: St. Pachomius',
            '23: St. Simon the Zealot',
            '30: St. Andronicus / St. Amoun of Nitria'
        ],
        quote: 'The Holy Spirit is the source of holiness.',
        quoteAuthor: 'St. Basil the Great',
        scripture: '"But you shall receive power when the Holy Spirit has come upon you." — Acts 1:8',
        fastingTip: null,
        feasts: [
            { day: 1, type: 'c', name: 'St. George', icon: 'st_george' },
            { day: 2, type: 'M', name: 'The Glorious Resurrection', icon: 'feast_resurrection' },
            { day: 8, type: 'c', name: 'St. Mark the Evangelist', icon: 'st_mark' },
            { day: 9, type: 'm', name: 'Thomas Sunday', icon: 'feast_thomas' },
            { day: 15, type: 'c', name: 'St. Athanasius the Apostolic', icon: 'st_athanasius' },
            { day: 16, type: 'c', name: 'St. Daniel of Scetis', icon: 'st_daniel_scetis' },
            { day: 22, type: 'c', name: 'St. Pachomius', icon: 'st_pachomius' },
            { day: 23, type: 'c', name: 'St. Simon the Zealot', icon: 'st_simon_zealot' },
            { day: 30, type: 'c', name: 'St. Andronicus', icon: 'st_andronicus' },
        ],
        excludeMonthly: 0
    },
    // ============================================================
    // JUNE — Pashons 24 to Paone 23
    // ============================================================
    {
        month: 'June',
        year: 2027,
        firstWeekday: 2, // Tuesday
        days: 30,
        copticStart: { month: 'Pashons', day: 24 },
        copticTransitionDay: 8,
        copticNext: 'Paone',
        synaxarium: [
            '01: Holy Family to Egypt / St. Habakkuk the Prophet',
            '03: St. Thomas the Apostle',
            '07: Pope Michael (68th Patriarch)',
            '10: Feast of Ascension / Anba Abraam',
            '13: St. Didymus the Blind',
            '14: St. Abaskhiroun the Soldier',
            '20: Feast of Pentecost',
            '21: Apostles\' Fast Begins / Pope Yoannis XIX',
            '23: St. Onuphrius (Anba Noufer)',
            '27: Prophet Elisha',
            '28: St. Timothy of Memphis'
        ],
        quote: 'Christ is the vine and we are the branches.',
        quoteAuthor: 'St. Cyril of Alexandria',
        scripture: '"I am the vine, you are the branches. He who abides in Me, and I in him, bears much fruit." — John 15:5',
        fastingTip: 'Apostles\' Fast begins June 21 — vegan fast (no animal products). Honor the apostles\' missionary zeal.',
        feasts: [
            { day: 1, type: 'm', name: 'Holy Family to Egypt', icon: 'feast_holy_family' },
            { day: 1, type: 'c', name: 'St. Habakkuk the Prophet', icon: 'st_habakkuk' },
            { day: 3, type: 'c', name: 'St. Thomas the Apostle', icon: 'st_thomas' },
            { day: 7, type: 'c', name: 'Pope Michael (68th Patriarch)', icon: 'pope_mikhail_i' },
            { day: 10, type: 'M', name: 'Feast of Ascension', icon: 'feast_ascension' },
            { day: 10, type: 'c', name: 'Anba Abraam', icon: 'anba_abraam' },
            { day: 13, type: 'c', name: 'St. Didymus the Blind', icon: 'st_didymus' },
            { day: 14, type: 'c', name: 'St. Abaskhiroun the Soldier', icon: 'st_abaskhiroun' },
            { day: 20, type: 'M', name: 'Feast of Pentecost', icon: 'feast_pentecost' },
            { day: 21, type: 'f', name: 'Apostles\' Fast Begins' },
            { day: 21, type: 'c', name: 'Pope Yoannis XIX', icon: 'pope_yoannis_xix' },
            { day: 23, type: 'c', name: 'St. Onuphrius', icon: 'st_onuphrius' },
            { day: 27, type: 'c', name: 'Prophet Elisha', icon: 'prophet_elisha' },
            { day: 28, type: 'c', name: 'St. Timothy of Memphis', icon: 'st_timothy_memphis' },
        ],
        excludeMonthly: 0
    },
    // ============================================================
    // JULY — Paone 24 to Epep 24
    // ============================================================
    {
        month: 'July',
        year: 2027,
        firstWeekday: 4, // Thursday
        days: 31,
        copticStart: { month: 'Paone', day: 24 },
        copticTransitionDay: 8,
        copticNext: 'Epep',
        synaxarium: [
            '01: St. Moses the Black (the Strong)',
            '04: St. Ananias the Apostle',
            '05: Pope Theodosius',
            '09: St. Jude Thaddaeus',
            '10: Pope Cyril of Alexandria (Pillar of Faith)',
            '11: Apostles\' Fast Ends',
            '12: Sts. Peter and Paul',
            '14: St. Shenouda the Archimandrite',
            '15: St. Bishoy / St. Karas the Anchorite',
            '18: St. Isaiah of Scetis',
            '22: St. Ephrem the Syrian',
            '25: St. James, Brother of the Lord',
            '26: St. Bidaba, Bishop of Qift',
            '27: St. Theodore the General',
            '30: St. Marina / St. Longinus',
            '31: St. Abanoub'
        ],
        quote: 'If we gain our brother, we have gained God.',
        quoteAuthor: 'St. Anthony the Great',
        scripture: '"Be strong and of good courage; do not be afraid, for the Lord your God is with you." — Joshua 1:9',
        fastingTip: 'Apostles\' Fast ends July 11. Feast of Sts. Peter & Paul on July 12!',
        feasts: [
            { day: 1, type: 'c', name: 'St. Moses the Black (the Strong)', icon: 'st_moses_black' },
            { day: 4, type: 'c', name: 'St. Ananias the Apostle', icon: 'st_ananias_apostle' },
            { day: 5, type: 'c', name: 'Pope Theodosius', icon: 'pope_theodosius' },
            { day: 9, type: 'c', name: 'St. Jude Thaddaeus', icon: 'st_jude_thaddaeus' },
            { day: 10, type: 'c', name: 'Pope Cyril of Alexandria', icon: 'st_cyril_alexandria' },
            { day: 11, type: 'e', name: 'Apostles\' Fast Ends' },
            { day: 12, type: 'm', name: 'Sts. Peter and Paul', icon: 'feast_peter_paul' },
            { day: 14, type: 'c', name: 'St. Shenouda', icon: 'st_shenouda' },
            { day: 15, type: 'c', name: 'St. Bishoy', icon: 'st_bishoy' },
            { day: 15, type: 'c', name: 'St. Karas the Anchorite', icon: 'st_karas' },
            { day: 18, type: 'c', name: 'St. Isaiah of Scetis', icon: 'st_isaiah_scetis' },
            { day: 22, type: 'c', name: 'St. Ephrem the Syrian', icon: 'st_ephrem_syrian' },
            { day: 25, type: 'c', name: 'St. James, Brother of the Lord', icon: 'st_james_jerusalem' },
            { day: 26, type: 'c', name: 'St. Bidaba', icon: 'st_bidaba' },
            { day: 27, type: 'c', name: 'St. Theodore the General', icon: 'st_theodore' },
            { day: 30, type: 'c', name: 'St. Marina', icon: 'st_marina' },
            { day: 31, type: 'c', name: 'St. Abanoub', icon: 'st_abanoub' },
        ],
        excludeMonthly: 0
    },
    // ============================================================
    // AUGUST — Epep 25 to Mesore 25
    // ============================================================
    {
        month: 'August',
        year: 2027,
        firstWeekday: 0, // Sunday
        days: 31,
        copticStart: { month: 'Epep', day: 25 },
        copticTransitionDay: 7,
        copticNext: 'Mesore',
        synaxarium: [
            '01: Church of St. Mercurius (Abu Sefein)',
            '02: St. Joseph the Carpenter',
            '07: St. Mary\'s Fast Begins',
            '08: St. Pa\'esa (Athanasia)',
            '09: Translation of the relics of St. Simeon the Stylite',
            '13: Pope Timothy II',
            '15: St. Ari of Shatanof',
            '16: St. Matra',
            '19: The Transfiguration',
            '21: Habib Guirguis / St. Mary\'s Fast Ends',
            '22: Assumption of St. Mary',
            '23: St. James the Soldier',
            '28: St. Augustine of Hippo',
            '28: Micah the Prophet',
            '29: 30,000 Martyrs of Alexandria',
            '30: St. Takla Haymanot'
        ],
        quote: 'Hail Mary, Mother of God, Treasure of the whole world.',
        quoteAuthor: 'St. Cyril of Alexandria',
        scripture: '"My soul magnifies the Lord, and my spirit has rejoiced in God my Savior." — Luke 1:46–47',
        fastingTip: 'St. Mary\'s Fast (Aug 7–21): 15 days vegan fast in honour of the Theotokos.',
        feasts: [
            { day: 1, type: 'c', name: 'Church of St. Mercurius', icon: 'st_mercurius' },
            { day: 2, type: 'c', name: 'St. Joseph the Carpenter', icon: 'st_joseph' },
            { day: 7, type: 'f', name: 'St. Mary\'s Fast Begins' },
            { day: 8, type: 'c', name: 'St. Pa\'esa (Athanasia)', icon: 'st_paesa' },
            { day: 9, type: 'c', name: 'St. Simeon Stylite (Relics)', icon: 'st_simon_stylite' },
            { day: 13, type: 'c', name: 'Pope Timothy II', icon: 'pope_timothy_ii' },
            { day: 15, type: 'c', name: 'St. Ari of Shatanof', icon: 'st_ari_shatanof' },
            { day: 16, type: 'c', name: 'St. Matra', icon: 'st_matra' },
            { day: 19, type: 'm', name: 'Transfiguration', icon: 'feast_transfiguration' },
            { day: 21, type: 'c', name: 'Habib Guirguis', icon: 'habib_guirguis' },
            { day: 21, type: 'e', name: 'St. Mary\'s Fast Ends' },
            { day: 22, type: 'm', name: 'Assumption of St. Mary', icon: 'feast_assumption' },
            { day: 23, type: 'c', name: 'St. James the Soldier', icon: 'st_james_soldier' },
            { day: 28, type: 'c', name: 'St. Augustine of Hippo', icon: 'st_augustine' },
            { day: 29, type: 'c', name: '30,000 Martyrs of Alexandria', icon: 'martyrs_alexandria_30k' },
            { day: 30, type: 'c', name: 'St. Takla Haymanot', icon: 'st_takla_haymanot' },
        ],
        excludeMonthly: 0
    },
    // ============================================================
    // SEPTEMBER — Mesore 26 -> Nesi (6 days) -> Thoout 19
    // ============================================================
    {
        month: 'September',
        year: 2027,
        firstWeekday: 3, // Wednesday
        days: 30,
        copticStart: { month: 'Mesore', day: 26 },
        copticTransitionDay: 12,
        copticNext: 'Thoout',
        isSeptember: true,
        synaxarium: [
            '03: Sts. Abraham, Isaac & Jacob',
            '05: Malachi the Prophet',
            '06: St. Eutychus',
            '12: Nayrouz — Coptic New Year 1744 AM',
            '13: St. John the Baptist',
            '14: Council of Alexandria',
            '15: St. Verena',
            '18: St. Rebecca and her 5 Children',
            '18: St. Dioscorus of Alexandria',
            '19: Moses the Prophet',
            '21: St. Matruna',
            '23: Council of Ephesus (431 AD)',
            '26: St. Stephen the Archdeacon (Relics)',
            '28–30: Feast of the Cross (3 days)'
        ],
        quote: 'I am the wheat of God, ground for the bread of Christ.',
        quoteAuthor: 'St. Ignatius of Antioch',
        scripture: '"Behold, I make all things new." — Revelation 21:5',
        fastingTip: null,
        feasts: [
            { day: 3, type: 'c', name: 'Sts. Abraham, Isaac & Jacob', icon: 'sts_abraham_isaac_jacob' },
            { day: 5, type: 'c', name: 'Malachi the Prophet', icon: 'prophet_malachi' },
            { day: 6, type: 'c', name: 'St. Eutychus', icon: 'st_eutychus' },
            { day: 12, type: 'm', name: 'Nayrouz', icon: 'feast_nayrouz' },
            { day: 13, type: 'c', name: 'St. John the Baptist', icon: 'st_john_baptist' },
            { day: 14, type: 'c', name: 'Council of Alexandria', icon: 'council_alexandria' },
            { day: 15, type: 'c', name: 'St. Verena', icon: 'st_verena' },
            { day: 18, type: 'c', name: 'St. Rebecca & Children', icon: 'st_rebecca' },
            { day: 19, type: 'c', name: 'Moses the Prophet', icon: 'prophet_moses' },
            { day: 21, type: 'c', name: 'St. Matruna', icon: 'st_matruna' },
            { day: 23, type: 'c', name: 'Council of Ephesus (431 AD)', icon: 'council_ephesus' },
            { day: 26, type: 'c', name: 'St. Stephen (Relics)', icon: 'st_stephen_archdeacon' },
            { day: 28, type: 'm', name: 'Feast of the Cross (Day 1)', icon: 'feast_cross' },
            { day: 29, type: 'm', name: 'Feast of the Cross (Day 2)', icon: 'feast_cross' },
            { day: 30, type: 'm', name: 'Feast of the Cross (Day 3)', icon: 'feast_cross' },
        ],
        excludeMonthly: 0
    },
    // ============================================================
    // OCTOBER — Thoout 20 to Paope 20
    // ============================================================
    {
        month: 'October',
        year: 2027,
        firstWeekday: 5, // Friday
        days: 31,
        copticStart: { month: 'Thoout', day: 20 },
        copticTransitionDay: 12,
        copticNext: 'Paope',
        synaxarium: [
            '03: St. Julius of Aqfahs',
            '05: St. Gregory the Ascetic',
            '06: St. Maurice / Jonah the Prophet',
            '12: St. Anastasia',
            '15: St. Bacchus',
            '17: Hannah, Mother of Samuel',
            '18: St. Paul of Tammuh',
            '19: St. Abba Hor',
            '21: St. Sergius',
            '23: St. Matthew the Evangelist',
            '24: St. Zacharias the Monk',
            '26: St. Panteleimon',
            '27: Pope Agathon',
            '31: St. John the Short (Colobos)'
        ],
        quote: 'To fall in love with God is the greatest romance.',
        quoteAuthor: 'St. Augustine of Hippo',
        scripture: '"I have been crucified with Christ; it is no longer I who live, but Christ lives in me." — Galatians 2:20',
        fastingTip: null,
        feasts: [
            { day: 3, type: 'c', name: 'St. Julius of Aqfahs', icon: 'st_julius_aqfahs' },
            { day: 5, type: 'c', name: 'St. Gregory the Ascetic', icon: 'st_gregory_ascetic' },
            { day: 6, type: 'c', name: 'St. Maurice', icon: 'st_maurice' },
            { day: 12, type: 'c', name: 'St. Anastasia', icon: 'st_anastasia' },
            { day: 15, type: 'c', name: 'St. Bacchus', icon: 'sts_sergius_bacchus' },
            { day: 17, type: 'c', name: 'Hannah, Mother of Samuel', icon: 'hannah_mother_samuel' },
            { day: 18, type: 'c', name: 'St. Paul of Tammuh', icon: 'st_paul_simple' },
            { day: 19, type: 'c', name: 'St. Abba Hor', icon: 'st_abba_hor' },
            { day: 21, type: 'c', name: 'St. Sergius', icon: 'sts_sergius_bacchus' },
            { day: 23, type: 'c', name: 'St. Matthew the Evangelist', icon: 'st_matthew_evan' },
            { day: 24, type: 'c', name: 'St. Zacharias the Monk', icon: 'st_zacharias_monk' },
            { day: 26, type: 'c', name: 'St. Panteleimon', icon: 'st_panteleimon' },
            { day: 27, type: 'c', name: 'Pope Agathon', icon: 'pope_agathon' },
            { day: 31, type: 'c', name: 'St. John the Short', icon: 'st_john_short' },
        ],
        excludeMonthly: 0
    },
    // ============================================================
    // NOVEMBER — Paope 21 to Hator 20
    // ============================================================
    {
        month: 'November',
        year: 2027,
        firstWeekday: 1, // Monday
        days: 30,
        copticStart: { month: 'Paope', day: 21 },
        copticTransitionDay: 11,
        copticNext: 'Hator',
        synaxarium: [
            '01: St. Reweis / Tamav Eirene',
            '02: St. Luke the Evangelist',
            '07: St. Macarius, Bishop of Edko',
            '09: St. Demetrius of Thessalonica',
            '14: Sts. John & James of Persia',
            '15: St. Timothy, Martyr',
            '16: St. Felix, Pope of Rome',
            '19: Council of Nicaea (325 AD)',
            '21: St. Anna, Mother of St. Mary',
            '23: St. Timothy, Bishop of Ansena',
            '25: St. Mina the Wonderworker',
            '26: Nativity Fast Begins',
            '27: St. John Chrysostom',
            '28: St. Philip the Apostle / Moving of the Mokattam (St. Simon the Tanner)',
            '30: St. Anianus, 2nd Pope'
        ],
        quote: 'Repentance is the renewal of baptism.',
        quoteAuthor: 'St. John Climacus',
        scripture: '"Prepare the way of the Lord; make His paths straight." — Mark 1:3',
        fastingTip: 'Nativity Fast begins Nov 26 — 43 days of vegan fasting anticipating the Incarnation.',
        feasts: [
            { day: 1, type: 'c', name: 'St. Reweis', icon: 'st_reweis' },
            { day: 2, type: 'c', name: 'St. Luke the Evangelist', icon: 'st_luke' },
            { day: 7, type: 'c', name: 'St. Macarius of Edko', icon: 'st_macarius_edko' },
            { day: 9, type: 'c', name: 'St. Demetrius of Thessalonica', icon: 'st_demetrius_thessalonica' },
            { day: 14, type: 'c', name: 'Sts. John & James of Persia', icon: 'sts_john_james_persia' },
            { day: 15, type: 'c', name: 'St. Timothy, Martyr', icon: 'st_timothy_martyr' },
            { day: 16, type: 'c', name: 'St. Felix, Pope of Rome', icon: 'st_felix_rome' },
            { day: 19, type: 'c', name: 'Council of Nicaea (325 AD)', icon: 'council_nicaea' },
            { day: 21, type: 'c', name: 'St. Anna, Mother of St. Mary', icon: 'st_anna_mother_mary' },
            { day: 23, type: 'c', name: 'St. Timothy, Bishop of Ansena', icon: 'st_timothy_ansena' },
            { day: 25, type: 'c', name: 'St. Mina the Wonderworker', icon: 'st_mina' },
            { day: 26, type: 'f', name: 'Nativity Fast Begins' },
            { day: 27, type: 'c', name: 'St. John Chrysostom', icon: 'st_chrysostom' },
            { day: 28, type: 'c', name: 'St. Philip the Apostle', icon: 'st_philip_apostle' },
            { day: 30, type: 'c', name: 'St. Anianus, 2nd Pope', icon: 'st_anianus' },
        ],
        excludeMonthly: 0
    },
    // ============================================================
    // DECEMBER — Hator 21 to Kiahk 21
    // ============================================================
    {
        month: 'December',
        year: 2027,
        firstWeekday: 3, // Wednesday
        days: 31,
        copticStart: { month: 'Hator', day: 21 },
        copticTransitionDay: 11,
        copticNext: 'Kiahk',
        synaxarium: [
            '02: Sts. Cosmas & Damian',
            '05: St. Philopater Mercurius (Abu Sefein)',
            '06: St. Gregory of Nyssa',
            '07: St. James the Mangled',
            '09: St. Peter Seal of Martyrs',
            '12: St. Abba Hor / St. Abba Hermina',
            '14: St. Andrew the Apostle',
            '18: Sts. Barbara & Juliana',
            '18: St. Samuel the Confessor',
            '18: Fr. Yostos El Antony',
            '19: St. Poemen the Confessor',
            '20: St. Nicholas of Myra',
            '26: Gideon the Judge'
        ],
        quote: 'The Sun of Righteousness has risen from the Virgin\'s womb.',
        quoteAuthor: 'St. Ephrem the Syrian',
        scripture: '"The people who walked in darkness have seen a great light." — Isaiah 9:2',
        fastingTip: 'Nativity Fast continues — we await Emmanuel. Increase your prayers and hymns of Kiahk.',
        feasts: [
            { day: 2, type: 'c', name: 'Sts. Cosmas & Damian', icon: 'sts_cosmas_damian' },
            { day: 5, type: 'c', name: 'St. Philopater Mercurius', icon: 'st_mercurius' },
            { day: 6, type: 'c', name: 'St. Gregory of Nyssa', icon: 'st_gregory_nyssa' },
            { day: 7, type: 'c', name: 'St. James the Mangled', icon: 'st_james_mangled' },
            { day: 9, type: 'c', name: 'St. Peter Seal of Martyrs', icon: 'st_peter_seal' },
            { day: 12, type: 'c', name: 'St. Abba Hor', icon: 'st_abba_hor' },
            { day: 14, type: 'c', name: 'St. Andrew the Apostle', icon: 'st_andrew' },
            { day: 18, type: 'c', name: 'Sts. Barbara & Juliana', icon: 'st_barbara' },
            { day: 19, type: 'c', name: 'St. Poemen the Confessor', icon: 'st_poemen' },
            { day: 20, type: 'c', name: 'St. Nicholas of Myra', icon: 'st_nicholas' },
            { day: 26, type: 'c', name: 'Gideon the Judge', icon: 'gideon_judge' },
        ],
        excludeMonthly: 0
    }
];

// Monthly recurring commemorations (by Coptic day)
const MONTHLY_COMMEMORATIONS = {
    12: { name: 'Archangel Michael', icon: 'archangel_michael' },
    21: { name: 'Saint Mary', icon: 'st_mary_theotokos' },
    29: { name: 'Annunciation, Nativity, Resurrection', icon: 'feast_monthly_29' }
};

// Feast type labels and colors
const FEAST_STYLES = {
    'M': { bg: 'rgba(178, 34, 34, 0.12)', text: '#B22222', label: 'Major Feast' },
    'm': { bg: 'rgba(135, 190, 230, 0.15)', text: '#4a90c4', label: 'Minor Feast' },
    'f': { bg: 'rgba(109, 40, 217, 0.10)', text: '#6D28D9', label: 'Fast Period' },
    'e': { bg: 'rgba(109, 40, 217, 0.06)', text: '#6D28D9', label: 'Fast End' },
    'c': { bg: 'rgba(243, 244, 246, 0.8)', text: '#4B5563', label: 'Commemoration' },
    's': { bg: 'rgba(243, 244, 246, 0.8)', text: '#4B5563', label: 'Saint' },
    'P': { bg: 'rgba(109, 40, 217, 0.12)', text: '#4a90c4', label: 'Fast + Feast' },
};

// Monthly prayers
const MONTHLY_PRAYERS = {
    'January': 'Lord, as You were baptised in the Jordan, wash us clean and make us new.',
    'February': 'Lord, grant us repentance like the Ninevites and strength for this holy fast.',
    'March': 'By Your Holy Cross, O Lord, protect us and keep us steadfast in faith.',
    'April': 'Christos Anesti! Lord of Life, raise us with You into newness of life.',
    'May': 'Come, Holy Spirit, fill us with Your gifts and send us as witnesses.',
    'June': 'O Holy Family, who sanctified Egypt, bless our homes and families.',
    'July': 'Holy Apostles, intercede for us that we may be bold in proclaiming the Gospel.',
    'August': 'O Theotokos, ever-virgin Mary, cover us with your intercessions.',
    'September': 'Lord of the Martyrs, grant us courage to live faithfully in this new year.',
    'October': 'Lord, teach us through Your saints to love You above all things.',
    'November': 'Prepare our hearts, O Lord, to receive You at Your glorious Nativity.',
    'December': 'O Emmanuel, God with us, come and dwell among us. Maranatha!'
};
