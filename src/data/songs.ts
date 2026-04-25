export type Song = {
  id: number;
  title: string;
  genre: string;
  description: string;
  tool: 'Suno' | 'Udio';
  link: string;
};

export const songs: Song[] = [
  {
    id: 1,
    title: 'Coffee in Hand',
    genre: 'Hip Hop / Motivational / Trap',
    description: 'A motivational hip hop track about late night coding sessions, debugging with coffee in hand, and turning ideas into reality.',
    tool: 'Suno',
    link: 'https://suno.com/song/f4389315-5b8d-42b9-acee-6654de702c9e',
  },
  {
    id: 2,
    title: 'Dashboard Analytics',
    genre: 'Pop Rap / Upbeat / Energetic',
    description: 'An energetic track about the digital marketing hustle, SEO, content strategy, and converting followers into customers.',
    tool: 'Suno',
    link: 'https://suno.com/song/4a14eed7-4313-4314-9b89-73ac8a538136',
  },
  {
    id: 3,
    title: 'Dashboard Numbers',
    genre: 'Pop Rap / Catchy',
    description: 'A catchy anthem about watching the numbers climb on your marketing dashboard and making data driven decisions.',
    tool: 'Suno',
    link: 'https://suno.com/song/b435a972-0c34-42dd-856f-be981099091c',
  },
  {
    id: 4,
    title: 'Headshots Only',
    genre: 'Electronic / Gaming / Intense',
    description: 'An intense electronic gaming anthem inspired by CS2, grinding from Silver to Global.',
    tool: 'Suno',
    link: 'https://suno.com/song/f58865f6-7b30-4026-acd0-db467f5ea7a1',
  },
  {
    id: 5,
    title: 'Headshot Only',
    genre: 'Electronic / Bass Heavy',
    description: 'A bass heavy electronic banger about dominating in competitive gaming with clutch plays and precision aim.',
    tool: 'Suno',
    link: 'https://suno.com/song/63509ebb-f373-42e7-9b28-4e2d2c2cde10',
  },
  {
    id: 6,
    title: 'Step into the Light',
    genre: 'Hip Hop / Trap',
    description: 'A confident track about stepping out of your comfort zone and building a startup.',
    tool: 'Udio',
    link: 'https://www.udio.com/songs/cbmgRNYeakNqGZfxF9JxUJ',
  },
  {
    id: 7,
    title: 'Shouting from the Rooftops',
    genre: 'Hip Hop / Hardcore',
    description: 'A hard hitting anthem about making your voice heard in the tech space.',
    tool: 'Udio',
    link: 'https://www.udio.com/songs/hJaNfGaJmVnkcdzx6ZY4Mm',
  },
  {
    id: 8,
    title: 'Late Night Whispers',
    genre: 'Lo-fi / Mellow / Relaxed',
    description: 'A chill lo-fi beat for late night coding and studying.',
    tool: 'Udio',
    link: 'https://www.udio.com/songs/wKXBxwfjaEkfoM25rHPpoQ',
  },
  {
    id: 9,
    title: 'Coding, Coding, Coding',
    genre: 'Lo-fi / Mellow',
    description: 'A mellow lo-fi track about the grind of writing code and debugging at 2am.',
    tool: 'Udio',
    link: 'https://www.udio.com/songs/xp1qT4pgmETNeg2jvAt3GJ',
  },
  {
    id: 10,
    title: 'Together, Let This Moment Unfold',
    genre: 'Pop / Rock',
    description: 'An uplifting pop rock track about embracing new technology.',
    tool: 'Udio',
    link: 'https://www.udio.com/songs/bynnZTfgSAKXFMtpRx9PAo',
  },
];
