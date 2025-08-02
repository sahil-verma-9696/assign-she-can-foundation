import { NextResponse } from 'next/server'

export interface UserData {
  name: string
  email: string
  referralCode: string
  totalDonations: number
  referralsCount: number
  rank: number
  avatar: string
}

export async function GET(): Promise<NextResponse<UserData | { error: string }>> {
  try {
    const userData: UserData = {
      name: "Alex Johnson",
      email: "alex.johnson@company.com",
      referralCode: "alexjohnson2025",
      totalDonations: 2450,
      referralsCount: 12,
      rank: 3,
      avatar: "/placeholder.svg?height=100&width=100",
    }

    return NextResponse.json(userData)
  } catch (error) {
    console.error('Error fetching user data:', error)
    return NextResponse.json(
      { error: 'Failed to fetch user data' },
      { status: 500 }
    )
  }
}