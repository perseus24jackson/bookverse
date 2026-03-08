import { useState, useEffect, useRef, useCallback } from "react";

/* ─── GLOBAL STYLES ─────────────────────────────────────────────────────── */
const G = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,500&family=Cinzel+Decorative:wght@400;700;900&family=Lato:wght@300;400;700&family=Creepster&family=Dancing+Script:wght@600;700&family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,600&family=Special+Elite&family=Abril+Fatface&display=swap');
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    :root{
      --fp:#f2a7c3;--fl:#c9a7e0;--fm:#a7e0d0;--fg:#e8c87a;
      --fc:#fdf6ec;--fd:#2a1a3e;--fmid:#5a3a7e;
    }
    html{scroll-behavior:smooth}
    body{font-family:'Cormorant Garamond',serif;background:#0d0a1a;color:#f0e6ff;overflow-x:hidden;cursor:none}
    .cur{width:22px;height:22px;border:2px solid var(--fp);border-radius:50%;position:fixed;pointer-events:none;z-index:99999;transition:transform .12s,background .15s,width .2s,height .2s;mix-blend-mode:difference}
    .cur.hov{width:40px;height:40px;background:rgba(242,167,195,.15);border-color:var(--fl)}
    .dot{width:7px;height:7px;background:var(--fp);border-radius:50%;position:fixed;pointer-events:none;z-index:99999}
    ::-webkit-scrollbar{width:5px}
    ::-webkit-scrollbar-track{background:#0d0a1a}
    ::-webkit-scrollbar-thumb{background:var(--fl);border-radius:3px}
    button{cursor:none}a{cursor:none}
    input,textarea{background:rgba(255,255,255,.06);border:1px solid rgba(201,167,224,.3);border-radius:12px;color:#f0e6ff;padding:12px 18px;font-family:'Cormorant Garamond',serif;font-size:16px;outline:none;transition:border-color .3s,box-shadow .3s;width:100%}
    input:focus,textarea:focus{border-color:var(--fl);box-shadow:0 0 20px rgba(201,167,224,.3)}
    input::placeholder,textarea::placeholder{color:rgba(240,230,255,.4)}

    /* Animations */
    @keyframes float{0%,100%{transform:translateY(0) rotate(0deg)}33%{transform:translateY(-14px) rotate(2deg)}66%{transform:translateY(-7px) rotate(-1deg)}}
    @keyframes float2{0%,100%{transform:translateY(0)}50%{transform:translateY(-20px)}}
    @keyframes fadeUp{from{opacity:0;transform:translateY(28px)}to{opacity:1;transform:translateY(0)}}
    @keyframes fadeIn{from{opacity:0}to{opacity:1}}
    @keyframes scaleIn{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
    @keyframes gradShift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
    @keyframes glow{0%,100%{box-shadow:0 0 15px rgba(242,167,195,.3)}50%{box-shadow:0 0 45px rgba(242,167,195,.8)}}
    @keyframes textGlow{0%,100%{text-shadow:0 0 10px rgba(242,167,195,.5)}50%{text-shadow:0 0 35px rgba(242,167,195,1),0 0 70px rgba(201,167,224,.5)}}
    @keyframes twinkle{0%,100%{opacity:.2;transform:scale(.8)}50%{opacity:1;transform:scale(1.3)}}
    @keyframes spinSlow{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
    @keyframes ripple{0%{transform:scale(0);opacity:.8}100%{transform:scale(5);opacity:0}}
    @keyframes flicker{0%,94%,100%{opacity:1}95%{opacity:.3}97%{opacity:.8}98%{opacity:.2}}
    @keyframes scanline{0%{transform:translateY(-100%)}100%{transform:translateY(100vh)}}
    @keyframes bloodDrip{0%{height:0;opacity:.9}100%{height:100px;opacity:0}}
    @keyframes heartBeat{0%,100%{transform:scale(1)}14%{transform:scale(1.12)}28%{transform:scale(1)}42%{transform:scale(1.12)}70%{transform:scale(1)}}
    @keyframes pageEnter{from{opacity:0;transform:translateY(24px) scale(.99)}to{opacity:1;transform:translateY(0) scale(1)}}
    @keyframes slideLeft{from{opacity:0;transform:translateX(-40px)}to{opacity:1;transform:translateX(0)}}
    @keyframes slideRight{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:translateX(0)}}
    @keyframes bounceIn{0%{transform:scale(.3);opacity:0}50%{transform:scale(1.06)}70%{transform:scale(.95)}100%{transform:scale(1);opacity:1}}
    @keyframes shimmer{0%{background-position:-200% 0}100%{background-position:200% 0}}
    @keyframes particleFloat{0%{transform:translateY(100vh) rotate(0deg);opacity:0}10%{opacity:.8}90%{opacity:.4}100%{transform:translateY(-10vh) rotate(360deg);opacity:0}}
    @keyframes bookTilt{0%,100%{transform:perspective(800px) rotateY(0deg)}50%{transform:perspective(800px) rotateY(8deg)}}
    @keyframes glitch{0%,100%{clip-path:none}20%{clip-path:polygon(0 20%,100% 20%,100% 22%,0 22%)}40%{clip-path:polygon(0 65%,100% 65%,100% 68%,0 68%)}60%{clip-path:polygon(0 40%,100% 40%,100% 42%,0 42%)}}
    @keyframes rgbShift{0%,100%{text-shadow:2px 0 #ff0000,-2px 0 #0000ff}50%{text-shadow:-2px 0 #ff0000,2px 0 #0000ff}}
    @keyframes dustFloat{0%{transform:translateY(0) translateX(0);opacity:0}20%{opacity:.6}80%{opacity:.3}100%{transform:translateY(-60px) translateX(20px);opacity:0}}

    .page-enter{animation:pageEnter .65s cubic-bezier(.16,1,.3,1) forwards}
    .fade-up{animation:fadeUp .7s ease forwards}
    .scale-in{animation:scaleIn .5s ease forwards}
    .star{position:absolute;animation:twinkle ease-in-out infinite}
    .particle{position:fixed;pointer-events:none;z-index:1;border-radius:50%;animation:particleFloat linear infinite;opacity:0}
    .tab-active{background:linear-gradient(135deg,var(--fp),var(--fl))!important;color:white!important;box-shadow:0 4px 20px rgba(242,167,195,.4)!important}
    .shimmer-card{background:linear-gradient(90deg,rgba(255,255,255,.05) 0%,rgba(255,255,255,.12) 50%,rgba(255,255,255,.05) 100%);background-size:200% 100%;animation:shimmer 2s infinite}
    .book-card-3d{transition:transform .5s cubic-bezier(.34,1.56,.64,1),box-shadow .5s;transform-style:preserve-3d}
    .book-card-3d:hover{transform:translateY(-16px) rotateX(6deg) rotateZ(-1deg) scale(1.03)}
    .noise-overlay{position:fixed;inset:0;background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.04'/%3E%3C/svg%3E");pointer-events:none;z-index:9998;opacity:.5}
    .modal-overlay{position:fixed;inset:0;background:rgba(13,10,26,.88);backdrop-filter:blur(14px);z-index:1000;display:flex;align-items:center;justify-content:center;animation:fadeIn .3s ease}
    .buy-btn{display:flex;align-items:center;gap:8px;padding:10px 18px;border-radius:12px;border:none;font-family:'Cormorant Garamond',serif;font-size:.95rem;cursor:none;transition:all .3s;text-decoration:none}
    .buy-btn:hover{transform:translateY(-2px)}
    .star-btn{background:none;border:none;font-size:26px;cursor:none;transition:transform .2s}
    .star-btn:hover{transform:scale(1.35)}
    .dust{position:absolute;border-radius:50%;animation:dustFloat ease-out forwards;pointer-events:none}
  `}</style>
);

/* ─── OPEN LIBRARY COVER URLs ──────────────────────────────────────────── */
// Using Open Library covers by ISBN — free, public domain
const cover = (isbn, size = "M") =>
  `https://covers.openlibrary.org/b/isbn/${isbn}-${size}.jpg`;

/* ─── BOOK DATABASE ────────────────────────────────────────────────────── */
const BOOKS = {
  horror: [
    {
      id: "h1", title: "The Haunting of Hill House", author: "Shirley Jackson", isbn: "9780143039983",
      rating: 4.5, reviews: 2847, tomato: 94, adapted: true,
      adaptations: ["Netflix Series (2018)", "Film (1963)"],
      tags: ["Gothic", "Psychological", "Supernatural"],
      buy: "https://www.amazon.com/Haunting-Hill-House-Shirley-Jackson/dp/0143039989",
      pdf: "https://archive.org/details/hauntingofhillho00jack",
      goodreads: "https://www.goodreads.com/book/show/89716.The_Haunting_of_Hill_House",
      plot: "No live organism can continue for long to exist sanely under conditions of absolute reality; even larks and katydids are supposed, by some, to dream. Hill House, not sane, stood by itself against its hills, holding darkness within. Four people — Eleanor, Theodora, Luke, and Dr. Montague — gather at the infamous Hill House to investigate its supernatural reputation. As the nights grow more terrifying, Eleanor's fragile psyche begins to unravel. The house, sentient and hungry, seems to call out specifically to her. What starts as a ghost hunt becomes a profound, horrifying spiral into madness, belonging, and the terror of being truly seen by something ancient and unknowable.",
      characters: [{ name: "Eleanor Vance", role: "Protagonist", avatar: "👩‍🦱", desc: "A fragile, lonely woman who has spent her life as a caretaker. Hill House recognizes something in her—and she begins to recognize herself in it." }, { name: "Theodora", role: "Companion", avatar: "👩", desc: "Vivacious and artistic, Theo serves as Eleanor's mirror—everything Eleanor is not, yet desires to be." }, { name: "Dr. Montague", role: "Investigator", avatar: "👨‍🔬", desc: "The earnest paranormal researcher who assembled this ill-fated group, convinced of Hill House's supernatural nature." }],
    },
    {
      id: "h2", title: "It", author: "Stephen King", isbn: "9781501156700",
      rating: 4.7, reviews: 8901, tomato: 86, adapted: true,
      adaptations: ["TV Miniseries (1990)", "Film (2017)", "Film: Chapter Two (2019)"],
      tags: ["Monster", "Coming-of-age", "Small Town"],
      buy: "https://www.amazon.com/dp/1501156700",
      pdf: "https://archive.org/search?query=stephen+king+it",
      goodreads: "https://www.goodreads.com/book/show/830502.It",
      plot: "In the summer of 1958, seven misfit children in Derry, Maine, are drawn together by a shared terror—an ancient, shape-shifting entity that feeds on fear and preys on children. It most often appears as Pennywise the Dancing Clown. Decades later, the Losers Club—now adults who have suppressed their memories—are called back to Derry when the killings begin again. Their childhood oath demands they finish what they started. King's masterwork is about the horror of growing up, the way childhood trauma echoes through a lifetime, and the saving grace of true friendship against absolute, cosmic evil.",
      characters: [{ name: "Bill Denbrough", role: "Leader", avatar: "👦", desc: "Haunted by his little brother Georgie's death, Bill's stutter and grief drive the Losers Club's mission." }, { name: "Pennywise / IT", role: "Ancient Evil", avatar: "🤡", desc: "A deadlights-bearing entity older than the universe, wearing a clown's face as its most efficient mask of horror." }, { name: "Beverly Marsh", role: "Heart of the Club", avatar: "👧", desc: "Brave and scarred by an abusive home, Beverly sees the silver earring—and what must be done." }],
    },
    {
      id: "h3", title: "Mexican Gothic", author: "Silvia Moreno-Garcia", isbn: "9781529402650",
      rating: 4.3, reviews: 4562, tomato: 88, adapted: false, adaptations: [],
      tags: ["Gothic", "1950s Mexico", "Body Horror"],
      buy: "https://www.amazon.com/dp/0525620788",
      pdf: "https://openlibrary.org/works/OL20660538W",
      goodreads: "https://www.goodreads.com/book/show/53152636-mexican-gothic",
      plot: "Mexico City, 1950. Socialite Noemí Taboada is sent to rescue her newly married cousin Catalina from the remote Doyle mansion, High Place, after receiving a disturbing letter about poisonous gases and rot in the walls. What she finds is a crumbling estate run by the ancient Howard Doyle and his repellent family, permeated by a mushroom-sweet smell and something darker beneath. Noemí begins experiencing terrifying visions and nightmares laced with gold. Moreno-Garcia weaves together eugenics, colonial horror, and psychic fungal terror in this lush, suffocating Gothic masterpiece.",
      characters: [{ name: "Noemí Taboada", role: "Protagonist", avatar: "👩‍🦫", desc: "A sharp, fashionable socialite who refuses to be gaslit by ancient evil or smug Englishmen." }, { name: "Howard Doyle", role: "Patriarch", avatar: "👴", desc: "Ancient, decrepit, and impossibly alive—Howard's obsession with eugenics and immortality has corrupted everything." }, { name: "Francis Doyle", role: "Reluctant Ally", avatar: "👨‍🦱", desc: "Soft-spoken and surprisingly kind, Francis is a prisoner of his own family's monstrous legacy." }],
    },
    {
      id: "h4", title: "The Shining", author: "Stephen King", isbn: "9780307743657",
      rating: 4.8, reviews: 11200, tomato: 93, adapted: true,
      adaptations: ["Film by Kubrick (1980)", "TV Miniseries (1997)", "Doctor Sleep Film (2019)"],
      tags: ["Haunted Hotel", "Family Horror", "Psychological"],
      buy: "https://www.amazon.com/dp/0307743659",
      pdf: "https://archive.org/search?query=the+shining+stephen+king",
      goodreads: "https://www.goodreads.com/book/show/11588.The_Shining",
      plot: "Jack Torrance, a recovering alcoholic and struggling writer, takes a job as winter caretaker at the isolated Overlook Hotel in Colorado. He brings his wife Wendy and young son Danny, who possesses 'the shining'—a psychic gift that lets him sense the hotel's monstrous history. As snowdrifts trap the family, the Overlook's malevolent presence begins feeding on Jack's rage and despair, slowly turning him into a weapon against his own family. King's most autobiographical novel is a devastating portrait of addiction, family violence, and what it means to fail the people you love most.",
      characters: [{ name: "Jack Torrance", role: "Father/Antagonist", avatar: "👨", desc: "A good man crumbling under addiction and failure, becoming the vessel for the hotel's murderous history." }, { name: "Danny Torrance", role: "Child with Gift", avatar: "👦", desc: "Five years old with the psychic 'shining,' Danny sees the hotel's horrors that adults cannot." }, { name: "Tony", role: "Danny's Inner Voice", avatar: "🌀", desc: "The imaginary friend who is really Danny's future self, trying to warn him of what's coming." }],
    },
    {
      id: "h5", title: "Rebecca", author: "Daphne du Maurier", isbn: "9780380730407",
      rating: 4.6, reviews: 9300, tomato: 98, adapted: true,
      adaptations: ["Film by Hitchcock (1940)", "Netflix Film (2020)"],
      tags: ["Gothic Romance", "Mystery", "Psychological"],
      buy: "https://www.amazon.com/dp/038073040X",
      pdf: "https://archive.org/details/rebecca00duma",
      goodreads: "https://www.goodreads.com/book/show/17899948-rebecca",
      plot: "Last night I dreamt I went to Manderley again. So begins one of literature's most haunting opening lines. A shy young woman marries the wealthy widower Maxim de Winter and moves to his grand estate, Manderley. But the shadow of his first wife Rebecca never lifts. The housekeeper Mrs. Danvers is devoted to Rebecca's memory to the point of obsession. As the new Mrs. de Winter unravels the truth of Rebecca's death, she discovers secrets that could destroy everything. Du Maurier's gothic masterpiece is a study in jealousy, identity, and the way the dead can tyrannize the living.",
      characters: [{ name: "The Second Mrs. de Winter", role: "Narrator/Protagonist", avatar: "👩", desc: "Never named, always overshadowed—she must find herself in a house haunted by another woman's perfection." }, { name: "Maxim de Winter", role: "Husband", avatar: "🧔", desc: "Brooding, kind, and carrying a terrible secret about the first Mrs. de Winter." }, { name: "Mrs. Danvers", role: "Housekeeper", avatar: "👩‍🦳", desc: "Ice-cold and devoted to Rebecca's memory—one of literature's most chilling antagonists." }],
    },
    {
      id: "h6", title: "Beloved", author: "Toni Morrison", isbn: "9781400033416",
      rating: 4.5, reviews: 7800, tomato: 80, adapted: true,
      adaptations: ["Film (1998)"],
      tags: ["Historical Horror", "Slavery", "Supernatural"],
      buy: "https://www.amazon.com/dp/1400033411",
      pdf: "https://archive.org/search?query=beloved+toni+morrison",
      goodreads: "https://www.goodreads.com/book/show/6228.Beloved",
      plot: "Set in post-Civil War Ohio, Sethe is a formerly enslaved woman haunted—literally—by the ghost of her baby daughter, who died by Sethe's own hand to save her from slavery. When a young woman calling herself Beloved arrives at their door, Sethe's buried trauma is exhumed. Morrison's Pulitzer Prize-winning novel is the most terrifying kind of horror: one rooted entirely in real, historical atrocity. The supernatural here is an expression of grief so profound it becomes a physical presence, demanding to be witnessed.",
      characters: [{ name: "Sethe", role: "Protagonist", avatar: "👩‍🦱", desc: "A mother whose love became the most devastating act of her life—and who must now learn to live for herself." }, { name: "Beloved", role: "The Ghost", avatar: "👻", desc: "The embodied grief of a murdered child, and of every enslaved person denied a name and a story." }, { name: "Paul D", role: "Survivor/Partner", avatar: "👨‍🦱", desc: "A fellow survivor whose own trauma makes him the only one who might truly understand Sethe." }],
    },
  ],
  romance: [
    {
      id: "r1", title: "The Hating Game", author: "Sally Thorne", isbn: "9780062439598",
      rating: 4.4, reviews: 6234, tomato: 62, adapted: true,
      adaptations: ["Film (2021)"],
      tags: ["Enemies to Lovers", "Office Romance", "Witty"],
      buy: "https://www.amazon.com/dp/0062439596",
      pdf: "https://openlibrary.org/works/OL17756830W",
      goodreads: "https://www.goodreads.com/book/show/31248796-the-hating-game",
      plot: "Lucy Hutton and Joshua Templeman share an office and an intense mutual hatred. When both are up for the same executive promotion, their battle of wills escalates dangerously—into something that starts to feel less like hatred and more like desire. Thorne's debut crackles with wit and chemistry, the banter so sharp you could cut yourself on it. An enemies-to-lovers story that earns every electric moment of its inevitable ending.",
      characters: [{ name: "Lucy Hutton", role: "Protagonist", avatar: "👩‍🦳", desc: "Cheerful, competitive, and refusing to lose to the infuriatingly perfect Joshua." }, { name: "Joshua Templeman", role: "Love Interest", avatar: "👨‍💼", desc: "Cold, precise, devastatingly handsome—and hiding a softness that Lucy is slowly uncovering." }],
    },
    {
      id: "r2", title: "Beach Read", author: "Emily Henry", isbn: "9781984806734",
      rating: 4.5, reviews: 9876, tomato: 91, adapted: false, adaptations: [],
      tags: ["Opposites Attract", "Writers", "Dual POV"],
      buy: "https://www.amazon.com/dp/1984806734",
      pdf: "https://openlibrary.org/works/OL20883374W",
      goodreads: "https://www.goodreads.com/book/show/52867387-beach-read",
      plot: "January Andrews writes romance novels. She believes in happy endings—or she did, until her father died and left her a beach house, a secret second family, and a shattered faith in love. Next door lives Augustus Everett, a literary novelist who doesn't believe in happy endings. They make a bet: swap genres for the summer. She'll write literary fiction; he'll write romance. As they research each other's worlds, they begin to fall into the story neither expected. Henry's novel is the rare book that's genuinely funny, genuinely sad, and genuinely romantic all at once.",
      characters: [{ name: "January Andrews", role: "Romance Novelist", avatar: "👩", desc: "Grief-stricken and cynical about love, hiding her devastation behind sunshine and perfect plots." }, { name: "Augustus Everett", role: "Literary Novelist", avatar: "👨‍🎤", desc: "Brooding, brilliant, and concealing wounds that match January's perfectly." }],
    },
    {
      id: "r3", title: "People We Meet on Vacation", author: "Emily Henry", isbn: "9781984806758",
      rating: 4.5, reviews: 8400, tomato: 89, adapted: false, adaptations: [],
      tags: ["Best Friends to Lovers", "Travel", "Dual Timeline"],
      buy: "https://www.amazon.com/dp/1984806750",
      pdf: "https://openlibrary.org/works/OL24217396W",
      goodreads: "https://www.goodreads.com/book/show/54015739-people-we-meet-on-vacation",
      plot: "Alex and Poppy are opposites who became best friends and take one vacation together each year. Two years ago, something happened that ended their friendship. Now Poppy is miserable, and she convinces Alex to give their friendship one more trip. Alternating between past summers and the present journey, Henry weaves a slow-burn story about the peculiar agony of loving someone you cannot lose but cannot keep. A masterclass in yearning.",
      characters: [{ name: "Poppy Wright", role: "Travel Writer", avatar: "👩‍🦱", desc: "Spontaneous and vivacious, hiding that the only trip that ever mattered was the one that ended everything." }, { name: "Alex Nilsen", role: "English Teacher", avatar: "👨‍🏫", desc: "Steady, careful, and quietly in love with someone who keeps almost-realizing it." }],
    },
    {
      id: "r4", title: "It Ends with Us", author: "Colleen Hoover", isbn: "9781501110375",
      rating: 4.4, reviews: 15600, tomato: 75, adapted: true,
      adaptations: ["Film (2024)"],
      tags: ["Emotional", "Difficult Themes", "Powerful"],
      buy: "https://www.amazon.com/dp/1501110373",
      pdf: "https://openlibrary.org/works/OL17352654W",
      goodreads: "https://www.goodreads.com/book/show/27362503-it-ends-with-us",
      plot: "Lily Bloom has always had a soft spot for the wrong kind of love. When she meets neurosurgeon Ryle Kincaid—confident, driven, impossibly charming—she falls fast. But as their relationship deepens, so do the cracks in Ryle's perfect facade. When her first love, Atlas, reappears, Lily must reckon with the cycle her own mother endured. Hoover's most acclaimed novel is devastating, unflinching, and ultimately about what it means to end the patterns that hurt us—even when we love the person creating them.",
      characters: [{ name: "Lily Bloom", role: "Protagonist", avatar: "👩‍🌾", desc: "A survivor learning that strength is not staying—it is choosing to end what harms you." }, { name: "Ryle Kincaid", role: "Neurosurgeon", avatar: "👨‍⚕️", desc: "Magnetic and flawed—a man whose damage makes him dangerous in ways that take time to see." }, { name: "Atlas Corrigan", role: "First Love", avatar: "🧑‍🍳", desc: "Lily's teenage shelter, reappearing at the moment she most needs to remember who she was." }],
    },
    {
      id: "r5", title: "The Bronze Horseman", author: "Paullina Simons", isbn: "9780062374424",
      rating: 4.8, reviews: 7600, tomato: 79, adapted: false, adaptations: [],
      tags: ["WWII", "Epic Romance", "Historical"],
      buy: "https://www.amazon.com/dp/0062374427",
      pdf: "https://openlibrary.org/works/OL5736750W",
      goodreads: "https://www.goodreads.com/book/show/11204.The_Bronze_Horseman",
      plot: "Leningrad, summer 1941. On the last day before war changes everything, eighteen-year-old Tatiana Metanova spots a soldier eating ice cream on Nevsky Prospekt. Alexander Belov is a Red Army lieutenant with a devastating secret. Against the backdrop of the 900-day siege of Leningrad—starvation, bombing, impossible cold—they fall into a love that defies everything: ideology, family loyalty, and death itself. One of the most devastating, beautiful, and brutal love stories ever written. Not for the faint of heart—which is exactly why it stays with you forever.",
      characters: [{ name: "Tatiana Metanova", role: "Protagonist", avatar: "👩‍🦳", desc: "Pure-hearted and fierce, Tatiana's love is as vast and enduring as the Russian winter." }, { name: "Alexander Belov", role: "Soldier", avatar: "👨‍🦱", desc: "Fighting two wars—the one outside and the one inside—carrying a secret that could cost him everything." }],
    },
  ],
  fantasy: [
    {
      id: "f1", title: "The Name of the Wind", author: "Patrick Rothfuss", isbn: "9780756404741",
      rating: 4.8, reviews: 12000, tomato: 95, adapted: false, adaptations: [],
      tags: ["Magic School", "Bard", "Frame Story"],
      buy: "https://www.amazon.com/dp/0756404746",
      pdf: "https://archive.org/search?query=name+of+the+wind+rothfuss",
      goodreads: "https://www.goodreads.com/book/show/186074.The_Name_of_the_Wind",
      plot: "My name is Kvothe. You may have heard of me. So begins the autobiography of the most notorious wizard, musician, and assassin the world has ever known—told in his own words, to the Chronicler, over three days. Kvothe recounts his childhood with a traveling troupe of performers, his years of starvation on the streets, and his rise through the University where he learned to call the name of the wind itself. Rothfuss writes prose so beautiful it aches. This is the rare fantasy that is as much a meditation on legend and storytelling as it is an adventure.",
      characters: [{ name: "Kvothe", role: "Protagonist/Legend", avatar: "👨‍🎤", desc: "Red-haired, genius, and burning—a boy who became a legend and then hid from it." }, { name: "Denna", role: "Love of His Life", avatar: "👩‍🦱", desc: "A woman like a song you can never quite remember—beautiful, ungraspable, always just out of reach." }, { name: "Auri", role: "The Underthing Girl", avatar: "👧", desc: "Delicate and otherworldly, Auri lives in the tunnels beneath the University in her own perfect private world." }],
    },
    {
      id: "f2", title: "A Court of Thorns and Roses", author: "Sarah J. Maas", isbn: "9781619634459",
      rating: 4.6, reviews: 15000, tomato: 85, adapted: false, adaptations: ["TV Series (in development)"],
      tags: ["Fae", "Enemies to Lovers", "Dark Fantasy"],
      buy: "https://www.amazon.com/dp/1619634457",
      pdf: "https://openlibrary.org/works/OL17353028W",
      goodreads: "https://www.goodreads.com/book/show/16096824-a-court-of-thorns-and-roses",
      plot: "Nineteen-year-old huntress Feyre Archeron kills a wolf in the woods. When a terrifying beast-like faerie arrives to exact a debt, she is taken to Prythian—the magical land of the Fae, sealed behind a wall from the mortal world. There, she discovers the faeries are not the monsters of legend, and that an ancient curse is slowly draining all light from the land. To break it, she must do the impossible—and survive a Faerie court designed to destroy her. Book one of a series that escalates into one of the most beloved (and divisive) fantasy epics of the 2010s.",
      characters: [{ name: "Feyre Archeron", role: "Huntress → Heroine", avatar: "👩", desc: "Poor, determined, and fiercely protective of her family—transformed by the faerie world into something far more powerful." }, { name: "Tamlin", role: "High Lord of Spring", avatar: "🧝‍♂️", desc: "Golden, cursed, and tender—though the later books complicate this considerably." }, { name: "Rhysand", role: "High Lord of Night", avatar: "😈", desc: "The most powerful High Lord in history, and the character the series truly belongs to." }],
    },
    {
      id: "f3", title: "Jonathan Strange & Mr Norrell", author: "Susanna Clarke", isbn: "9781582344164",
      rating: 4.3, reviews: 5800, tomato: 92, adapted: true, adaptations: ["BBC Series (2015)"],
      tags: ["Alternate History", "English Magic", "Footnotes"],
      buy: "https://www.amazon.com/dp/1582344167",
      pdf: "https://archive.org/search?query=jonathan+strange+mr+norrell",
      goodreads: "https://www.goodreads.com/book/show/14201.Jonathan_Strange_Mr_Norrell",
      plot: "England, 1806. Magic has been absent for three hundred years—until the reclusive Mr. Norrell reveals himself as the only practicing magician in the country. He soon takes on a pupil, the dazzling Jonathan Strange. Together they assist Wellington against Napoleon and restore England's magical heritage. But the bargain Norrell made to accomplish his first miracle has consequences neither man anticipated: a terrifying faerie called the Gentleman with the Thistle-Down Hair, who begins stealing people's souls. Clarke's novel reads like a Victorian classic discovered in an alternate timeline—complete with footnotes.",
      characters: [{ name: "Mr. Norrell", role: "The First Magician", avatar: "👴", desc: "Pedantic, hoarding, and secretly terrified—Norrell wants magic to be respectable, not miraculous." }, { name: "Jonathan Strange", role: "The Second Magician", avatar: "🧙", desc: "Brilliant, romantic, and drawn to the wild magic Norrell fears—Strange becomes exactly what he was warned against." }, { name: "The Gentleman", role: "Faerie Antagonist", avatar: "🧚", desc: "Beautiful, callous, and utterly inhuman—a being for whom human suffering is simply not interesting." }],
    },
    {
      id: "f4", title: "The Way of Kings", author: "Brandon Sanderson", isbn: "9780765326355",
      rating: 4.9, reviews: 18500, tomato: 94, adapted: false, adaptations: [],
      tags: ["Epic Fantasy", "Magic System", "War"],
      buy: "https://www.amazon.com/dp/0765326353",
      pdf: "https://archive.org/search?query=way+of+kings+sanderson",
      goodreads: "https://www.goodreads.com/book/show/7235533-the-way-of-kings",
      plot: "On the shattered plains of Roshar, where highstorms scour the land and civilization clings to rock formations, three lives intersect. Kaladin, a surgeon's son turned slave, discovers a power called Stormlight that might save—or destroy—him. Shallan, a young woman, seeks to steal from a renowned scholar to save her family. Dalinar, a highprince haunted by visions of ancient knights called Radiants, questions the very war he leads. Sanderson's Stormlight Archive is one of the most ambitious fantasy series ever attempted—a world built with the density of reality itself.",
      characters: [{ name: "Kaladin Stormblessed", role: "Slave → Radiant", avatar: "⚡", desc: "A leader who cannot stop failing to protect the people he loves, until he discovers he was never supposed to do it alone." }, { name: "Shallan Davar", role: "Scholar/Thief", avatar: "👩‍🎨", desc: "Sharp-tongued and secretly shattered, Shallan's art captures truths her mind refuses to acknowledge." }, { name: "Dalinar Kholin", role: "The Blackthorn", avatar: "🗡️", desc: "A warlord trying to become a statesman, guided by visions of ancient honor he's not sure he deserves." }],
    },
    {
      id: "f5", title: "The Priory of the Orange Tree", author: "Samantha Shannon", isbn: "9781635570304",
      rating: 4.4, reviews: 6700, tomato: 88, adapted: false, adaptations: [],
      tags: ["Dragons", "Feminist Fantasy", "World-Building"],
      buy: "https://www.amazon.com/dp/1635570301",
      pdf: "https://openlibrary.org/works/OL19731034W",
      goodreads: "https://www.goodreads.com/book/show/40275288-the-priory-of-the-orange-tree",
      plot: "A world divided by an ancient dragon war. Queen Sabran the Ninth must produce an heir to stave off the return of the Nameless One—a world-ending dragon sealed beneath the sea. Her protector, Ead Duryan, harbors a secret: she is a mage of the Priory, sent to guard Sabran through forbidden means. Across the Abyss, dragonrider Tané risks everything for her dream, only to find herself tangled in a conspiracy. Shannon's standalone epic is unapologetically feminist, queer, and gloriously dragon-filled.",
      characters: [{ name: "Ead Duryan", role: "Lady-in-Waiting/Mage", avatar: "👩‍🦱", desc: "A spy, a protector, and a woman falling in love with the queen she is sworn to guard." }, { name: "Queen Sabran", role: "Queen of Inys", avatar: "👑", desc: "Born into divine duty she never chose, Sabran must decide what kind of ruler—and person—she wants to be." }, { name: "Tané", role: "Dragonrider", avatar: "🐉", desc: "A girl from a fishing village who earned the rarest honor—and must decide how much she'll sacrifice to keep it." }],
    },
  ],
  scifi: [
    {
      id: "s1", title: "Dune", author: "Frank Herbert", isbn: "9780441013593",
      rating: 4.9, reviews: 20000, tomato: 83, adapted: true,
      adaptations: ["Film (1984)", "Film (2021)", "Film: Part Two (2024)"],
      tags: ["Space Opera", "Ecology", "Messiah"],
      buy: "https://www.amazon.com/dp/0441013597",
      pdf: "https://archive.org/details/dune00herb_2",
      goodreads: "https://www.goodreads.com/book/show/44767458-dune",
      plot: "The desert planet Arrakis—Dune—is the only source of the most valuable substance in the universe: the Spice Melange, which extends life, enhances consciousness, and makes interstellar travel possible. When the noble House Atreides is granted stewardship of Dune, young Paul Atreides arrives to find conspiracy, prophecy, and the beginnings of his own terrifying destiny. Herbert's 1965 masterwork invented modern space opera while interrogating the nature of heroism, ecology, religion, and the devastating consequences of having a messiah. The first act of a tragedy so vast it encompasses galaxies.",
      characters: [{ name: "Paul Atreides", role: "Heir → Messiah", avatar: "🧑", desc: "A boy trained for greatness who must choose between becoming the savior the universe wants and the human being he is." }, { name: "Lady Jessica", role: "Bene Gesserit / Mother", avatar: "👩", desc: "A woman who defied her order for love and, in doing so, set prophecy in motion." }, { name: "Stilgar", role: "Fremen Naib", avatar: "🏜️", desc: "A desert warrior whose people have survived impossibly and who sees in Paul what he both hopes and fears." }],
    },
    {
      id: "s2", title: "The Left Hand of Darkness", author: "Ursula K. Le Guin", isbn: "9780441478125",
      rating: 4.5, reviews: 8900, tomato: 99, adapted: false, adaptations: [],
      tags: ["Gender", "Alien Worlds", "Hugo Award"],
      buy: "https://www.amazon.com/dp/044100731X",
      pdf: "https://archive.org/search?query=left+hand+of+darkness+le+guin",
      goodreads: "https://www.goodreads.com/book/show/18423.The_Left_Hand_of_Darkness",
      plot: "Genly Ai is an envoy from the Ekumen, sent to the planet Winter—Gethen—to invite its people to join a league of civilizations. But Gethen is utterly alien in one crucial way: its inhabitants are ambisexual, shifting between genders seasonally. Genly, shaped by his own gender assumptions, finds himself unable to fully understand his only ally—the brilliant, disgraced politician Estraven. Le Guin's masterpiece is a profound meditation on gender, trust, loyalty, and the alien nature of difference—published in 1969 and more radical now than ever.",
      characters: [{ name: "Genly Ai", role: "Envoy from the Stars", avatar: "🧑‍🚀", desc: "A human envoy who must confront his own assumptions about gender to truly understand the world he's been sent to." }, { name: "Estraven", role: "Exiled Prime Minister", avatar: "🧊", desc: "Brilliant, loyal, and profoundly misunderstood—the most human character in the book is the one without fixed gender." }],
    },
    {
      id: "s3", title: "Ender's Game", author: "Orson Scott Card", isbn: "9780812550702",
      rating: 4.6, reviews: 14500, tomato: 61, adapted: true, adaptations: ["Film (2013)"],
      tags: ["Military Sci-Fi", "Child Genius", "War Games"],
      buy: "https://www.amazon.com/dp/0812550706",
      pdf: "https://archive.org/search?query=enders+game+orson+scott+card",
      goodreads: "https://www.goodreads.com/book/show/375802.Ender_s_Game",
      plot: "Andrew 'Ender' Wiggin is six years old and already the most gifted military mind Earth has produced. Taken to Battle School—an orbital station where children train for war—Ender rises through increasingly brutal simulations, isolated by his commanders to force him to develop strategic genius under pressure. All of this preparation is for the buggers: an alien species that nearly destroyed humanity twice. What Ender doesn't know is the most devastating reveal in science fiction: the 'simulations' were never simulations.",
      characters: [{ name: "Ender Wiggin", role: "Child Commander", avatar: "👦", desc: "A boy trained to be a weapon who remains, despite everything, the most empathetic mind in the room." }, { name: "Valentine Wiggin", role: "Sister/Anchor", avatar: "👧", desc: "The person who keeps Ender human when every system around him is trying to hollow him out." }, { name: "Graff", role: "Battle School Commander", avatar: "👨‍✈️", desc: "The man who breaks children to build soldiers—and who believes it's the only way humanity survives." }],
    },
    {
      id: "s4", title: "Flowers for Algernon", author: "Daniel Keyes", isbn: "9780156030304",
      rating: 4.5, reviews: 9800, tomato: 88, adapted: true, adaptations: ["Film: Charly (1968)", "Musical Adaptations"],
      tags: ["Intelligence", "Emotional", "Tragedy"],
      buy: "https://www.amazon.com/dp/015603441X",
      pdf: "https://archive.org/search?query=flowers+for+algernon+keyes",
      goodreads: "https://www.goodreads.com/book/show/18373.Flowers_for_Algernon",
      plot: "Charlie Gordon is a 32-year-old man with an IQ of 68 who volunteers for a revolutionary surgical procedure that triples his intelligence. His journals—progress reports written in his own hand—document the terrifying transformation: the awakening of a genius who begins to see the cruelty in the pity everyone showed him, and who falls in love with his teacher. But Algernon, the mouse who underwent the same procedure, has shown that the effect is temporary. As Charlie watches himself begin to regress, the question becomes unbearable: what is it like to know you are becoming less?",
      characters: [{ name: "Charlie Gordon", role: "Protagonist", avatar: "🧠", desc: "A man who wanted only to be smart, and discovered that intelligence without emotional maturity is its own kind of tragedy." }, { name: "Alice Kinnian", role: "Teacher/Love", avatar: "👩‍🏫", desc: "Charlie's literacy teacher who discovers she fell in love with someone who no longer exists." }],
    },
  ],
  mystery: [
    {
      id: "m1", title: "And Then There Were None", author: "Agatha Christie", isbn: "9780312330873",
      rating: 4.7, reviews: 18000, tomato: 97, adapted: true,
      adaptations: ["Multiple Stage Plays", "BBC Series (2015)", "Various Films"],
      tags: ["Locked Room", "Whodunit", "Classic"],
      buy: "https://www.amazon.com/dp/0312330871",
      pdf: "https://archive.org/details/andthentherewe00chri",
      goodreads: "https://www.goodreads.com/book/show/16299.And_Then_There_Were_None",
      plot: "Ten strangers with dark secrets in their pasts are lured to Indian Island under various pretexts—none of them knowing who has invited them. That evening, an accusation is read: each of the ten has been responsible for someone's death and escaped legal justice. Then they begin to die, one by one, in the manner described by an old nursery rhyme, Ten Little Soldiers, framed on every bedroom wall. Christie's best-selling novel is a masterpiece of tension and ingenuity—the most satisfying locked-room mystery ever written, with a solution that breaks all the rules and still works perfectly.",
      characters: [{ name: "Judge Wargrave", role: "The Judge", avatar: "⚖️", desc: "A retired judge whose entire life has been devoted to one question: what does justice actually mean?" }, { name: "Vera Claythorne", role: "The Secretary", avatar: "👩", desc: "Competent and composed, hiding a death at the beach that she both mourns and cannot quite regret." }, { name: "Philip Lombard", role: "The Adventurer", avatar: "🔫", desc: "Resourceful, amoral, and genuinely useful in a crisis—the one person who might actually survive." }],
    },
    {
      id: "m2", title: "The Girl with the Dragon Tattoo", author: "Stieg Larsson", isbn: "9780307949486",
      rating: 4.6, reviews: 13500, tomato: 86, adapted: true,
      adaptations: ["Swedish Film (2009)", "US Film (2011)"],
      tags: ["Crime", "Nordic Noir", "Hacker"],
      buy: "https://www.amazon.com/dp/0307949486",
      pdf: "https://archive.org/search?query=girl+with+dragon+tattoo+larsson",
      goodreads: "https://www.goodreads.com/book/show/2429135.The_Girl_with_the_Dragon_Tattoo",
      plot: "Journalist Mikael Blomkvist, disgraced after a libel conviction, is hired by the elderly Henrik Vanger to investigate the disappearance of his niece Harriet forty years ago. Assisting him is Lisbeth Salander—a brilliant, antisocial computer hacker with a photographic memory and a history of violence against men who hurt women. Together they uncover a trail of murder reaching back decades into the Vanger family's darkest secrets. A thriller that is also a profound, furious novel about violence against women—and about the particular kind of strength required to survive it.",
      characters: [{ name: "Lisbeth Salander", role: "Hacker/Investigator", avatar: "💻", desc: "One of literature's most iconic figures: a victim who became a predator who became something harder to categorize—a survivor." }, { name: "Mikael Blomkvist", role: "Journalist", avatar: "📰", desc: "An idealist journalist who thought he understood corruption until he encountered the Vanger family." }],
    },
    {
      id: "m3", title: "Big Little Lies", author: "Liane Moriarty", isbn: "9780425274866",
      rating: 4.4, reviews: 10200, tomato: 90, adapted: true, adaptations: ["HBO Series (2017)"],
      tags: ["Domestic", "Dark Humor", "Women's Fiction"],
      buy: "https://www.amazon.com/dp/0425274861",
      pdf: "https://openlibrary.org/works/OL17625987W",
      goodreads: "https://www.goodreads.com/book/show/19486412-big-little-lies",
      plot: "Someone died at a school trivia night in Pirriwee, Australia. The police are investigating. The story unspools backwards through the lives of three women: Madeline, small and fierce; Celeste, luminously beautiful; and Jane, young and haunted. Their children are entangled in accusations of bullying. Their marriages are not what they appear. Moriarty writes comedy and tragedy in perfect proportion—a book about the little lies we tell to protect ourselves, and the big ones we tell to protect the people we love.",
      characters: [{ name: "Madeline Martha Mackenzie", role: "The Force of Nature", avatar: "💥", desc: "Righteous, funny, and deeply invested in everyone else's business—including her own complicated ones." }, { name: "Celeste Wright", role: "The Beautiful One", avatar: "👩‍🦳", desc: "Perfect on the outside, enduring something no one suspects—a portrait of the invisible architecture of abuse." }, { name: "Jane Chapman", role: "The New One", avatar: "👩‍🦱", desc: "Young and haunted by a night she can't escape, trying to give her son a better beginning than hers had." }],
    },
  ],
  thriller: [
    {
      id: "t1", title: "Gone Girl", author: "Gillian Flynn", isbn: "9780307588371",
      rating: 4.6, reviews: 14500, tomato: 87, adapted: true, adaptations: ["Film (2014)"],
      tags: ["Psychological", "Dual POV", "Marriage"],
      buy: "https://www.amazon.com/dp/0307588378",
      pdf: "https://archive.org/search?query=gone+girl+gillian+flynn",
      goodreads: "https://www.goodreads.com/book/show/19288043-gone-girl",
      plot: "On their fifth wedding anniversary, Nick Dunne's wife Amy disappears. As the police investigation intensifies and the media circus descends, the portrait of Nick and Amy's perfect marriage crumbles into something unrecognizable. Flynn gives us two unreliable narrators—Nick's present-tense account and Amy's diary, stretching back years. The midpoint revelation is one of the most stunning in thriller history. What follows is a cold, brilliant, genuinely terrifying examination of performance, gender, and what happens when two people who are very good at lying marry each other.",
      characters: [{ name: "Nick Dunne", role: "Husband", avatar: "👨", desc: "Charming, slippery, and guilty of enough that you're never sure exactly what he's guilty of." }, { name: "Amy Elliott Dunne", role: "The Amazing Amy", avatar: "👩‍🦳", desc: "The most terrifying villain in literary fiction—because she is also, in some ways, entirely correct." }],
    },
    {
      id: "t2", title: "The Silent Patient", author: "Alex Michaelides", isbn: "9781250301697",
      rating: 4.5, reviews: 11200, tomato: 85, adapted: false, adaptations: [],
      tags: ["Psychological", "Therapist", "Twist Ending"],
      buy: "https://www.amazon.com/dp/1250301696",
      pdf: "https://openlibrary.org/works/OL20082261W",
      goodreads: "https://www.goodreads.com/book/show/40097951-the-silent-patient",
      plot: "Alicia Berenson, a famous painter, shoots her husband five times and then never speaks another word. She is sent to a secure forensic unit, The Grove, where criminal psychotherapist Theo Faber becomes obsessed with uncovering why she did it—and breaking her silence. Michaelides constructs his debut with precision, layering the mystery through Theo's sessions with Alicia and her diary entries from before the murder. The twist is one of those endings that makes you immediately flip back to the beginning, reading differently. A debut that announced one of the most skilled plotters in the genre.",
      characters: [{ name: "Alicia Berenson", role: "The Patient", avatar: "🎨", desc: "Silent and brilliant, her paintings the only testimony to what she knows—and what was done to her." }, { name: "Theo Faber", role: "Psychotherapist", avatar: "🛋️", desc: "Obsessive and methodical, Theo thinks he's uncovering Alicia's secrets. He hasn't considered his own." }],
    },
    {
      id: "t3", title: "Behind Closed Doors", author: "B.A. Paris", isbn: "9781250121004",
      rating: 4.2, reviews: 7800, tomato: 78, adapted: false, adaptations: [],
      tags: ["Domestic Thriller", "Marriage", "Dark"],
      buy: "https://www.amazon.com/dp/1250121000",
      pdf: "https://openlibrary.org/works/OL17576497W",
      goodreads: "https://www.goodreads.com/book/show/28587957-behind-closed-doors",
      plot: "Jack and Grace Angel are the perfect couple—gracious hosts, devoted to each other, beloved by their friends. But Grace never has her mobile phone. She is never alone. Every detail of their perfect life has been engineered to project an image that is nothing like the reality. Behind Closed Doors is the domestic thriller that defined a subgenre—a portrait of coercive control so precisely rendered it serves as both entertainment and warning. Paris writes with the procedural precision of a true crime case and the moral urgency of a manifesto.",
      characters: [{ name: "Grace Angel", role: "Wife/Prisoner", avatar: "😶", desc: "A woman inside a perfect life that is actually a perfectly designed trap." }, { name: "Jack Angel", role: "The Perfect Husband", avatar: "😈", desc: "A man whose meticulous control is its own form of violence—and who has never made a mistake. Until now." }],
    },
  ],
  contemporary: [
    {
      id: "c1", title: "Normal People", author: "Sally Rooney", isbn: "9780571334650",
      rating: 4.3, reviews: 9200, tomato: 92, adapted: true, adaptations: ["Hulu/BBC Series (2020)"],
      tags: ["Class", "Relationships", "Irish Fiction"],
      buy: "https://www.amazon.com/dp/0571334650",
      pdf: "https://archive.org/search?query=normal+people+sally+rooney",
      goodreads: "https://www.goodreads.com/book/show/41057294-normal-people",
      plot: "Connell and Marianne grow up in the same small town in County Sligo, but inhabit entirely different social worlds—he is popular, she is the strange girl nobody likes. At home, his mother cleans her mother's house. What begins as a secret relationship in secondary school becomes something Rooney traces across years of university, separations, and other relationships. Rooney writes dialogue without speech marks and interiority with devastating precision. Normal People is a novel about power, class, communication, and two people who keep finding their way back to each other—but keep failing to say the one true thing.",
      characters: [{ name: "Connell Waldron", role: "Protagonist", avatar: "👨‍🦱", desc: "Popular, introspective, and better than he acts—a boy who keeps choosing the wrong kind of safety." }, { name: "Marianne Sheridan", role: "Protagonist", avatar: "👩", desc: "Brilliant and bruised, Marianne learns that being wanted and being loved are not the same thing." }],
    },
    {
      id: "c2", title: "A Little Life", author: "Hanya Yanagihara", isbn: "9780804172707",
      rating: 4.5, reviews: 12100, tomato: 96, adapted: false, adaptations: [],
      tags: ["Trauma", "Friendship", "Literary"],
      buy: "https://www.amazon.com/dp/0804172706",
      pdf: "https://openlibrary.org/works/OL17340313W",
      goodreads: "https://www.goodreads.com/book/show/22822858-a-little-life",
      plot: "Four college friends—Willem, JB, Malcolm, and the mysterious Jude St. Francis—navigate New York City as they try to make lives and careers for themselves. The novel slowly narrows its focus entirely to Jude: a man of rare beauty, brilliant legal mind, and devastating childhood secrets that are revealed gradually over decades. Yanagihara's novel is the most intense reading experience of the 21st century—a deliberate, unflinching examination of how trauma inhabits a body and shapes a self, and of whether love is enough to outweigh suffering. Not for everyone. Unforgettable for everyone.",
      characters: [{ name: "Jude St. Francis", role: "Heart of the Novel", avatar: "🧩", desc: "The most heartbreaking character in contemporary fiction—a man who cannot receive the love he is surrounded by." }, { name: "Willem Ragnarsson", role: "Actor/Friend", avatar: "🎭", desc: "Beautiful, kind, and loving Jude with a patience that the reader simultaneously admires and grieves." }],
    },
    {
      id: "c3", title: "The Kite Runner", author: "Khaled Hosseini", isbn: "9781594631931",
      rating: 4.5, reviews: 16700, tomato: 86, adapted: true, adaptations: ["Film (2007)"],
      tags: ["Afghanistan", "Redemption", "Friendship"],
      buy: "https://www.amazon.com/dp/159463193X",
      pdf: "https://archive.org/search?query=kite+runner+hosseini",
      goodreads: "https://www.goodreads.com/book/show/77203.The_Kite_Runner",
      plot: "Kabul, 1975. Amir is the son of a wealthy Pashtun merchant. Hassan is his Hazara servant's son and his best friend. On the day of the winter kite-fighting tournament, something happens in an alleyway that Amir witnesses and does not stop—a failure of courage that will define the rest of his life. When the Soviet invasion destroys his old world and he emigrates to America, the guilt follows him. Years later, a phone call from Pakistan offers a terrible opportunity: a way to be good again. Hosseini writes with a simplicity that hits like a hammer.",
      characters: [{ name: "Amir", role: "Protagonist/Narrator", avatar: "🪁", desc: "A man trying to outrun the single moment of cowardice that cost his best friend everything." }, { name: "Hassan", role: "The Friend", avatar: "👦", desc: "Loyal, kind, and betrayed—Hassan is the moral center of the novel and its most devastating ghost." }, { name: "Baba", role: "The Father", avatar: "👨‍🦳", desc: "Immense and complicated, carrying his own secret shame that mirrors and explains his son's." }],
    },
  ],
  dystopian: [
    {
      id: "d1", title: "The Handmaid's Tale", author: "Margaret Atwood", isbn: "9780385490818",
      rating: 4.7, reviews: 11000, tomato: 95, adapted: true,
      adaptations: ["Film (1990)", "Hulu Series (2017-2024)"],
      tags: ["Feminist", "Theocracy", "Political"],
      buy: "https://www.amazon.com/dp/038549081X",
      pdf: "https://archive.org/search?query=handmaids+tale+atwood",
      goodreads: "https://www.goodreads.com/book/show/38447.The_Handmaid_s_Tale",
      plot: "The Republic of Gilead rose from the wreckage of the United States after a fundamentalist theocratic coup. Offred is a Handmaid—one of the few fertile women in an age of declining birth rates, assigned to bear children for a Commander and his wife. Stripped of her name, her daughter, her husband, and her autonomy, Offred narrates her days from inside the machinery of her own oppression. Atwood draws on actual historical practices—noting in her acknowledgments that nothing in the book was invented. Published in 1985. Never more relevant.",
      characters: [{ name: "Offred / June", role: "Handmaid / Narrator", avatar: "🔴", desc: "A woman stripped of everything who keeps her inner voice—and therefore herself—alive in the only way she can." }, { name: "The Commander", role: "Power", avatar: "🎖️", desc: "A man who believes his benevolence licenses his control—one of literature's most chilling portraits of soft authoritarianism." }, { name: "Serena Joy", role: "Wife", avatar: "👩‍🦳", desc: "A woman who campaigned for women to stay home—and now must live in the world she helped create." }],
    },
    {
      id: "d2", title: "1984", author: "George Orwell", isbn: "9780451524935",
      rating: 4.7, reviews: 22000, tomato: 98, adapted: true, adaptations: ["Film (1956)", "Film (1984)", "BBC Adaptation"],
      tags: ["Totalitarianism", "Surveillance", "Classic"],
      buy: "https://www.amazon.com/dp/0451524934",
      pdf: "https://archive.org/details/nineteeneightyfour",
      goodreads: "https://www.goodreads.com/book/show/5470.1984",
      plot: "London, Airstrip One, in the superstate of Oceania. Winston Smith works for the Ministry of Truth, rewriting historical records to match the Party's current version of events. Big Brother watches everything. Thoughtcrime is the worst of crimes. Winston begins a dangerous diary—and then a more dangerous love affair with Julia. Together they seek contact with the Brotherhood, the mythical resistance. Orwell's dystopia is the most influential political novel of the 20th century: its vocabulary (doublethink, Newspeak, Room 101, unperson) has become our language for talking about power.",
      characters: [{ name: "Winston Smith", role: "Party Worker/Rebel", avatar: "📓", desc: "A man who remembers that two plus two equals four—and discovers that this is the most subversive thought possible." }, { name: "Julia", role: "The Rebel", avatar: "👩", desc: "Practical where Winston is ideological, Julia rebels through pleasure rather than principle—and is no less brave." }, { name: "O'Brien", role: "Inner Party Member", avatar: "👁️", desc: "The most devastating character in dystopian fiction: a torturer who genuinely, terrifyingly, believes." }],
    },
    {
      id: "d3", title: "Brave New World", author: "Aldous Huxley", isbn: "9780060850524",
      rating: 4.2, reviews: 14000, tomato: 92, adapted: true, adaptations: ["Peacock Series (2020)"],
      tags: ["Consumerism", "Happiness", "Control"],
      buy: "https://www.amazon.com/dp/0060850523",
      pdf: "https://archive.org/details/bravenewworld00aldohux",
      goodreads: "https://www.goodreads.com/book/show/5129.Brave_New_World",
      plot: "In the World State of 2540 AD, humans are grown in bottles, conditioned from birth for their social caste, and kept perpetually content with pleasure, consumption, and the drug Soma. There is no war, no poverty, no suffering—and no art, no science, no God, no freedom. Bernard Marx is a slightly different Alpha who brings home a Savage—a man born outside the system. John the Savage encounters a world where happiness is the only virtue, and discovers that he cannot live in it. Huxley's counter-novel to Orwell: what if the dystopia felt wonderful?",
      characters: [{ name: "John the Savage", role: "The Outsider", avatar: "📚", desc: "A man raised on Shakespeare in a reservation who comes to the World State seeking a humanity it has engineered out of existence." }, { name: "Bernard Marx", role: "The Misfit Alpha", avatar: "🧪", desc: "An Alpha who doesn't fit his conditioning—and who discovers that nonconformity is not the same as virtue." }, { name: "Mustapha Mond", role: "World Controller", avatar: "⚗️", desc: "A man who chose stability over truth, and who has no illusions about what he gave up." }],
    },
    {
      id: "d4", title: "The Hunger Games", author: "Suzanne Collins", isbn: "9780439023481",
      rating: 4.6, reviews: 28000, tomato: 84, adapted: true, adaptations: ["Film (2012)", "Film: Catching Fire (2013)", "Film: Mockingjay (2014-15)", "The Ballad of Songbirds & Snakes (2023)"],
      tags: ["YA", "Revolution", "Survival"],
      buy: "https://www.amazon.com/dp/0439023483",
      pdf: "https://archive.org/search?query=hunger+games+collins",
      goodreads: "https://www.goodreads.com/book/show/2767052-the-hunger-games",
      plot: "In the ruins of North America, the nation of Panem keeps its twelve districts in subjugation through the annual Hunger Games—a televised death match in which one boy and one girl from each district fight to the death for the Capitol's entertainment. When sixteen-year-old Katniss Everdeen volunteers in place of her little sister, she enters an arena designed to produce exactly one survivor. But Katniss refuses to play by the Capitol's rules—and her defiance sparks something the Capitol never anticipated: hope. Collins wrote a YA novel that is also a serious meditation on war, media, trauma, and what revolution actually costs its protagonists.",
      characters: [{ name: "Katniss Everdeen", role: "The Mockingjay", avatar: "🏹", desc: "A survivor before she was a symbol—a girl who never wanted to be a hero and paid the full price for becoming one." }, { name: "Peeta Mellark", role: "The Baker's Son", avatar: "🍞", desc: "Warm, strategic, and genuinely kind in an environment designed to destroy kindness." }, { name: "President Snow", role: "The Capitol", avatar: "🌹", desc: "A man who understands hope well enough to know exactly how much of it is tolerable—and how much is dangerous." }],
    },
  ],
  historical: [
    {
      id: "hi1", title: "All the Light We Cannot See", author: "Anthony Doerr", isbn: "9781476746586",
      rating: 4.6, reviews: 16800, tomato: 96, adapted: true, adaptations: ["Netflix Series (2023)"],
      tags: ["WWII", "France", "Pulitzer Prize"],
      buy: "https://www.amazon.com/dp/1476746583",
      pdf: "https://archive.org/search?query=all+the+light+we+cannot+see+doerr",
      goodreads: "https://www.goodreads.com/book/show/18143977-all-the-light-we-cannot-see",
      plot: "Two children, born on opposite sides of the war. Marie-Laure LeBlanc is a blind French girl whose father carries out of Paris a legendary diamond—the Sea of Flames—said to curse its keeper with immortality while bringing death to everyone around them. Werner Pfennig is an orphaned German boy with a gift for radio engineering who is conscripted into the Nazi war machine. Their paths converge in the bombed seaside city of Saint-Malo in 1944. Doerr's Pulitzer Prize winner is a novel about radio waves, invisible light, and the moral frequencies on which we tune into each other across impossible distances.",
      characters: [{ name: "Marie-Laure LeBlanc", role: "Blind Girl / Resistance", avatar: "📻", desc: "A girl who mapped Paris in her hands and learned to navigate a world of darkness she never asked for." }, { name: "Werner Pfennig", role: "German Soldier/Technician", avatar: "📡", desc: "A boy who loved radio and followed his gift into a machine he eventually could not stop—though he tried." }],
    },
    {
      id: "hi2", title: "The Pillars of the Earth", author: "Ken Follett", isbn: "9780451166890",
      rating: 4.7, reviews: 14200, tomato: 91, adapted: true, adaptations: ["TV Miniseries (2010)"],
      tags: ["Medieval", "Cathedral Building", "Epic"],
      buy: "https://www.amazon.com/dp/0451166892",
      pdf: "https://archive.org/search?query=pillars+of+the+earth+follett",
      goodreads: "https://www.goodreads.com/book/show/5043.The_Pillars_of_the_Earth",
      plot: "12th-century England. The anarchy of civil war between two claimants to the throne provides the backdrop for the building of a cathedral—the life's work of Prior Philip of Kingsbridge and master builder Tom Builder. Over decades, Follett weaves together stories of power, faith, desire, treachery, and architectural ambition. A thousand pages that read like five hundred. The cathedral at the center is both structure and metaphor: the aspiration to build something permanent and transcendent in a world that is brutal and transient. The finest historical fiction ever written about what it means to make something beautiful.",
      characters: [{ name: "Tom Builder", role: "Master Builder", avatar: "🏛️", desc: "A man who has spent his life dreaming of building a cathedral—and who sacrifices everything for the chance." }, { name: "Prior Philip", role: "Monk/Leader", avatar: "📖", desc: "A prior whose faith is practical and whose politics are ruthlessly idealistic." }, { name: "Ellen", role: "The Outcast", avatar: "🌲", desc: "Wild, wise, and living outside the church's authority—the most modern person in a medieval world." }],
    },
  ],
};

const GENRES = [
  { id: "horror", name: "Horror", emoji: "🕷️", color: "#cc2200", bg: "#0a0000", accent: "#ff2222", desc: "Face your darkest fears" },
  { id: "romance", name: "Romance", emoji: "🌹", color: "#ff6b9d", bg: "#1a0010", accent: "#ffb3d1", desc: "Stories of the heart" },
  { id: "fantasy", name: "Fantasy", emoji: "🧝", color: "#9b7dff", bg: "#0a0820", accent: "#c9a7e0", desc: "Magic beyond imagination" },
  { id: "scifi", name: "Sci-Fi", emoji: "🚀", color: "#00d4ff", bg: "#000a1a", accent: "#7df9ff", desc: "The future awaits" },
  { id: "mystery", name: "Mystery", emoji: "🔍", color: "#c5a028", bg: "#0a0800", accent: "#f0cc55", desc: "Unravel the secrets" },
  { id: "thriller", name: "Thriller", emoji: "⚡", color: "#ff6600", bg: "#0a0500", accent: "#ff9933", desc: "Heart-pounding suspense" },
  { id: "contemporary", name: "Contemporary", emoji: "☕", color: "#7dbe94", bg: "#081008", accent: "#a0d9b4", desc: "Life as it is" },
  { id: "dystopian", name: "Dystopian", emoji: "🌑", color: "#9999bb", bg: "#080808", accent: "#bbbbdd", desc: "Broken worlds, brave souls" },
  { id: "historical", name: "Historical", emoji: "📜", color: "#c8a06a", bg: "#100a00", accent: "#e8c87a", desc: "Echoes of the past" },
];

const GENRE_STYLES = {
  horror: {
    bg: "radial-gradient(ellipse at top,#1e0000,#0a0000 50%,#000 100%)",
    cardBg: "rgba(80,0,0,.28)", border: "rgba(200,0,0,.45)", accent: "#cc2200",
    titleFont: "Creepster,cursive", titleColor: "#ff3333",
    particleColors: ["#ff0000","#8b0000","#cc0000"],
    effects: "horror",
  },
  romance: {
    bg: "radial-gradient(ellipse at top,#2d0018,#1a000f 50%,#100008 100%)",
    cardBg: "rgba(180,30,80,.2)", border: "rgba(255,107,157,.38)", accent: "#ff6b9d",
    titleFont: "'Dancing Script',cursive", titleColor: "#ffb3d1",
    particleColors: ["#ff6b9d","#ffb3d1","#ff1493"],
    effects: "romance",
  },
  fantasy: {
    bg: "radial-gradient(ellipse at top,#12082e,#0a0820 50%,#06041a 100%)",
    cardBg: "rgba(60,30,120,.28)", border: "rgba(155,125,255,.38)", accent: "#9b7dff",
    titleFont: "'Cinzel Decorative',cursive", titleColor: "#c9a7e0",
    particleColors: ["#9b7dff","#c9a7e0","#7b4dff"],
    effects: "fantasy",
  },
  scifi: {
    bg: "radial-gradient(ellipse at top,#000d1a,#000a15 50%,#00060f 100%)",
    cardBg: "rgba(0,80,120,.22)", border: "rgba(0,212,255,.32)", accent: "#00d4ff",
    titleFont: "'Lato',sans-serif", titleColor: "#00d4ff",
    particleColors: ["#00d4ff","#7df9ff","#0088ff"],
    effects: "scifi",
  },
  mystery: {
    bg: "radial-gradient(ellipse at top,#1a1400,#0d0a00 50%,#080600 100%)",
    cardBg: "rgba(100,80,0,.25)", border: "rgba(197,160,40,.38)", accent: "#c5a028",
    titleFont: "'Special Elite',cursive", titleColor: "#e8c840",
    particleColors: ["#c5a028","#f0cc55","#a08020"],
    effects: "mystery",
  },
  thriller: {
    bg: "radial-gradient(ellipse at top,#1a0800,#0d0500 50%,#080300 100%)",
    cardBg: "rgba(120,50,0,.25)", border: "rgba(255,102,0,.38)", accent: "#ff6600",
    titleFont: "'Abril Fatface',cursive", titleColor: "#ff6600",
    particleColors: ["#ff6600","#ff9933","#cc4400"],
    effects: "thriller",
  },
  contemporary: {
    bg: "radial-gradient(ellipse at top,#041008,#020a04 50%,#010602 100%)",
    cardBg: "rgba(20,80,40,.25)", border: "rgba(125,190,148,.38)", accent: "#7dbe94",
    titleFont: "'Cormorant Garamond',serif", titleColor: "#a0d9b4",
    particleColors: ["#7dbe94","#a0d9b4","#4d9e64"],
    effects: "contemporary",
  },
  dystopian: {
    bg: "radial-gradient(ellipse at top,#080808,#050505 50%,#020202 100%)",
    cardBg: "rgba(40,40,60,.3)", border: "rgba(136,136,170,.38)", accent: "#9999bb",
    titleFont: "'Special Elite',cursive", titleColor: "#aaaacc",
    particleColors: ["#9999bb","#bbbbdd","#666688"],
    effects: "dystopian",
  },
  historical: {
    bg: "radial-gradient(ellipse at top,#1a1000,#0d0800 50%,#080500 100%)",
    cardBg: "rgba(100,70,20,.25)", border: "rgba(200,160,100,.38)", accent: "#c8a06a",
    titleFont: "'Playfair Display',serif", titleColor: "#e8c87a",
    particleColors: ["#c8a06a","#e8c87a","#a08040"],
    effects: "historical",
  },
};

/* ─── UTILS ─────────────────────────────────────────────────────────────── */
const Particles = ({ colors = ["#f2a7c3","#c9a7e0","#a7e0d0"], count = 22 }) => {
  const ps = Array.from({ length: count }, (_, i) => ({
    id: i, left: Math.random() * 100,
    size: Math.random() * 6 + 2,
    dur: Math.random() * 18 + 10,
    delay: Math.random() * 12,
    color: colors[i % colors.length],
  }));
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 1 }}>
      {ps.map(p => (
        <div key={p.id} className="particle" style={{
          left: `${p.left}%`, width: p.size, height: p.size,
          background: p.color, boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
          animationDuration: `${p.dur}s`, animationDelay: `${p.delay}s`,
        }} />
      ))}
    </div>
  );
};

const Stars = () => {
  const ss = Array.from({ length: 90 }, (_, i) => ({
    id: i, top: Math.random() * 100, left: Math.random() * 100,
    size: Math.random() * 2.5 + 0.5,
    delay: Math.random() * 5, dur: Math.random() * 3 + 2,
  }));
  return (
    <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
      {ss.map(s => (
        <div key={s.id} className="star" style={{
          top: `${s.top}%`, left: `${s.left}%`,
          width: s.size, height: s.size,
          background: "white", borderRadius: "50%",
          animationDuration: `${s.dur}s`, animationDelay: `${s.delay}s`,
        }} />
      ))}
    </div>
  );
};

const RippleBtn = ({ children, onClick, style, className = "" }) => {
  const [rips, setRips] = useState([]);
  const click = e => {
    const r = e.currentTarget.getBoundingClientRect();
    const id = Date.now();
    setRips(v => [...v, { id, x: e.clientX - r.left, y: e.clientY - r.top }]);
    setTimeout(() => setRips(v => v.filter(x => x.id !== id)), 700);
    onClick && onClick(e);
  };
  return (
    <button onClick={click} className={className} style={{ position: "relative", overflow: "hidden", ...style }}>
      {rips.map(r => (
        <span key={r.id} style={{
          position: "absolute", left: r.x, top: r.y,
          width: 16, height: 16, borderRadius: "50%",
          background: "rgba(255,255,255,.3)",
          transform: "translate(-50%,-50%)",
          animation: "ripple .7s ease-out forwards",
          pointerEvents: "none",
        }} />
      ))}
      {children}
    </button>
  );
};

/* ─── BOOK COVER COMPONENT ──────────────────────────────────────────────── */
const BookCover = ({ book, genreAccent, size = "normal" }) => {
  const [imgOk, setImgOk] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const w = size === "large" ? 140 : size === "hero" ? 180 : 88;
  const h = size === "large" ? 196 : size === "hero" ? 252 : 126;

  return (
    <div style={{
      width: w, height: h, borderRadius: size === "hero" ? 16 : 10, flexShrink: 0,
      position: "relative", overflow: "hidden",
      boxShadow: `0 ${size === "hero" ? 24 : 8}px ${size === "hero" ? 48 : 20}px rgba(0,0,0,.6), 4px 0 0 rgba(0,0,0,.4)`,
      border: `1px solid ${genreAccent}44`,
      background: `linear-gradient(135deg,${genreAccent}22,rgba(13,10,26,.8))`,
    }}>
      {imgOk ? (
        <img
          src={`https://covers.openlibrary.org/b/isbn/${book.isbn}-M.jpg`}
          alt={book.title}
          onLoad={() => setLoaded(true)}
          onError={() => setImgOk(false)}
          style={{
            width: "100%", height: "100%", objectFit: "cover",
            opacity: loaded ? 1 : 0, transition: "opacity .4s",
            display: "block",
          }}
        />
      ) : null}
      {(!imgOk || !loaded) && (
        <div style={{
          position: "absolute", inset: 0,
          display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          padding: 8, textAlign: "center",
          background: `linear-gradient(160deg,${genreAccent}44,rgba(13,10,26,.9))`,
        }}>
          <div style={{ fontSize: size === "hero" ? 40 : size === "large" ? 32 : 22, marginBottom: 4 }}>📖</div>
          <div style={{ color: "rgba(240,230,255,.9)", fontSize: size === "hero" ? "0.75rem" : "0.6rem", lineHeight: 1.3, fontFamily: "'Cormorant Garamond',serif", fontWeight: 600 }}>{book.title}</div>
        </div>
      )}
    </div>
  );
};

/* ─── NAVBAR ─────────────────────────────────────────────────────────────── */
const Navbar = ({ onNav, user, onLoginClick, onLogout, cur }) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 500,
      padding: scrolled ? "10px 32px" : "18px 32px",
      background: scrolled ? "rgba(13,10,26,.96)" : "transparent",
      backdropFilter: scrolled ? "blur(22px)" : "none",
      borderBottom: scrolled ? "1px solid rgba(201,167,224,.15)" : "none",
      transition: "all .4s",
      display: "flex", alignItems: "center", justifyContent: "space-between",
    }}>
      <div onClick={() => onNav("home")} style={{ cursor: "none", display: "flex", alignItems: "center", gap: 10 }}>
        <span style={{ fontSize: 26, animation: "float 3s ease-in-out infinite" }}>📖</span>
        <span style={{ fontFamily: "'Cinzel Decorative',cursive", color: "var(--fp)", fontSize: "1.15rem", animation: "textGlow 3s ease-in-out infinite" }}>Bookverse</span>
      </div>
      <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
        {[{ label: "Home", page: "home", icon: "🏠" }, { label: "Genres", page: "genres", icon: "📚" }, { label: "Forum", page: "forum", icon: "💬" }].map(item => (
          <RippleBtn key={item.page} onClick={() => onNav(item.page)} style={{
            padding: "8px 16px", borderRadius: 20,
            background: cur === item.page ? "rgba(242,167,195,.18)" : "transparent",
            border: cur === item.page ? "1px solid rgba(242,167,195,.5)" : "1px solid transparent",
            color: cur === item.page ? "var(--fp)" : "rgba(240,230,255,.7)",
            fontFamily: "Cormorant Garamond", fontSize: "0.95rem",
          }}>{item.icon} {item.label}</RippleBtn>
        ))}
        {user ? (
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 22 }}>{user.avatar}</span>
            <span style={{ color: "var(--fp)", fontFamily: "Cormorant Garamond", fontSize: ".9rem" }}>{user.username}</span>
            <RippleBtn onClick={onLogout} style={{ padding: "6px 14px", borderRadius: 16, border: "1px solid rgba(255,100,100,.4)", background: "transparent", color: "rgba(255,150,150,.8)", fontSize: ".85rem", fontFamily: "Cormorant Garamond" }}>Logout</RippleBtn>
          </div>
        ) : (
          <RippleBtn onClick={onLoginClick} style={{ padding: "8px 20px", borderRadius: 20, background: "linear-gradient(135deg,var(--fp),var(--fl))", border: "none", color: "white", fontFamily: "'Cinzel Decorative',cursive", fontSize: ".78rem", boxShadow: "0 4px 15px rgba(242,167,195,.35)" }}>Sign In ✨</RippleBtn>
        )}
      </div>
    </nav>
  );
};

/* ─── LOGIN ─────────────────────────────────────────────────────────────── */
const LoginModal = ({ onLogin, onClose }) => {
  const [mode, setMode] = useState("login");
  const [f, setF] = useState({ username: "", password: "" });
  const [loading, setLoading] = useState(false);
  const submit = () => {
    if (!f.username) return;
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin({ username: f.username, avatar: "🧚" }); }, 1400);
  };
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        background: "linear-gradient(135deg,rgba(42,26,62,.98),rgba(26,10,46,.98))",
        border: "1px solid rgba(201,167,224,.4)", borderRadius: 24, padding: "44px 38px",
        width: "min(400px,90vw)", boxShadow: "0 0 60px rgba(201,167,224,.25),0 30px 60px rgba(0,0,0,.5)",
        animation: "bounceIn .5s ease", position: "relative",
      }}>
        <div style={{ textAlign: "center", marginBottom: 6 }}>
          <div style={{ fontSize: 44, animation: "float 3s ease-in-out infinite" }}>🧚‍♀️</div>
          <h2 style={{ fontFamily: "'Cinzel Decorative',cursive", color: "var(--fp)", fontSize: "1.4rem", marginTop: 8 }}>{mode === "login" ? "Welcome Back" : "Join Bookverse"}</h2>
        </div>
        <div style={{ display: "flex", gap: 6, margin: "20px 0 18px", background: "rgba(255,255,255,.05)", borderRadius: 12, padding: 4 }}>
          {["login", "signup"].map(m => (
            <button key={m} onClick={() => setMode(m)} className={mode === m ? "tab-active" : ""} style={{ flex: 1, padding: "9px", borderRadius: 9, border: "none", color: mode === m ? "white" : "rgba(240,230,255,.5)", fontFamily: "Cormorant Garamond", fontSize: "1rem", fontWeight: 600, background: "transparent", cursor: "none", transition: "all .3s" }}>
              {m === "login" ? "Sign In" : "Sign Up"}
            </button>
          ))}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <input placeholder="Username" value={f.username} onChange={e => setF({ ...f, username: e.target.value })} />
          <input placeholder="Password" type="password" value={f.password} onChange={e => setF({ ...f, password: e.target.value })} />
        </div>
        <RippleBtn onClick={submit} style={{ width: "100%", marginTop: 18, padding: "14px", background: "linear-gradient(135deg,var(--fp),var(--fl))", border: "none", borderRadius: 13, color: "white", fontFamily: "'Cinzel Decorative',cursive", fontSize: ".9rem", boxShadow: "0 4px 20px rgba(242,167,195,.4)" }}>
          {loading ? "✨ Entering..." : mode === "login" ? "Enter the Library" : "Create Account"}
        </RippleBtn>
        <button onClick={onClose} style={{ position: "absolute", top: 14, right: 16, background: "none", border: "none", color: "rgba(240,230,255,.4)", fontSize: 18, cursor: "none" }}>✕</button>
      </div>
    </div>
  );
};

/* ─── HOME PAGE ─────────────────────────────────────────────────────────── */
const HomePage = ({ onNav }) => {
  const [ready, setReady] = useState(false);
  useEffect(() => { setTimeout(() => setReady(true), 80); }, []);
  return (
    <div>
      {/* Hero */}
      <section style={{
        minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
        background: "radial-gradient(ellipse at 30% 20%,rgba(90,58,126,.45) 0%,transparent 60%),radial-gradient(ellipse at 70% 80%,rgba(242,167,195,.18) 0%,transparent 50%),radial-gradient(ellipse at center,rgba(42,26,62,.8) 0%,#0d0a1a 100%)",
        padding: "120px 32px 80px", textAlign: "center", position: "relative", overflow: "hidden",
      }}>
        {/* Orbs */}
        {[{ t: "15%", l: "6%", s: 220, c: "rgba(201,167,224,.08)" }, { t: "60%", r: "4%", s: 300, c: "rgba(242,167,195,.06)" }, { b: "20%", l: "18%", s: 160, c: "rgba(167,224,208,.07)" }].map((o, i) => (
          <div key={i} style={{ position: "absolute", borderRadius: "50%", width: o.s, height: o.s, background: `radial-gradient(circle,${o.c} 0%,transparent 70%)`, top: o.t, left: o.l, right: o.r, bottom: o.b, animation: `float ${4 + i}s ease-in-out infinite`, animationDelay: `${i * .8}s` }} />
        ))}
        {/* Floating icons */}
        {["📖", "📚", "🔮", "✨", "🌙", "🦋", "🧚", "⭐"].map((ic, i) => (
          <div key={i} style={{ position: "absolute", top: `${12 + i * 10}%`, left: i % 2 === 0 ? `${4 + i * 2}%` : undefined, right: i % 2 !== 0 ? `${4 + i * 2}%` : undefined, fontSize: `${20 + i * 3}px`, opacity: .25 + i * .06, animation: `float ${5 + i * 1.3}s ease-in-out infinite`, animationDelay: `${i * .5}s` }}>{ic}</div>
        ))}
        <div style={{ opacity: ready ? 1 : 0, transform: ready ? "translateY(0)" : "translateY(40px)", transition: "all 1.1s cubic-bezier(.16,1,.3,1)", maxWidth: 820 }}>
          <div style={{ fontSize: ".9rem", letterSpacing: ".35em", color: "var(--fm)", textTransform: "uppercase", marginBottom: 14, fontFamily: "Lato" }}>✦ A Magical Reading Universe ✦</div>
          <h1 style={{ fontFamily: "'Cinzel Decorative',cursive", fontSize: "clamp(3rem,7vw,6rem)", background: "linear-gradient(135deg,#f2a7c3 0%,#c9a7e0 35%,#a7e0d0 70%,#e8c87a 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", lineHeight: 1.1, marginBottom: 22, backgroundSize: "300% 300%", animation: "gradShift 5s ease infinite" }}>Bookverse</h1>
          <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.35rem", fontStyle: "italic", color: "rgba(240,230,255,.8)", maxWidth: 580, margin: "0 auto 48px", lineHeight: 1.85 }}>Where every story is a portal to another world. Discover, discuss, and dream through the books that move your soul.</p>
          <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
            <RippleBtn onClick={() => onNav("genres")} style={{ padding: "16px 36px", borderRadius: 50, background: "linear-gradient(135deg,var(--fp),var(--fl))", border: "none", color: "white", fontFamily: "'Cinzel Decorative',cursive", fontSize: ".9rem", boxShadow: "0 0 30px rgba(242,167,195,.5),0 8px 20px rgba(0,0,0,.3)", animation: "glow 3s ease-in-out infinite" }}>📚 Explore Genres</RippleBtn>
            <RippleBtn onClick={() => onNav("forum")} style={{ padding: "16px 36px", borderRadius: 50, background: "transparent", border: "2px solid rgba(201,167,224,.5)", color: "var(--fl)", fontFamily: "'Cinzel Decorative',cursive", fontSize: ".9rem" }}>💬 Discussion Forum</RippleBtn>
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 36, left: "50%", transform: "translateX(-50%)", animation: "float2 2.2s ease-in-out infinite", opacity: .6, textAlign: "center" }}>
          <div style={{ color: "var(--fp)", fontSize: ".75rem", letterSpacing: ".2em", marginBottom: 6 }}>SCROLL</div>
          <div style={{ fontSize: 18 }}>↓</div>
        </div>
      </section>

      {/* Genre Showcase */}
      <section style={{ padding: "80px 32px", maxWidth: 1280, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "'Cinzel Decorative',cursive", color: "var(--fg)", fontSize: "2rem", textAlign: "center", marginBottom: 12, animation: "textGlow 4s ease-in-out infinite" }}>Worlds Await You ✨</h2>
        <p style={{ textAlign: "center", color: "rgba(240,230,255,.5)", fontStyle: "italic", marginBottom: 48 }}>Choose your universe and dive in</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 18 }}>
          {GENRES.map((g, i) => {
            const gs = GENRE_STYLES[g.id];
            const cnt = (BOOKS[g.id] || []).length;
            return (
              <div key={g.id} onClick={() => onNav("genre", g.id)} style={{
                background: `linear-gradient(135deg,${g.color}1a,rgba(13,10,26,.75))`,
                border: `1px solid ${g.color}44`,
                borderRadius: 20, padding: "28px 22px", textAlign: "center", cursor: "none",
                animation: `fadeUp .6s ease forwards`, animationDelay: `${i * .07}s`, opacity: 0,
                boxShadow: `0 4px 24px ${g.color}18`, transition: "all .4s",
                position: "relative", overflow: "hidden",
              }} className="book-card-3d">
                <div style={{ position: "absolute", bottom: -18, right: -18, fontSize: 90, opacity: .05, animation: "spinSlow 25s linear infinite" }}>{g.emoji}</div>
                <div style={{ fontSize: 40, marginBottom: 14, animation: "float 4s ease-in-out infinite", animationDelay: `${i * .3}s` }}>{g.emoji}</div>
                <h3 style={{ fontFamily: gs.titleFont, color: gs.titleColor, fontSize: "1.2rem", marginBottom: 6 }}>{g.name}</h3>
                <p style={{ color: `${g.color}99`, fontSize: ".82rem", fontStyle: "italic", marginBottom: 14 }}>{g.desc}</p>
                <span style={{ padding: "4px 12px", borderRadius: 10, background: `${g.color}18`, border: `1px solid ${g.color}33`, color: g.color, fontSize: ".78rem" }}>{cnt} books</span>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured book cards */}
      <section style={{ padding: "20px 32px 100px", maxWidth: 1280, margin: "0 auto" }}>
        <h2 style={{ fontFamily: "'Cinzel Decorative',cursive", color: "var(--fp)", fontSize: "1.9rem", textAlign: "center", marginBottom: 12 }}>Staff Picks 📖</h2>
        <p style={{ textAlign: "center", color: "rgba(240,230,255,.5)", fontStyle: "italic", marginBottom: 48 }}>Our favourite reads across every world</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 24 }}>
          {[BOOKS.horror[0], BOOKS.fantasy[0], BOOKS.romance[4], BOOKS.scifi[0], BOOKS.dystopian[0], BOOKS.mystery[0]].filter(Boolean).map((book, i) => {
            const gid = Object.keys(BOOKS).find(k => BOOKS[k].some(b => b.id === book.id));
            const gs = GENRE_STYLES[gid] || GENRE_STYLES.fantasy;
            return (
              <div key={book.id} className="book-card-3d" onClick={() => onNav("book", book.id, gid)}
                style={{
                  background: gs.cardBg, border: `1px solid ${gs.border}`, borderRadius: 20, padding: "22px", cursor: "none",
                  animation: `fadeUp .7s ease forwards`, animationDelay: `${i * .1}s`, opacity: 0,
                  boxShadow: "0 8px 32px rgba(0,0,0,.35)", position: "relative", overflow: "hidden",
                }}>
                <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${gs.accent},transparent)` }} />
                <div style={{ display: "flex", gap: 16, marginBottom: 14 }}>
                  <BookCover book={book} genreAccent={gs.accent} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <h3 style={{ fontFamily: "'Playfair Display',serif", color: "rgba(240,230,255,.95)", fontSize: "1rem", lineHeight: 1.35, marginBottom: 5 }}>{book.title}</h3>
                    <p style={{ color: `${gs.accent}cc`, fontSize: ".85rem", marginBottom: 8 }}>{book.author}</p>
                    <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 8 }}>
                      <span style={{ color: "#f0cc55", fontSize: ".9rem" }}>{"★".repeat(Math.round(book.rating))}</span>
                      <span style={{ color: "rgba(240,230,255,.45)", fontSize: ".78rem" }}>{book.rating}</span>
                    </div>
                    <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                      {book.tags.slice(0, 2).map(t => <span key={t} style={{ padding: "2px 8px", borderRadius: 6, background: `${gs.accent}18`, color: gs.accent, fontSize: ".7rem", border: `1px solid ${gs.accent}33` }}>{t}</span>)}
                    </div>
                  </div>
                </div>
                <p style={{ color: "rgba(240,230,255,.55)", fontSize: ".85rem", lineHeight: 1.6, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{book.plot}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* App CTA */}
      <section style={{ margin: "0 32px 100px", borderRadius: 28, background: "linear-gradient(135deg,rgba(90,58,126,.45),rgba(242,167,195,.18))", border: "1px solid rgba(201,167,224,.22)", padding: "60px 40px", textAlign: "center", maxWidth: 900, marginLeft: "auto", marginRight: "auto" }}>
        <div style={{ fontSize: 48, marginBottom: 14 }}>📱</div>
        <h2 style={{ fontFamily: "'Cinzel Decorative',cursive", color: "var(--fg)", fontSize: "1.7rem", marginBottom: 10 }}>Take Bookverse Everywhere</h2>
        <p style={{ color: "rgba(240,230,255,.65)", fontSize: "1.05rem", fontStyle: "italic", marginBottom: 30, maxWidth: 480, margin: "0 auto 30px" }}>Your magical reading companion, now as a mobile app. Read, review, and connect on the go.</p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", flexWrap: "wrap" }}>
          {["🍎 App Store", "🤖 Google Play"].map(b => (
            <RippleBtn key={b} onClick={() => {}} style={{ padding: "13px 26px", borderRadius: 13, background: "rgba(255,255,255,.09)", border: "1px solid rgba(255,255,255,.18)", color: "white", fontFamily: "Cormorant Garamond", fontSize: "1rem" }}>{b}</RippleBtn>
          ))}
        </div>
      </section>
    </div>
  );
};

/* ─── GENRES PAGE ────────────────────────────────────────────────────────── */
const GenresPage = ({ onNav }) => {
  const [search, setSearch] = useState("");
  const filtered = GENRES.filter(g => g.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div style={{ minHeight: "100vh", padding: "120px 32px 80px", maxWidth: 1280, margin: "0 auto" }} className="page-enter">
      <div style={{ textAlign: "center", marginBottom: 52 }}>
        <h1 style={{ fontFamily: "'Cinzel Decorative',cursive", fontSize: "clamp(2rem,5vw,3.5rem)", background: "linear-gradient(135deg,var(--fg),var(--fp))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: 10 }}>Choose Your World 📚</h1>
        <p style={{ color: "rgba(240,230,255,.55)", fontStyle: "italic", fontSize: "1.05rem" }}>Every genre is a different universe waiting for you</p>
        <div style={{ maxWidth: 380, margin: "26px auto 0" }}>
          <input placeholder="🔍  Search genres..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 22 }}>
        {filtered.map((g, i) => {
          const gs = GENRE_STYLES[g.id];
          const cnt = (BOOKS[g.id] || []).length;
          const sample = (BOOKS[g.id] || []).slice(0, 3);
          return (
            <div key={g.id} className="book-card-3d" onClick={() => onNav("genre", g.id)}
              style={{ background: `linear-gradient(145deg,${g.color}16,rgba(13,10,26,.8))`, border: `1px solid ${g.color}44`, borderRadius: 22, padding: "30px 26px", cursor: "none", animation: `fadeUp .6s ease forwards`, animationDelay: `${i * .07}s`, opacity: 0, boxShadow: `0 8px 32px ${g.color}14`, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg,${g.color},${g.color}44,transparent)` }} />
              <div style={{ position: "absolute", bottom: -22, right: -22, fontSize: 110, opacity: .04, animation: "spinSlow 28s linear infinite" }}>{g.emoji}</div>
              <div style={{ display: "flex", alignItems: "flex-start", gap: 16, marginBottom: 18 }}>
                <div style={{ fontSize: 44, animation: "float 4s ease-in-out infinite", animationDelay: `${i * .3}s`, flexShrink: 0 }}>{g.emoji}</div>
                <div>
                  <h3 style={{ fontFamily: gs.titleFont, color: gs.titleColor, fontSize: "1.5rem", marginBottom: 4 }}>{g.name}</h3>
                  <p style={{ color: `${g.color}88`, fontSize: ".85rem", fontStyle: "italic" }}>{g.desc}</p>
                </div>
              </div>
              {/* Mini book covers */}
              <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                {sample.map(bk => <BookCover key={bk.id} book={bk} genreAccent={gs.accent} size="small" />)}
              </div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ padding: "4px 12px", borderRadius: 10, background: `${g.color}18`, border: `1px solid ${g.color}33`, color: g.color, fontSize: ".8rem" }}>{cnt} books</span>
                <span style={{ color: g.color, fontSize: "1.3rem" }}>→</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/* ─── GENRE PAGE ─────────────────────────────────────────────────────────── */
const GenrePage = ({ genreId, onNav, user, onLoginRequired }) => {
  const genre = GENRES.find(g => g.id === genreId);
  const books = BOOKS[genreId] || [];
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("rating");
  const gs = GENRE_STYLES[genreId] || GENRE_STYLES.fantasy;
  if (!genre) return null;

  const filtered = books
    .filter(b => b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => sortBy === "rating" ? b.rating - a.rating : b.reviews - a.reviews);

  return (
    <div style={{ minHeight: "100vh", background: gs.bg, position: "relative", overflow: "hidden" }}>
      {/* Genre FX */}
      {genreId === "horror" && (
        <>
          <div style={{ position: "fixed", inset: 0, animation: "flicker 9s ease-in-out infinite", background: "rgba(100,0,0,.03)", pointerEvents: "none", zIndex: 2 }} />
          {[...Array(10)].map((_, i) => (
            <div key={i} style={{ position: "fixed", top: 0, left: `${8 + i * 9}%`, width: 2, zIndex: 3, pointerEvents: "none" }}>
              <div style={{ width: "100%", background: "linear-gradient(to bottom,#8b0000,transparent)", animation: `bloodDrip ${3 + i * .4}s ease-in ${i * .9}s infinite`, animationFillMode: "backwards" }} />
            </div>
          ))}
        </>
      )}
      {genreId === "scifi" && (
        <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 2, background: "repeating-linear-gradient(0deg,transparent,transparent 3px,rgba(0,212,255,.012) 3px,rgba(0,212,255,.012) 4px)" }}>
          <div style={{ position: "absolute", left: 0, right: 0, height: 2, background: "linear-gradient(90deg,transparent,rgba(0,212,255,.25),transparent)", animation: "scanline 7s linear infinite" }} />
        </div>
      )}
      {genreId === "romance" && (
        <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 2 }}>
          {[...Array(14)].map((_, i) => (
            <div key={i} style={{ position: "absolute", left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%`, fontSize: `${10 + i * 2}px`, opacity: .07, animation: `float ${4 + i}s ease-in-out infinite`, animationDelay: `${i * .4}s` }}>💗</div>
          ))}
        </div>
      )}

      <Particles colors={gs.particleColors} count={18} />

      <div style={{ padding: "120px 32px 80px", maxWidth: 1280, margin: "0 auto", position: "relative", zIndex: 4 }} className="page-enter">
        <button onClick={() => onNav("genres")} style={{ background: "none", border: `1px solid ${gs.accent}44`, borderRadius: 20, color: gs.accent, padding: "8px 20px", fontFamily: "Cormorant Garamond", marginBottom: 40, fontSize: "1rem" }}>← All Genres</button>

        <div style={{ textAlign: "center", marginBottom: 52 }}>
          <div style={{ fontSize: 64, animation: "float 3s ease-in-out infinite", marginBottom: 14 }}>{genre.emoji}</div>
          <h1 style={{ fontFamily: gs.titleFont, color: gs.titleColor, fontSize: "clamp(2.5rem,6vw,4rem)", marginBottom: 10, ...(genreId === "scifi" ? { letterSpacing: ".12em", textTransform: "uppercase" } : {}) }}>{genre.name}</h1>
          <p style={{ color: `${gs.accent}99`, fontStyle: "italic", fontSize: "1.1rem" }}>{genre.desc}</p>
        </div>

        {/* Search & Sort */}
        <div style={{ display: "flex", gap: 14, marginBottom: 40, flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <input placeholder={`🔍 Search ${genre.name} books...`} value={search} onChange={e => setSearch(e.target.value)} style={{ borderColor: `${gs.accent}44`, background: `${gs.accent}0d` }} />
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {["rating", "reviews"].map(s => (
              <RippleBtn key={s} onClick={() => setSortBy(s)} className={sortBy === s ? "tab-active" : ""} style={{ padding: "10px 18px", borderRadius: 12, border: `1px solid ${gs.accent}33`, background: "transparent", color: sortBy === s ? "white" : `${gs.accent}99`, fontFamily: "Cormorant Garamond", fontSize: ".95rem", cursor: "none" }}>
                {s === "rating" ? "⭐ Rating" : "💬 Popular"}
              </RippleBtn>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(340px,1fr))", gap: 24 }}>
          {filtered.map((book, i) => (
            <div key={book.id} className="book-card-3d" onClick={() => onNav("book", book.id, genreId)}
              style={{ background: gs.cardBg, border: `1px solid ${gs.border}`, borderRadius: 20, padding: "24px", cursor: "none", animation: `fadeUp .6s ease forwards`, animationDelay: `${i * .07}s`, opacity: 0, boxShadow: "0 8px 32px rgba(0,0,0,.4)", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: `linear-gradient(90deg,${gs.accent},${gs.accent}44,transparent)` }} />
              <div style={{ display: "flex", gap: 18, marginBottom: 16 }}>
                <BookCover book={book} genreAccent={gs.accent} size="large" />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <h3 style={{ fontFamily: "'Playfair Display',serif", color: "rgba(240,230,255,.97)", fontSize: "1.1rem", lineHeight: 1.3, marginBottom: 6 }}>{book.title}</h3>
                  <p style={{ color: `${gs.accent}cc`, fontSize: ".88rem", marginBottom: 10 }}>by {book.author}</p>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                    <span style={{ color: "#f0cc55" }}>{"★".repeat(Math.round(book.rating))}</span>
                    <span style={{ color: "rgba(240,230,255,.45)", fontSize: ".8rem" }}>{book.rating} ({book.reviews.toLocaleString()})</span>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                    {book.tags.map(t => <span key={t} style={{ padding: "2px 8px", borderRadius: 6, background: `${gs.accent}18`, color: gs.accent, fontSize: ".7rem", border: `1px solid ${gs.accent}28` }}>{t}</span>)}
                  </div>
                  <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                    {book.adapted && <span style={{ padding: "3px 9px", borderRadius: 8, background: "rgba(255,68,68,.15)", border: "1px solid rgba(255,68,68,.3)", color: "#ff6666", fontSize: ".72rem" }}>🎬 Adapted</span>}
                    <span style={{ padding: "3px 9px", borderRadius: 8, background: "rgba(255,68,68,.12)", border: "1px solid rgba(255,68,68,.25)", color: "#ff4444", fontSize: ".72rem" }}>🍅 {book.tomato}%</span>
                  </div>
                </div>
              </div>
              <p style={{ color: "rgba(240,230,255,.55)", fontSize: ".85rem", lineHeight: 1.65, display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{book.plot}</p>
              {/* Buy links mini */}
              <div style={{ display: "flex", gap: 8, marginTop: 14 }} onClick={e => e.stopPropagation()}>
                <a href={book.buy} target="_blank" rel="noreferrer" className="buy-btn" style={{ background: "#ff9900", color: "#000", flex: 1, justifyContent: "center", fontSize: ".78rem" }}>🛒 Buy</a>
                <a href={book.goodreads} target="_blank" rel="noreferrer" className="buy-btn" style={{ background: "#372213", color: "#e8c87a", border: "1px solid #e8c87a44", flex: 1, justifyContent: "center", fontSize: ".78rem" }}>📚 Goodreads</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* ─── BOOK PAGE ──────────────────────────────────────────────────────────── */
const BookPage = ({ bookId, genreId, onNav, user, onLoginRequired }) => {
  const genre = GENRES.find(g => g.id === genreId);
  const allBooks = Object.values(BOOKS).flat();
  const book = allBooks.find(b => b.id === bookId);
  const gs = GENRE_STYLES[genreId] || GENRE_STYLES.fantasy;

  const [tab, setTab] = useState("plot");
  const [myRating, setMyRating] = useState(0);
  const [myReview, setMyReview] = useState("");
  const [reviews, setReviews] = useState([
    { id: 1, user: "🌙 MoonReader", text: "An absolute masterpiece. The atmosphere is unmatched.", rating: 5, likes: 31, time: "2d ago" },
    { id: 2, user: "🦋 PageTurner", text: "Haunting in the best possible way. The characters felt so achingly real.", rating: 4, likes: 18, time: "5d ago" },
    { id: 3, user: "📖 LitLover", text: "I read this in one sitting. I regret nothing.", rating: 5, likes: 44, time: "1w ago" },
  ]);
  const [activeChar, setActiveChar] = useState(null);

  if (!book || !genre) return null;

  const submitReview = () => {
    if (!user) { onLoginRequired(); return; }
    if (!myReview.trim()) return;
    setReviews(r => [{ id: Date.now(), user: `${user.avatar} ${user.username}`, text: myReview, rating: myRating, likes: 0, time: "Just now" }, ...r]);
    setMyReview(""); setMyRating(0);
  };

  const tabs = [
    { id: "plot", label: "📜 Plot" },
    { id: "characters", label: "🎭 Characters" },
    { id: "adaptations", label: "🎬 Adaptations" },
    { id: "find", label: "🔗 Find & Buy" },
    { id: "reviews", label: "✍️ Reviews" },
  ];

  return (
    <div style={{ minHeight: "100vh", background: gs.bg, position: "relative" }} className="page-enter">
      {/* Hero Banner */}
      <div style={{ position: "relative", overflow: "hidden", borderBottom: `1px solid ${gs.border}` }}>
        <div style={{ height: 340, background: `linear-gradient(135deg,${genre.color}2a,${gs.bg})`, position: "relative" }}>
          <div style={{ position: "absolute", inset: 0, background: `radial-gradient(ellipse at 30% 60%,${genre.color}1e,transparent 65%)`, animation: "gradShift 8s ease infinite" }} />
          {/* Blurred bg cover art */}
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "40%", overflow: "hidden", opacity: .08 }}>
            <img src={`https://covers.openlibrary.org/b/isbn/${book.isbn}-L.jpg`} alt="" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "blur(20px) saturate(2)" }} />
          </div>
        </div>
        <div style={{ position: "absolute", inset: 0, maxWidth: 1100, margin: "0 auto", padding: "90px 36px 28px", display: "flex", alignItems: "flex-end", gap: 36 }}>
          <div style={{ animation: "bookTilt 6s ease-in-out infinite", flexShrink: 0 }}>
            <BookCover book={book} genreAccent={gs.accent} size="hero" />
          </div>
          <div style={{ flex: 1, paddingBottom: 16 }}>
            <button onClick={() => onNav("genre", genreId)} style={{ background: "none", border: `1px solid ${gs.accent}44`, borderRadius: 16, color: gs.accent, padding: "6px 16px", marginBottom: 14, fontSize: ".85rem", fontFamily: "Cormorant Garamond" }}>← {genre.name}</button>
            <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(1.8rem,4vw,3rem)", color: "rgba(240,230,255,.98)", lineHeight: 1.15, marginBottom: 8 }}>{book.title}</h1>
            <p style={{ color: gs.accent, fontSize: "1.1rem", marginBottom: 14, fontStyle: "italic" }}>by {book.author}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 14 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ color: "#f0cc55", fontSize: "1.15rem" }}>★ {book.rating}</span>
                <span style={{ color: "rgba(240,230,255,.45)", fontSize: ".85rem" }}>({book.reviews.toLocaleString()} reviews)</span>
              </span>
              <span style={{ padding: "4px 12px", borderRadius: 10, background: "rgba(224,51,0,.18)", border: "1px solid rgba(224,51,0,.4)", color: "#ff5555", fontSize: ".82rem" }}>🍅 {book.tomato}%</span>
              {book.adapted && <span style={{ padding: "4px 12px", borderRadius: 10, background: `${gs.accent}18`, border: `1px solid ${gs.accent}44`, color: gs.accent, fontSize: ".82rem" }}>🎬 Adapted</span>}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {book.tags.map(t => <span key={t} style={{ padding: "3px 10px", borderRadius: 8, background: `${gs.accent}18`, color: gs.accent, fontSize: ".75rem", border: `1px solid ${gs.accent}2a` }}>{t}</span>)}
            </div>
          </div>
        </div>
      </div>

      {/* Tabs + content */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "0 36px 90px" }}>
        <div style={{ display: "flex", gap: 4, padding: "20px 0", borderBottom: `1px solid ${gs.border}`, marginBottom: 30, flexWrap: "wrap" }}>
          {tabs.map(t => (
            <RippleBtn key={t.id} onClick={() => setTab(t.id)} className={tab === t.id ? "tab-active" : ""} style={{ padding: "10px 18px", borderRadius: 12, border: "none", background: "rgba(255,255,255,.05)", color: tab === t.id ? "white" : "rgba(240,230,255,.55)", fontFamily: "Cormorant Garamond", fontSize: ".98rem", cursor: "none", transition: "all .3s" }}>{t.label}</RippleBtn>
          ))}
        </div>

        {/* PLOT */}
        {tab === "plot" && (
          <div style={{ animation: "fadeUp .5s ease" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 32 }}>
              {[{ icon: "🍅", val: `${book.tomato}%`, label: "Rotten Tomatoes", c: "#ff5555" }, { icon: "⭐", val: `${book.rating}/5`, label: "Reader Rating", c: "#f0cc55" }, { icon: "💬", val: book.reviews.toLocaleString(), label: "Reviews", c: gs.accent }].map(s => (
                <div key={s.label} style={{ background: gs.cardBg, border: `1px solid ${gs.border}`, borderRadius: 16, padding: "20px", textAlign: "center" }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{s.icon}</div>
                  <div style={{ color: s.c, fontSize: "1.6rem", fontWeight: 700, marginBottom: 4 }}>{s.val}</div>
                  <div style={{ color: "rgba(240,230,255,.45)", fontSize: ".8rem" }}>{s.label}</div>
                </div>
              ))}
            </div>
            <div style={{ background: gs.cardBg, border: `1px solid ${gs.border}`, borderRadius: 20, padding: "36px 40px", position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 12, left: 16, fontSize: 70, opacity: .05, fontFamily: "Georgia" }}>❝</div>
              <div style={{ position: "absolute", bottom: 12, right: 16, fontSize: 70, opacity: .05, fontFamily: "Georgia" }}>❞</div>
              <h3 style={{ fontFamily: "'Cinzel Decorative',cursive", color: gs.accent, fontSize: "1.2rem", marginBottom: 20 }}>The Story</h3>
              <p style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: "1.18rem", lineHeight: 2, color: "rgba(240,230,255,.88)", fontStyle: "italic", position: "relative", zIndex: 1 }}>{book.plot}</p>
            </div>
          </div>
        )}

        {/* CHARACTERS */}
        {tab === "characters" && (
          <div style={{ animation: "fadeUp .5s ease" }}>
            <p style={{ color: "rgba(240,230,255,.45)", fontStyle: "italic", marginBottom: 28 }}>Click a character to reveal their full profile</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 20 }}>
              {book.characters.map((char, i) => (
                <div key={i} onClick={() => setActiveChar(activeChar === i ? null : i)}
                  style={{ background: gs.cardBg, border: `1px solid ${activeChar === i ? gs.accent : gs.border}`, borderRadius: 20, padding: "28px", cursor: "none", transition: "all .4s", boxShadow: activeChar === i ? `0 0 35px ${gs.accent}44` : "none", animation: `bounceIn .5s ease forwards`, animationDelay: `${i * .15}s`, opacity: 0 }}>
                  <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: activeChar === i ? 18 : 0 }}>
                    <div style={{ width: 72, height: 72, borderRadius: "50%", flexShrink: 0, background: `linear-gradient(135deg,${gs.accent}33,${gs.accent}11)`, border: `2px solid ${activeChar === i ? gs.accent : gs.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, transition: "all .4s", boxShadow: activeChar === i ? `0 0 22px ${gs.accent}55` : "none" }}>{char.avatar}</div>
                    <div>
                      <h3 style={{ fontFamily: "'Playfair Display',serif", color: "rgba(240,230,255,.95)", fontSize: "1.05rem", marginBottom: 4 }}>{char.name}</h3>
                      <span style={{ padding: "3px 10px", borderRadius: 8, background: `${gs.accent}22`, border: `1px solid ${gs.accent}44`, color: gs.accent, fontSize: ".75rem" }}>{char.role}</span>
                    </div>
                  </div>
                  {activeChar === i && <p style={{ color: "rgba(240,230,255,.72)", fontSize: ".95rem", lineHeight: 1.75, fontStyle: "italic", animation: "fadeIn .3s ease" }}>{char.desc}</p>}
                  {activeChar !== i && <p style={{ color: "rgba(240,230,255,.3)", fontSize: ".82rem", marginTop: 10 }}>Click to explore →</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ADAPTATIONS */}
        {tab === "adaptations" && (
          <div style={{ animation: "fadeUp .5s ease" }}>
            {book.adaptations.length === 0 ? (
              <div style={{ background: gs.cardBg, border: `1px solid ${gs.border}`, borderRadius: 20, padding: 56, textAlign: "center" }}>
                <div style={{ fontSize: 52, marginBottom: 16 }}>🎬</div>
                <p style={{ color: "rgba(240,230,255,.45)", fontStyle: "italic", fontSize: "1.1rem" }}>Not yet adapted — but Hollywood, take note!</p>
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {book.adaptations.map((a, i) => (
                  <div key={i} style={{ background: gs.cardBg, border: `1px solid ${gs.border}`, borderRadius: 16, padding: "22px 26px", display: "flex", alignItems: "center", gap: 18, animation: `slideLeft .5s ease forwards`, animationDelay: `${i * .1}s`, opacity: 0 }}>
                    <div style={{ fontSize: 38, flexShrink: 0 }}>🎬</div>
                    <div>
                      <div style={{ color: "rgba(240,230,255,.92)", fontSize: "1.05rem", fontFamily: "'Playfair Display',serif" }}>{a}</div>
                      <div style={{ color: gs.accent, fontSize: ".85rem", marginTop: 4 }}>Official Screen Adaptation</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* FIND & BUY */}
        {tab === "find" && (
          <div style={{ animation: "fadeUp .5s ease" }}>
            <p style={{ color: "rgba(240,230,255,.55)", fontStyle: "italic", marginBottom: 28 }}>Find this book online — buy, borrow, or read for free</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))", gap: 18 }}>
              {[
                { icon: "🛒", label: "Buy on Amazon", sub: "Paperback, Hardcover, Kindle", color: "#ff9900", textColor: "#000", href: book.buy },
                { icon: "📚", label: "View on Goodreads", sub: "Ratings, reviews & shelf tracking", color: "#372213", textColor: "#e8c87a", border: "#e8c87a44", href: book.goodreads },
                { icon: "🌍", label: "Open Library", sub: "Free borrow & read online", color: "#1e4d8c", textColor: "#7ab3ff", border: "#7ab3ff44", href: `https://openlibrary.org/search?q=${encodeURIComponent(book.title + " " + book.author)}` },
                { icon: "📄", label: "Archive.org PDFs", sub: "Free public domain & scanned copies", color: "#2a2a2a", textColor: "#aaffaa", border: "#aaffaa44", href: book.pdf },
                { icon: "🎧", label: "Libby (Library App)", sub: "Borrow audiobooks & ebooks free", color: "#00548f", textColor: "#80cfff", border: "#80cfff44", href: "https://libbyapp.com/" },
                { icon: "📖", label: "Google Books", sub: "Preview pages & find local libraries", color: "#1a73e8", textColor: "#90c8ff", border: "#90c8ff44", href: `https://books.google.com/books?q=${encodeURIComponent(book.title + " " + book.author)}` },
              ].map(link => (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer"
                  style={{ background: `${link.color}22`, border: `1px solid ${link.border || link.color + "55"}`, borderRadius: 18, padding: "24px 22px", textDecoration: "none", display: "flex", gap: 16, alignItems: "center", transition: "all .3s", animation: "scaleIn .5s ease forwards" }}
                  onMouseEnter={e => e.currentTarget.style.transform = "translateY(-4px)"}
                  onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
                  <div style={{ fontSize: 36, flexShrink: 0 }}>{link.icon}</div>
                  <div>
                    <div style={{ color: link.textColor, fontFamily: "'Playfair Display',serif", fontSize: "1rem", marginBottom: 4 }}>{link.label}</div>
                    <div style={{ color: "rgba(240,230,255,.5)", fontSize: ".8rem" }}>{link.sub}</div>
                  </div>
                </a>
              ))}
            </div>
            <div style={{ marginTop: 28, background: `${gs.accent}0d`, border: `1px solid ${gs.accent}28`, borderRadius: 14, padding: "16px 20px", display: "flex", gap: 12, alignItems: "flex-start" }}>
              <span style={{ fontSize: 22, flexShrink: 0 }}>ℹ️</span>
              <p style={{ color: "rgba(240,230,255,.55)", fontSize: ".85rem", lineHeight: 1.6 }}>
                Always support authors when possible! Archive.org links are for public domain or legally available works. Check your local library first — Libby and Hoopla offer free digital borrowing with a library card.
              </p>
            </div>
          </div>
        )}

        {/* REVIEWS */}
        {tab === "reviews" && (
          <div style={{ animation: "fadeUp .5s ease" }}>
            <div style={{ background: gs.cardBg, border: `1px solid ${gs.border}`, borderRadius: 20, padding: "28px", marginBottom: 28 }}>
              <h3 style={{ color: "rgba(240,230,255,.9)", fontFamily: "'Playfair Display',serif", fontSize: "1.2rem", marginBottom: 16 }}>
                {user ? "✍️ Share Your Thoughts" : "🔒 Sign in to write a review"}
              </h3>
              {user ? (
                <>
                  <div style={{ marginBottom: 14 }}>
                    <p style={{ color: "rgba(240,230,255,.55)", fontSize: ".88rem", marginBottom: 8 }}>Your Rating</p>
                    <div style={{ display: "flex", gap: 4 }}>
                      {[1, 2, 3, 4, 5].map(s => (
                        <button key={s} className="star-btn" onClick={() => setMyRating(s)} style={{ color: s <= myRating ? "#f0cc55" : "rgba(255,255,255,.2)" }}>★</button>
                      ))}
                    </div>
                  </div>
                  <textarea value={myReview} onChange={e => setMyReview(e.target.value)} placeholder="What did you think? Share your experience with this book..." rows={4} style={{ marginBottom: 14, resize: "vertical" }} />
                  <RippleBtn onClick={submitReview} style={{ padding: "12px 28px", borderRadius: 12, background: `linear-gradient(135deg,${gs.accent},${genre.color})`, border: "none", color: "white", fontFamily: "Cormorant Garamond", fontSize: "1.05rem" }}>Post Review ✨</RippleBtn>
                </>
              ) : (
                <RippleBtn onClick={onLoginRequired} style={{ padding: "12px 28px", borderRadius: 12, background: "rgba(255,255,255,.07)", border: "1px solid rgba(255,255,255,.15)", color: "rgba(240,230,255,.65)", fontFamily: "Cormorant Garamond", fontSize: "1rem" }}>Sign in to write a review →</RippleBtn>
              )}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {reviews.map((r, i) => (
                <div key={r.id} style={{ background: gs.cardBg, border: `1px solid ${gs.border}`, borderRadius: 16, padding: "20px 24px", animation: `fadeUp .5s ease forwards`, animationDelay: `${i * .08}s`, opacity: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, flexWrap: "wrap", gap: 8 }}>
                    <span style={{ fontFamily: "'Playfair Display',serif", color: gs.accent, fontSize: "1rem" }}>{r.user}</span>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ display: "flex", gap: 2 }}>{[1, 2, 3, 4, 5].map(s => <span key={s} style={{ color: s <= r.rating ? "#f0cc55" : "rgba(255,255,255,.15)", fontSize: ".9rem" }}>★</span>)}</div>
                      <span style={{ color: "rgba(240,230,255,.35)", fontSize: ".78rem" }}>{r.time}</span>
                    </div>
                  </div>
                  <p style={{ color: "rgba(240,230,255,.72)", fontSize: ".95rem", lineHeight: 1.72, fontStyle: "italic" }}>{r.text}</p>
                  <button onClick={() => {}} style={{ background: "none", border: "none", color: "rgba(240,230,255,.35)", fontSize: ".85rem", marginTop: 10 }}>♡ {r.likes}</button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

/* ─── FORUM PAGE ─────────────────────────────────────────────────────────── */
const ForumPage = ({ user, onLoginRequired }) => {
  const [posts, setPosts] = useState([
    { id: 1, user: "🌙 MoonlitReader", title: "ACOTAR vs Throne of Glass — which Maas series wins?", body: "I've been obsessed with Sarah J. Maas and I genuinely cannot decide. ACOTAR has Rhysand but TOG has Rowan. Please help.", likes: 54, comments: ["Love this debate! ACOTAR for me, the world-building is unreal.", "TOG. Celaena's arc is the best character growth in fantasy."], genre: "Fantasy", time: "2h ago" },
    { id: 2, user: "🦋 PageFlutterby", title: "Horror books that kept me up until 4am", body: "Just finished Mexican Gothic and literally could NOT sleep. The mushroom imagery haunts me. Send more recs that give this exact dread.", likes: 41, comments: ["Hill House! Jackson's prose is pure atmospheric horror.", "The Shining will ruin you in the best way."], genre: "Horror", time: "5h ago" },
    { id: 3, user: "☕ LiteraryLatte", title: "Normal People changed something in me", body: "I finished Normal People three weeks ago and think about it daily. Rooney's dialogue style should be studied.", likes: 68, comments: [], genre: "Contemporary", time: "1d ago" },
    { id: 4, user: "🔮 StarPages", title: "Dune: Do I need to read the sequels?", body: "I loved original Dune but heard the sequels get very strange. Worth continuing or stop at book one?", likes: 33, comments: ["Stop at book two — Messiah is perfect. Then it gets wild.", "Children of Dune is worth it. After that, your mileage varies."], genre: "Sci-Fi", time: "2d ago" },
    { id: 5, user: "📖 BookDragon", title: "The Hunger Games still holds up in 2025", body: "Re-read the trilogy and honestly it hits harder now than when I was a teenager. The media critique is scarily accurate.", likes: 89, comments: ["The way Collins wrote about trauma in Mockingjay was so ahead of its time."], genre: "Dystopian", time: "3d ago" },
  ]);
  const [newPost, setNewPost] = useState({ title: "", body: "" });
  const [showForm, setShowForm] = useState(false);
  const [openPost, setOpenPost] = useState(null);
  const [newComment, setNewComment] = useState({});

  const submit = () => {
    if (!user) { onLoginRequired(); return; }
    if (!newPost.title.trim()) return;
    setPosts(p => [{ id: Date.now(), user: `${user.avatar} ${user.username}`, title: newPost.title, body: newPost.body, likes: 0, comments: [], genre: "General", time: "Just now" }, ...p]);
    setNewPost({ title: "", body: "" }); setShowForm(false);
  };

  const addComment = (postId) => {
    if (!user) { onLoginRequired(); return; }
    if (!newComment[postId]?.trim()) return;
    setPosts(ps => ps.map(p => p.id === postId ? { ...p, comments: [...p.comments, newComment[postId]] } : p));
    setNewComment({ ...newComment, [postId]: "" });
  };

  const gc = { Fantasy: "#9b7dff", Horror: "#ff3333", Contemporary: "#7dbe94", "Sci-Fi": "#00d4ff", Dystopian: "#9999bb", General: "#e8c87a", Romance: "#ff6b9d" };

  return (
    <div style={{ minHeight: "100vh", padding: "120px 32px 80px", maxWidth: 900, margin: "0 auto" }} className="page-enter">
      <div style={{ textAlign: "center", marginBottom: 48 }}>
        <h1 style={{ fontFamily: "'Cinzel Decorative',cursive", fontSize: "clamp(2rem,5vw,3rem)", background: "linear-gradient(135deg,var(--fm),var(--fl))", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: 8 }}>The Reading Circle 💬</h1>
        <p style={{ color: "rgba(240,230,255,.55)", fontStyle: "italic" }}>Where readers come together to share their magic</p>
      </div>
      <RippleBtn onClick={() => { if (!user) { onLoginRequired(); return; } setShowForm(!showForm); }} style={{ width: "100%", padding: "15px", borderRadius: 16, marginBottom: 20, background: showForm ? "rgba(255,255,255,.04)" : "linear-gradient(135deg,rgba(90,58,126,.35),rgba(242,167,195,.18))", border: "1px solid rgba(201,167,224,.28)", color: "rgba(240,230,255,.75)", fontFamily: "Cormorant Garamond", fontSize: "1.1rem", textAlign: "left" }}>
        ✨ {showForm ? "Close form" : "Start a discussion..."}
      </RippleBtn>
      {showForm && (
        <div style={{ background: "rgba(42,26,62,.55)", border: "1px solid rgba(201,167,224,.28)", borderRadius: 20, padding: 26, marginBottom: 24, animation: "fadeUp .35s ease" }}>
          <input placeholder="Discussion title..." value={newPost.title} onChange={e => setNewPost({ ...newPost, title: e.target.value })} style={{ marginBottom: 12 }} />
          <textarea placeholder="Share your thoughts..." rows={4} value={newPost.body} onChange={e => setNewPost({ ...newPost, body: e.target.value })} style={{ marginBottom: 14, resize: "vertical" }} />
          <RippleBtn onClick={submit} style={{ padding: "12px 26px", borderRadius: 12, background: "linear-gradient(135deg,var(--fp),var(--fl))", border: "none", color: "white", fontFamily: "Cormorant Garamond", fontSize: "1rem" }}>Post ✨</RippleBtn>
        </div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {posts.map((post, i) => (
          <div key={post.id} style={{ background: "rgba(42,26,62,.45)", border: `1px solid ${openPost === post.id ? "rgba(201,167,224,.4)" : "rgba(201,167,224,.18)"}`, borderRadius: 20, padding: "22px 26px", animation: `fadeUp .6s ease forwards`, animationDelay: `${i * .07}s`, opacity: 0, boxShadow: openPost === post.id ? "0 0 28px rgba(201,167,224,.18)" : "none", transition: "all .35s" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, flexWrap: "wrap", gap: 6 }}>
              <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
                <span style={{ padding: "3px 10px", borderRadius: 8, background: `${gc[post.genre] || "#aaa"}1e`, border: `1px solid ${gc[post.genre] || "#aaa"}44`, color: gc[post.genre] || "#aaa", fontSize: ".72rem" }}>{post.genre}</span>
                <span style={{ color: "rgba(240,230,255,.35)", fontSize: ".78rem" }}>{post.time}</span>
              </div>
              <span style={{ color: "rgba(240,230,255,.45)", fontSize: ".85rem" }}>{post.user}</span>
            </div>
            <h3 onClick={() => setOpenPost(openPost === post.id ? null : post.id)} style={{ fontFamily: "'Playfair Display',serif", color: "rgba(240,230,255,.95)", fontSize: "1.1rem", marginBottom: 8, lineHeight: 1.4, cursor: "none" }}>{post.title}</h3>
            {openPost === post.id && (
              <div style={{ animation: "fadeIn .3s ease" }}>
                <p style={{ color: "rgba(240,230,255,.65)", fontSize: ".95rem", lineHeight: 1.75, marginBottom: 20 }}>{post.body}</p>
                {post.comments.map((c, ci) => (
                  <div key={ci} style={{ background: "rgba(255,255,255,.04)", borderRadius: 10, padding: "10px 14px", marginBottom: 8, color: "rgba(240,230,255,.65)", fontSize: ".88rem", fontStyle: "italic" }}>💬 {c}</div>
                ))}
                <div style={{ display: "flex", gap: 10, marginTop: 12 }}>
                  <input placeholder={user ? "Add a comment..." : "Sign in to comment..."} value={newComment[post.id] || ""} onChange={e => setNewComment({ ...newComment, [post.id]: e.target.value })} disabled={!user} style={{ flex: 1 }} />
                  <RippleBtn onClick={() => addComment(post.id)} style={{ padding: "11px 18px", borderRadius: 12, flexShrink: 0, background: "linear-gradient(135deg,var(--fp),var(--fl))", border: "none", color: "white", fontSize: ".9rem" }}>Send</RippleBtn>
                </div>
              </div>
            )}
            <div style={{ display: "flex", gap: 18, marginTop: 12 }}>
              <button onClick={() => setPosts(ps => ps.map(p => p.id === post.id ? { ...p, likes: p.likes + 1 } : p))} style={{ background: "none", border: "none", color: "rgba(240,230,255,.45)", fontSize: ".9rem" }}>♡ {post.likes}</button>
              <button onClick={() => setOpenPost(openPost === post.id ? null : post.id)} style={{ background: "none", border: "none", color: "rgba(240,230,255,.45)", fontSize: ".9rem" }}>💬 {post.comments.length}</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ─── APP ROOT ───────────────────────────────────────────────────────────── */
export default function App() {
  const [page, setPage] = useState({ name: "home", p1: null, p2: null });
  const [user, setUser] = useState(null);
  const [showLogin, setShowLogin] = useState(false);
  const [cursor, setCursor] = useState({ x: -100, y: -100 });
  const [dot, setDot] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const curRef = useRef({ x: -100, y: -100 });
  const rafRef = useRef(null);

  useEffect(() => {
    const move = e => {
      curRef.current = { x: e.clientX, y: e.clientY };
      setDot({ x: e.clientX, y: e.clientY });
    };
    const over = e => setHovering(e.target.tagName === "BUTTON" || e.target.tagName === "A" || e.target.closest("button") || e.target.closest("a"));
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    const animate = () => {
      setCursor(prev => ({ x: prev.x + (curRef.current.x - prev.x) * .14, y: prev.y + (curRef.current.y - prev.y) * .14 }));
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over); cancelAnimationFrame(rafRef.current); };
  }, []);

  const nav = useCallback((name, p1 = null, p2 = null) => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    setTimeout(() => setPage({ name, p1, p2 }), 80);
  }, []);

  return (
    <>
      <G />
      <div className={`cur${hovering ? " hov" : ""}`} style={{ left: cursor.x - 11, top: cursor.y - 11 }} />
      <div className="dot" style={{ left: dot.x - 3.5, top: dot.y - 3.5 }} />
      <div className="noise-overlay" />
      <Stars />
      <Particles />
      {showLogin && <LoginModal onLogin={u => { setUser(u); setShowLogin(false); }} onClose={() => setShowLogin(false)} />}
      <Navbar onNav={nav} user={user} onLoginClick={() => setShowLogin(true)} onLogout={() => setUser(null)} cur={page.name} />
      <div key={`${page.name}-${page.p1}`} style={{ position: "relative", zIndex: 10 }}>
        {page.name === "home" && <HomePage onNav={nav} />}
        {page.name === "genres" && <GenresPage onNav={nav} />}
        {page.name === "genre" && <GenrePage genreId={page.p1} onNav={nav} user={user} onLoginRequired={() => setShowLogin(true)} />}
        {page.name === "book" && <BookPage bookId={page.p1} genreId={page.p2} onNav={nav} user={user} onLoginRequired={() => setShowLogin(true)} />}
        {page.name === "forum" && <ForumPage user={user} onLoginRequired={() => setShowLogin(true)} />}
      </div>
      <footer style={{ textAlign: "center", padding: "36px 32px", borderTop: "1px solid rgba(201,167,224,.1)", color: "rgba(240,230,255,.28)", fontSize: ".82rem", fontFamily: "Cormorant Garamond", background: "rgba(13,10,26,.92)", position: "relative", zIndex: 10 }}>
        <div style={{ marginBottom: 10 }}>
          <span style={{ fontFamily: "'Cinzel Decorative',cursive", color: "var(--fp)", opacity: .45 }}>Bookverse</span> — A magical reading universe ✨
        </div>
        <div style={{ display: "flex", gap: 22, justifyContent: "center", flexWrap: "wrap" }}>
          {["📖 About", "💌 Contact", "📱 Get the App", "🔒 Privacy", "⚡ Terms"].map(item => (
            <span key={item} style={{ cursor: "none" }}>{item}</span>
          ))}
        </div>
      </footer>
    </>
  );
}
