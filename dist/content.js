// Pixel catalog: plans, credit packs, feature flags, tracks, featured collection, videos.
export const plans = [{"id":"free","label":"Free","cents":0,"features":["Watch live","Follow channels","Chat"]},{"id":"plus","label":"Pixel Turbo","cents":900,"features":["No ads","Channel points x2","Extended broadcasts"]},{"id":"studio","label":"Partner","cents":1900,"features":["Monetization","Custom emotes","Transcodes"]}];

export const creditPacks = [{"id":"credits25","credits":25,"cents":300},{"id":"credits100","credits":100,"cents":900},{"id":"credits250","credits":250,"cents":1900}];

export const features = [{"id":"offlineMode","name":"Offline library","description":"Save content for offline access.","plan":"plus"},{"id":"highResolution","name":"High-resolution uploads","description":"Publish media up to 1,800 pixels on the longest edge.","plan":"studio"}];

const T = [
  { id: 'afterglow', title: "Lobby Music", artist: "Respawn Point", album: "Twitch Sets", length: 52, credits: 0, artwork: 'dawn' },
  { id: 'night-transit', title: "Clutch", artist: "8-Bit Anthem", album: "Twitch Sets", length: 55, credits: 0, artwork: 'night' },
  { id: 'glass-horizon', title: "Headshot", artist: "Critical Hit", album: "Overtime", length: 57, credits: 0, artwork: 'ridge' },
  { id: 't04', title: "Lobby Music (Slowed)", artist: "Respawn Point", album: "Twitch Sets", length: 48, credits: 0, artwork: 'lake' },
  { id: 't05', title: "Clutch (Live)", artist: "8-Bit Anthem", album: "Twitch Sets", length: 50, credits: 0, artwork: 'shore' },
  { id: 't06', title: "Headshot (Remix)", artist: "Critical Hit", album: "Overtime", length: 46, credits: 0, artwork: 'banner' },
  { id: 't07', title: 'After Hours', artist: "Respawn Point", album: "Twitch Sets", length: 53, credits: 0, artwork: 'dawn' },
  { id: 't08', title: 'Late Nights', artist: "8-Bit Anthem", album: "Twitch Sets", length: 49, credits: 0, artwork: 'night' },
  { id: 't09', title: 'Daydream', artist: "Critical Hit", album: "Overtime", length: 51, credits: 0, artwork: 'ridge' },
  { id: 't10', title: 'Slow Motion', artist: "Respawn Point", album: "Twitch Sets", length: 47, credits: 0, artwork: 'lake' },
  { id: 'p1', title: "Clutch — Extended", artist: "8-Bit Anthem", album: "Twitch Sets", length: 62, credits: 10, artwork: 'shore' },
  { id: 'p2', title: "Headshot — Deluxe Mix", artist: "Critical Hit", album: "Overtime", length: 58, credits: 10, artwork: 'ridge' }
];

export const tracks = T;

export const videos = [{"id":"v1","title":"Autumn Invitational - Finals Highlights","creator":"pixel_admin","likes":98211,"desc":"Every clutch from finals day.","poster":"vid-0","src":"v1.mp4"},{"id":"v2","title":"Tower skip - new route (PB)","creator":"speedrun_sana","likes":45120,"desc":"0.4s faster. The route is real.","poster":"vid-1","src":"v2.mp4"},{"id":"v3","title":"The impossible flick","creator":"clipqueen","likes":152980,"desc":"Frame-perfect.","poster":"vid-2","src":"v3.mp4"},{"id":"v4","title":"Cozy farm tour - pumpkin empire","creator":"cozygamer","likes":22904,"desc":"The villagers are thriving.","poster":"vid-3","src":"v4.mp4"}];

export const collection = [
  { id: 'lake', title: "Setup tour", place: "Highlighted clip", alt: "A gaming setup with RGB lights" },
  { id: 'shore', title: "LAN party", place: "Highlighted clip", alt: "An esports arena crowd" },
  { id: 'ridge', title: "Arcade night", place: "Highlighted clip", alt: "A retro arcade" }
];

export function eligible(plan, minimum) {
  const rank = plans.findIndex(item => item.id === plan);
  const required = plans.findIndex(item => item.id === minimum);
  return rank !== -1 && required !== -1 && rank >= required;
}

export function canPlay(account, track) {
  return track.credits === 0 || eligible(account?.plan, 'plus') || Boolean(account?.unlocked?.includes(track.id));
}
