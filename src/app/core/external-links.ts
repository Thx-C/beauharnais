/** Platform URLs used by the "Liens" page cards. */
export const EXTERNAL_LINKS = {
  discord: 'https://discord.com/invite/fBgqEFQqp9',
  // TODO: set the official Roblox group URL.
  roblox: null as string | null,
};

export type ExternalLink = keyof typeof EXTERNAL_LINKS;
