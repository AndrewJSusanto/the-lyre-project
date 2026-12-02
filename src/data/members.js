/*
 * MEMBERS — the singers shown in the "Our Singers" card.
 *
 * To add a singer:    copy one { ... } block, paste it where they should appear, and edit it.
 * To remove a singer: delete their block (or set `active: false` to hide them temporarily).
 * To reorder:         move blocks up or down.
 *
 * Ordering
 *   - The FIRST singer in this list is the one featured when the page loads (desktop),
 *     and the first slide of the phone carousel.
 *   - Phone carousel: shows singers in exactly this order.
 *   - Desktop bubbles: singers with `pinned: true` come first (top-left), then everyone else
 *     grouped automatically Soprano → Alto → Tenor → Bass, keeping this list's order within each group.
 *
 * Fields
 *   id          short unique name, no spaces (used for the page anchor, e.g. #chris)
 *   name        full display name
 *   part        voice part as it should appear, e.g. "Soprano", "Bass/Baritone"
 *   section     (optional) which group the desktop bubbles put them in: "soprano", "alto",
 *               "tenor" or "bass". Only needed if the automatic guess from `part` is wrong
 *               (e.g. "Baritone" is grouped with basses by default).
 *   photo       file name inside /assets/headshots/ — export new headshots as JPG at 700 × 1050
 *               (portrait 2:3), around 100–200 KB. Full-size camera files make the page slow.
 *               Mac shortcut: sips -Z 1050 -s formatOptions 82 original.jpg --out assets/headshots/Name.jpg
 *   bio         short paragraph. Plain text, or HTML if you need a link:
 *               '... a <a href="https://..." target="_blank">link</a> ...'
 *   pinned      (optional) true = always first in the desktop bubbles (e.g. the Artistic Director)
 *   brightness  (optional) lighten a darker photo, e.g. 1.25. Leave out for normal.
 *   active      (optional) set to false to hide without deleting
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
    brightness: 1.25,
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
    bio: "Our highest soprano and baker-in-residence, Christine also vibe-checks the vast majority of copy that happens at TLP, including this.",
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
    id: "jason",
    name: "Jason Lau",
    part: "Baritone",
    photo: "Jason.jpg",
    bio: "Jason has been singing since he was five years old, and his range has only expanded since then— now he is a bass of TLP! He is trilingual, loves chocolate, and plays games like League, Genshin Impact, and Honkai Star Rail.",
  },
  {
    id: "megan",
    name: "Megan Delfin",
    part: "Alto",
    photo: "Megan.jpg",
    bio: "Megan is our lowest alto and the mastermind behind many of our Instagram reels, being a key part of our social media team. Elementary school teacher by day, and Master’s in Classical Ed student by night, she also enjoys exploring food and history around the world.",
  },
  {
    id: "michelle",
    name: "Michelle Uy",
    part: "Alto",
    photo: "Michelle.jpg",
    bio: 'Aside from being our first alto, Michelle is our resident graphic designer and the brain behind the brand. When she’s not crafting new designs for her small business Amichi Studio, Michelle can be found hyperfixating on Broadway musicals and enjoying a <a class="ui-icon text-green" href="https://www.youtube.com/watch?v=ZvkGDqlRCvY" target="_blank" style="text-decoration: underline; font-size: inherit; color: inherit;">mancha latay</a> (known to most as a matcha latte).',
  },
  {
    id: "francis",
    name: "Francis Tan",
    part: "Bass/Baritone",
    photo: "Francis.jpg",
    brightness: 1.5,
    bio: "Not only is Francis a bass, but he has arranged music for TLP and edits the audio for our social media. He’s well known for his Elmo impression, aspires to be a counsellor, and recently spent a year teaching in Japan.",
  },
];
