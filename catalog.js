const catalog = [
  {
    "id": "one-day-more",
    "tags": "american musical",
    "title": "One Day More",
    "file": "U.S. Army Chorus - One Day More - 2026.mp4",
    "artist": "U.S. Army Chorus",
    "year": 2026,
    "duration": "123"
  },
  {
    "id": "fire-on-the-mountain",
    "tags": "american folk",
    "title": "Fire on the Mountain",
    "file": "Alan Jabbour & Ken Perlman - Fire on the Mountain - 2012.mp3",
    "artist": "Alan Jabbour & Ken Perlman",
    "year": 2012,
    "duration": "335"
  },
  {
    "id": "pushin-on-foot",
    "title": "Pushin On’ Foot",
    "file": "Revenue Hefner - Pushin On' Foot - 2022.mp3",
    "artist": "Revenue Hefner",
    "year": 2022,
    "duration": "174"
  },
  {
    "id": "less-is-more",
    "title": "Less is More",
    "file": "Justin Labbe - Less is More - 2023.mp3",
    "artist": "Justin Labbe",
    "year": 2023,
    "duration": "182"
  },
  {
    "id": "beaver-pleaser",
    "title": "Beaver Pleaser",
    "file": "Mint Tingle - Beaver Pleaser - 2012.m4a",
    "artist": "Mint Tingle",
    "year": 2012,
    "duration": "301",
    "bpm": 105
  },
  {
    "id": "ghost",
    "tags": "american live",
    "title": "Ghost",
    "file": "Howie Day - Ghost - 2023 Hawaii Blue Note.m4a",
    "artist": "Howie Day",
    "year": 2023,
    "duration": "536"
  },
  {
    "id": "onvacation",
    "title": "On Vacation for a Week",
    "file": "onVacationForAWeekLeesYunits.m4a",
    "artist": "Lees Yunits",
    "year": 1989,
    "duration": "120",
    "bpm": 105
  },
  {
    "id": "every-picture-tells-a-story",
    "tags": "american instrumental",
    "title": "Every Picture Tells a Story",
    "file": "Kerry Muzzey - Every Picture Tells a Story - 2014.m4a",
    "artist": "Kerry Muzzey",
    "year": 2014,
    "duration": "314"
  },
  {
    "id": "bobcaygeon",
    "tags": "canadian rock",
    "title": "Bobcaygeon",
    "file": "The Tragically Hip - Bobcaygeon.mp3",
    "artist": "The Tragically Hip",
    "year": 1998,
    "duration": "295",
    "bpm": 85
  },
  {
    "id": "fireplace-sounds",
    "tags": "ambient",
    "title": "Fireplace Sounds",
    "file": "Fireplace Sounds - Breck Yunits - 2026 - Hawaii.m4a",
    "artist": "Breck Yunits",
    "year": 2026,
    "duration": "611"
  },
  {
    "id": "rendezvous",
    "title": "Rendezvous",
    "file": "Rendezvous - Duva.mp4",
    "artist": "Duva",
    "year": 2026,
    "duration": "203"
  },
  {
    "id": "champagne-supernova",
    "tags": "cover live",
    "title": "Champagne Supernova (cover)",
    "file": "Tad Jennings - Champagne Supernova (cover) - 2026 Turtle Bay Hawaii.m4a",
    "artist": "Tad Jennings",
    "year": 2026,
    "duration": "169",
    "bpm": 79,
    "url": "https://www.tadjennings.com/",
    "recorded": "Oct 13, 2026 at Turtle Bay, Oahu, Hawaii by Breck Yunits"
  },
  {
    "id": "ozone",
    "tags": "moldovan pop",
    "title": "Dragostea din tei",
    "file": "Ozone - Dragostea din tei.m4a",
    "artist": "Ozone",
    "year": 2003,
    "duration": "209",
    "bpm": 130
  },
  {
    "id": "he-got-game",
    "tags": "american hiphop",
    "title": "He Got Game",
    "file": "Public Enemy - He Got Game.m4a",
    "artist": "Public Enemy",
    "year": 1998,
    "duration": "239"
  },
  {
    "id": "i-would-die-4-u",
    "tags": "american rock cover",
    "title": "I Would Die 4 U (Prince Cover)",
    "file": "Goose - I Would Die 4 U (Prince Cover) - 2024.m4a",
    "artist": "Goose",
    "year": 2024,
    "duration": "140",
    "url": "https://x.com/902Vickers/status/1831854551697387582"
  },
  {
    "id": "oceans",
    "tags": "australian live",
    "title": "Oceans (Where Feet May Fail)",
    "file": "Hillsong UNITED - Oceans (Where Feet May Fail) - Live in Israel 2018.m4a",
    "artist": "Hillsong UNITED",
    "year": 2018,
    "duration": "578",
    "recorded": "Live in Israel 2018"
  },
  {
    "id": "im-alright",
    "tags": "american rock",
    "title": "I'm Alright",
    "file": "Kenny Loggins - I'm Alright - 1980.m4a",
    "artist": "Kenny Loggins",
    "year": 1980,
    "duration": "224"
  },
  {
    "id": "i-wanna-know-what-love-is",
    "tags": "rock",
    "title": "I Wanna Know What Love Is",
    "file": "Foreigner - I Wanna Know What Love Is - 1984.mp3",
    "artist": "Foreigner",
    "year": 1984,
    "duration": "255"
  },
  {
    "id": "heart-of-gold",
    "tags": "canadian folk live",
    "title": "Heart of Gold (Live at BBC)",
    "file": "Neil Young - Heart of Gold (Live at BBC) - 1971.m4a",
    "artist": "Neil Young",
    "year": 1971,
    "duration": "212",
    "recorded": "Live at BBC 1971"
  },
  {
    "id": "somewhere-over-the-rainbow",
    "tags": "hawaiian",
    "title": "Somewhere Over the Rainbow / What a Wonderful World",
    "file": "Israel Kamakawiwoʻole - Somewhere Over the Rainbow What a Wonderful World - 1993.m4a",
    "artist": "Israel Kamakawiwoʻole",
    "year": 1993,
    "duration": "210",
    "bpm": 85
  },
  {
    "id": "fade-into-you",
    "tags": "american live",
    "title": "Fade Into You",
    "file": "Mazzy Star - Fade Into You (Live at Shoreline Amphitheatre) - 1994.m4a",
    "artist": "Mazzy Star",
    "year": 1994,
    "duration": "263",
    "recorded": "Live at Shoreline Amphitheatre 1994"
  },
  {
    "id": "the-distance",
    "tags": "american rock",
    "title": "The Distance",
    "file": "Cake - The Distance - 1996.m4a",
    "artist": "Cake",
    "year": 1996,
    "duration": "181"
  },
  {
    "id": "chariots-of-fire",
    "tags": "greek instrumental",
    "title": "Chariots of Fire",
    "file": "Vangelis - Chariots of Fire - 1981.m4a",
    "artist": "Vangelis",
    "year": 1981,
    "duration": "208"
  },
  {
    "id": "nothing-compares-to-u",
    "tags": "cover",
    "title": "Nothing Compares to U (Prince Cover)",
    "file": "Daniel Ho - Nothing Compares to U (Prince Cover) - 2026.m4a",
    "artist": "Daniel Ho",
    "year": 2026,
    "duration": "280"
  },
  {
    "id": "kids",
    "tags": "american pop",
    "title": "Kids",
    "file": "MGMT - Kids - 2007.m4a",
    "artist": "MGMT",
    "year": 2007,
    "duration": "302",
    "bpm": 123
  },
  {
    "id": "turn-turn-turn",
    "tags": "american folk rock",
    "title": "Turn, Turn, Turn",
    "file": "The Byrds - Turn, Turn, Turn - 1965.m4a",
    "artist": "The Byrds",
    "year": 1965,
    "duration": "235"
  },
  {
    "id": "glycerine",
    "tags": "british rock live",
    "title": "Glycerine",
    "file": "Bush - Glycerine - Live at Woodstock 1999.m4a",
    "artist": "Bush",
    "year": 1999,
    "duration": "292",
    "recorded": "Live at Woodstock 1999"
  },
  {
    "id": "crazy",
    "tags": "british pop",
    "title": "Crazy",
    "file": "Seal - Crazy - 1991.m4a",
    "artist": "Seal",
    "year": 1991,
    "duration": "264",
    "bpm": 102,
    "url": "https://www.youtube.com/watch?v=4Fc67yQsPqQ"
  },
  {
    "id": "the-sounds-of-silence",
    "tags": "american folk",
    "title": "The Sounds of Silence",
    "file": "Simon & Garfunkel - The Sounds of Silence - 1965.m4a",
    "artist": "Simon & Garfunkel",
    "year": 1965,
    "duration": "185"
  },
  {
    "id": "pink-pony-club",
    "tags": "american pop live",
    "title": "Pink Pony Club",
    "file": "Chappell Roan - Pink Pony Club - Live at the 67th Grammy Awards 2025.m4a",
    "artist": "Chappell Roan",
    "year": 2025,
    "duration": "275",
    "bpm": 107,
    "url": "https://www.youtube.com/watch?v=i79Gly1ZM5w",
    "recorded": "Live at the 67th Grammy Awards 2025"
  },
  {
    "id": "age-of-aquarius",
    "tags": "american pop musical",
    "title": "Age of Aquarius",
    "file": "The 5th Dimension - Age of Aquarius - 1969.m4a",
    "artist": "The 5th Dimension",
    "year": 1969,
    "duration": "229",
    "url": "https://www.youtube.com/watch?v=kjxSCAalsBE"
  },
  {
    "id": "monday-circle-song",
    "tags": "live",
    "title": "Monday Circle Song",
    "file": "Circle Song - Monday Circle Song - Live 2026.m4a",
    "artist": "Circle Song",
    "year": 2026,
    "duration": "407",
    "url": "https://x.com/cyantist/status/2117788651069567071",
    "recorded": "Live at a circle song, Nov 2026, first note sung by Diana; shared by Cyan Banister"
  },
  {
    "id": "i-took-a-pill-in-ibiza",
    "tags": "american pop",
    "title": "I Took a Pill in Ibiza (Seeb Remix)",
    "file": "Mike Posner - I Took a Pill in Ibiza (Seeb Remix) - 2016.m4a",
    "artist": "Mike Posner",
    "year": 2016,
    "duration": "209",
    "bpm": 101,
    "url": "https://www.youtube.com/watch?v=foE1mO2yM04"
  },
  {
    "id": "hallelujah",
    "tags": "american live cover",
    "title": "Hallelujah (Live at Bearsville)",
    "file": "Jeff Buckley - Hallelujah (Live at Bearsville) - 1993.m4a",
    "artist": "Jeff Buckley",
    "year": 1993,
    "duration": "389",
    "url": "https://www.youtube.com/watch?v=y8AWFf7EAc4"
  },
  {
    "id": "wagon-wheel",
    "tags": "american folk live",
    "title": "Wagon Wheel (Live at the Grand Ole Opry)",
    "file": "Old Crow Medicine Show - Wagon Wheel (Live at the Grand Ole Opry) - 2024.m4a",
    "artist": "Old Crow Medicine Show",
    "year": 2024,
    "duration": "303",
    "url": "https://www.youtube.com/watch?v=ph_4nDOlPiI"
  },
  {
    "id": "the-general",
    "tags": "american rock",
    "title": "The General",
    "file": "Dispatch - The General - 1997.m4a",
    "artist": "Dispatch",
    "year": 1997,
    "duration": "244"
  },
  {
    "id": "sweet-melissa",
    "tags": "american rock",
    "title": "Sweet Melissa",
    "file": "Allman Brothers Band - Sweet Melissa.m4a",
    "artist": "Allman Brothers Band",
    "duration": "212",
    "bpm": 83,
    "url": "https://www.youtube.com/watch?v=R5XJDxe7TVY"
  },
  {
    "id": "dont-let-me-down",
    "tags": "live british rock",
    "title": "Dont Let Me Down",
    "file": "The Beatles - Dont Let Me Down - Live on Roof.m4a",
    "artist": "The Beatles",
    "duration": "199",
    "bpm": 81,
    "recorded": "Live on Roof"
  },
  {
    "id": "say-yes",
    "tags": "american folk",
    "title": "Say Yes",
    "file": "Say Yes - Elliott Smith.m4a",
    "artist": "Elliott Smith",
    "duration": "138"
  },
  {
    "id": "goodnight-saigon",
    "tags": "american pop",
    "title": "Goodnight Saigon",
    "file": "Goodnight Saigon - Billy Joel - 1982.m4a",
    "artist": "Billy Joel",
    "year": 1982,
    "duration": "326"
  },
  {
    "id": "brothers-in-arms",
    "tags": "british rock",
    "title": "Brothers in Arms",
    "file": "Brothers in Arms - Dire Straights - 1985.m4a",
    "artist": "Dire Straights",
    "year": 1985,
    "duration": "298"
  },
  {
    "id": "bohemian-rhapsody",
    "tags": "british rock",
    "title": "Bohemian Rhapsody",
    "file": "Queen – Bohemian Rhapsody.m4a",
    "artist": "Queen",
    "duration": "357"
  },
  {
    "id": "changes",
    "tags": "american hiphop",
    "title": "Changes ft. Talent",
    "file": "2Pac - Changes ft. Talent.m4a",
    "artist": "2Pac",
    "duration": "268"
  },
  {
    "id": "my-house",
    "tags": "american hiphop",
    "title": "My House",
    "file": "Flo Rida - My House.m4a",
    "artist": "Flo Rida",
    "duration": "190"
  },
  {
    "id": "black-betty",
    "tags": "american rock",
    "title": "Black Betty",
    "file": "Ram Jam - Black Betty.m4a",
    "artist": "Ram Jam",
    "duration": "144"
  }
]