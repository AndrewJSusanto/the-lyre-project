/*
 * Singers for the "Our Singers" card. First entry is featured by default.
 * Desktop bubbles: `pinned` first, then alphabetical.
 *
 * id, name, part, photo (in /assets/headshots/, ~700×1050 JPG), bio (HTML allowed)
 * optional: label (bubble name, default first name), pinned, brightness (e.g. 1.25), active: false,
 *           isNew (gold sparkle by their name, for this season's new members)
 */

export const members = [
  {
    id: "chris",
    name: "Chris Susanto",
    part: "Tenor",
    photo: "Chris.jpg",
    pinned: true,
    brightness: 1.2,
    bio: "As the Artistic Director of The Lyre Project, Chris is constantly striving to bring people closer to the beauty of sacred music. Most of his days are spent thinking about music, whether it be conducting, arranging, or directing the three choirs under his leadership. In his free time, he enjoys games, puzzles, and listening to music of all genres.",
  },
  {
    id: "anthony",
    name: "Anthony Nootebos",
    part: "Bass",
    photo: "Anthony.jpg",
    brightness: 1.4,
    bio: "Anthony holds a BA in Music and is a triple threat of TLP; a composer, arranger, and a singer. As a member of our ensemble, he is our second bass (as well as emergency tenor) and the only one who doesn't wear glasses.",
  },
  {
    id: "chiara",
    name: "Chiara Susanto",
    part: "Soprano",
    photo: "Chiara.jpg",
    brightness: 1.25,
    bio: "Art is a constant for our second soprano Chiara, who is a co-artist of Amichi Studio, a freelance tattoo artist, and art educator. She holds a Bachelor of Fine Arts with a specialization in Visual Art, and just ran a full marathon in Japan!",
  },
  {
    id: "christine",
    name: "Christine Uy",
    part: "Soprano",
    photo: "Christine.jpg",
    brightness: 1.25,
    bio: "Our highest soprano and baker-in-residence, Christine also holds a BSc in Health Sciences and works with neurodivergent children as a behaviour interventionist. When she’s not singing, she writes and edits copy, and is a crucial part of TLP’s newfound logistics team.",
  },
  {
    id: "gabriel",
    name: "Gabriel Uy",
    part: "Tenor",
    photo: "Gabriel.jpg",
    brightness: 1.25,
    bio: "As TLP’s second tenor, Gabriel likes cooking, chess, and playing guitar. In his downtime from his day job in accounting, he enjoys directing St. Anthony’s 5PM choir and trying new recipes from all over the world to serve at rehearsals.",
  },
  {
    id: "megan",
    name: "Megan Delfin",
    label: "Megan D.",
    part: "Alto",
    photo: "MeganD.jpg",
    brightness: 0.00,
    bio: "Megan is our lowest alto and the mastermind behind many of our Instagram reels, being a key part of our social media team. Elementary school teacher by day, and Master’s in Classical Ed student by night, she also enjoys exploring food and history around the world.",
  },
  {
    id: "megan-l",
    isNew: true,
    name: "Megan Littlejohn",
    label: "Megan L.",
    part: "Soprano",
    photo: "MeganL.jpg",
    brightness: 1.25,
    bio: "Megan Littlejohn is a parish soloist, choral singer, and Elementary School Educator based in the Archdiocese of Vancouver. Born in a small farming community in Manitoba, with a background in classical choral and musical theatre performance, her true love is singing music for the Church in service to God - which is how she met her loving husband, Chris, devoted director of The Lyre Project.",
  },
  {
    id: "michelle",
    name: "Michelle Uy",
    part: "Alto",
    photo: "Michelle.jpg",
    bio: 'Aside from being our first alto, Michelle is our resident graphic designer and the brain behind the brand. When she’s not crafting new designs for her small business Amichi Studio, Michelle can be found flower-maxxing and hyperfixating on Broadway musicals.',
  },
  {
    id: "francis",
    name: "Francis Tan",
    part: "Bass/Baritone",
    photo: "Francis.jpg",
    brightness: 1.5,
    bio: "Not only is Francis a bass, but he has arranged music for TLP and edits the audio for our social media. He’s well known for his Elmo impression, aspires to be a counsellor, and recently spent a year teaching in Japan.",
  },
  {
    id: "andrew",
    isNew: true,
    name: "Andrew Susanto",
    part: "Tenor",
    photo: "Andrew.jpg",
    bio: "Jack of some trades, master of a couple of them; Andrew has been singing for as long as he can remember, and has joined The Lyre Project this Christmas season as one of two new tenors. As a current Masters student in Computer Science, he handles our website and takes responsibility for any bugs present 🙁! He enjoys rock climbing, chess, and making bad jokes in his free time.",
  },
  {
    id: "martin",
    isNew: true,
    name: "Martin Joo",
    part: "Bass/Baritone",
    photo: "Martin.jpg",
    bio: "Martin is an established bass and baritone voice in the Vancouver choral scene. Having sung in ensembles such as the Vancouver Youth Choir, Nabi, and Intertidal, he's emerging this season as a treasured addition to TLP. Aside from TFT, Martin spends his free time collecting hobbies like the Infinity Stones, with special interests in languages, astronomy, and math.",
  },
  {
    id: "benedict",
    isNew: true,
    name: "Benedict Uy",
    part: "Tenor",
    photo: "Benedict.jpg",
    bio: "Music has been a huge part of Benedict's life for over a decade, being a part of three choirs and even starting his own choir while he was in high school. Aside from becoming the newest tenor of TLP, life has recently taken him on notable adventures, like studying Molecular Biology at Simon Fraser University, and this summer, he doomscrolled at the top of St. Peter's Basilica!",
  },
  {
    id: "audrem",
    isNew: true,
    name: "Audrem Galura",
    part: "Alto",
    photo: "Audrem.jpg",
    brightness: 0.75,
    bio: "Audrem brings a warm tone that rounds out the alto section for TLP. When she's not working full-time in inclusive education, or part-time as a baker, she can be found reading literary fiction or playing her guitar.",
  },
];
