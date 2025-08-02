import { NextResponse } from "next/server";

export type BadgeType = "Elite" | "Rising" | "Active";

export interface LeaderboardUser {
  rank: number;
  name: string;
  donations: number;
  referrals: number;
  avatar: string;
  badge: BadgeType;
  isCurrentUser?: boolean;
}

export interface LeaderboardStats {
  totalRaised: number;
  totalReferrals: number;
  activeInterns: number;
}

export interface LeaderboardResponse {
  users: LeaderboardUser[];
  stats: LeaderboardStats;
}

export async function GET(): Promise<
  NextResponse<LeaderboardResponse | { error: string }>
> {
  try {
    const leaderboardData: LeaderboardUser[] = [
      {
        rank: 1,
        name: "Sarah Chen",
        donations: 5420,
        referrals: 28,
        avatar: "/placeholder.svg?height=50&width=50",
        badge: "Elite",
      },
      {
        rank: 2,
        name: "Michael Rodriguez",
        donations: 4890,
        referrals: 24,
        avatar: "/placeholder.svg?height=50&width=50",
        badge: "Elite",
      },
      {
        rank: 3,
        name: "Alex Johnson", // Current user
        donations: 2450,
        referrals: 12,
        avatar: "/placeholder.svg?height=50&width=50",
        badge: "Rising",
        isCurrentUser: true,
      },
      {
        rank: 4,
        name: "Emily Davis",
        donations: 2180,
        referrals: 11,
        avatar: "/placeholder.svg?height=50&width=50",
        badge: "Rising",
      },
      {
        rank: 5,
        name: "David Kim",
        donations: 1950,
        referrals: 9,
        avatar: "/placeholder.svg?height=50&width=50",
        badge: "Rising",
      },
      {
        rank: 6,
        name: "Lisa Thompson",
        donations: 1720,
        referrals: 8,
        avatar: "/placeholder.svg?height=50&width=50",
        badge: "Active",
      },
      {
        rank: 7,
        name: "James Wilson",
        donations: 1580,
        referrals: 7,
        avatar: "/placeholder.svg?height=50&width=50",
        badge: "Active",
      },
      {
        rank: 8,
        name: "Anna Martinez",
        donations: 1340,
        referrals: 6,
        avatar: "/placeholder.svg?height=50&width=50",
        badge: "Active",
      },
    ];

    const stats: LeaderboardStats = {
      totalRaised: leaderboardData.reduce(
        (sum, user) => sum + user.donations,
        0
      ),
      totalReferrals: leaderboardData.reduce(
        (sum, user) => sum + user.referrals,
        0
      ),
      activeInterns: leaderboardData.length,
    };

    const response: LeaderboardResponse = {
      users: leaderboardData,
      stats,
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error("Error fetching leaderboard data:", error);
    return NextResponse.json(
      { error: "Failed to fetch leaderboard data" },
      { status: 500 }
    );
  }
}
