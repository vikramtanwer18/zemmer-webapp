/**
 * Approved customer quotes only (CLAUDE.md §4). Empty at launch: the proof section and
 * /customers stay hidden until a real quote has written approval.
 */
export interface ProofQuote {
  quote: string;
  name: string;
  role: string;
  gym: string;
  city: string;
}

export const proof: ProofQuote[] = [];
