export interface Milestone {
  tier: string;
  target: number;
  label: string;
  status: 'In Progress' | 'Locked' | 'Completed';
}

export const STORE_MILESTONES: Milestone[] = [
  { tier: "Standard", target: 100, label: "100 Plays", status: "In Progress" },
  { tier: "Tier 2", target: 500, label: "500 Plays", status: "Locked" },
  { tier: "Tier 3", target: 1100, label: "1,100 Plays", status: "Locked" },
  { tier: "Tier 4", target: 5000, label: "5,000 Plays", status: "Locked" },
  { tier: "Tier 5", target: 10000, label: "10,000 Plays", status: "Locked" },
  { tier: "Tier 6", target: 25000, label: "25,000 Plays", status: "Locked" },
  { tier: "Platinum", target: 1000000, label: "1 Million Plays", status: "Locked" },
  { tier: "Diamond", target: 2000000, label: "2 Million Plays", status: "Locked" }
];
