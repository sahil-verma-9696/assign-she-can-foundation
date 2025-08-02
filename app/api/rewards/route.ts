import { NextResponse } from "next/server";

export type IconName = "Users" | "Star" | "Trophy" | "Award" | "Target";

export interface Reward {
  id: number;
  title: string;
  description: string;
  points: number;
  unlocked: boolean;
  icon: IconName;
}

export async function GET(): Promise<
  NextResponse<Reward[] | { error: string }>
> {
  try {
    const rewards: Reward[] = [
      {
        id: 1,
        title: "First Referral",
        description: "Make your first successful referral",
        points: 100,
        unlocked: true,
        icon: "Users",
      },
      {
        id: 2,
        title: "Rising Star",
        description: "Reach $1,000 in donations",
        points: 250,
        unlocked: true,
        icon: "Star",
      },
      {
        id: 3,
        title: "Top Performer",
        description: "Reach $2,000 in donations",
        points: 500,
        unlocked: true,
        icon: "Trophy",
      },
      {
        id: 4,
        title: "Elite Fundraiser",
        description: "Reach $5,000 in donations",
        points: 1000,
        unlocked: false,
        icon: "Award",
      },
      {
        id: 5,
        title: "Donation Master",
        description: "Reach $10,000 in donations",
        points: 2000,
        unlocked: false,
        icon: "Target",
      },
    ];

    return NextResponse.json(rewards);
  } catch (error) {
    console.error("Error fetching rewards data:", error);
    return NextResponse.json(
      { error: "Failed to fetch rewards data" },
      { status: 500 }
    );
  }
}
