"use client"

import { useState, useEffect, JSX } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Trophy, DollarSign, Users, Copy, Gift, Star, TrendingUp, Award, Target, LogOut, Loader2, LucideIcon } from "lucide-react"
import Link from "next/link"

import type { UserData } from "@/app/api/user/route"
import type { Reward, IconName } from "@/app/api/rewards/route"

const iconMap: Record<IconName, LucideIcon> = {
  Users,
  Star,
  Trophy,
  Award,
  Target,
}

interface ApiError {
  error: string
}

export default function Dashboard(): JSX.Element {
  const [copied, setCopied] = useState<boolean>(false)
  const [userData, setUserData] = useState<UserData | null>(null)
  const [rewards, setRewards] = useState<Reward[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  // Fetch user data and rewards on component mount
  useEffect(() => {
    const fetchData = async (): Promise<void> => {
      try {
        setLoading(true)
        
        // Fetch user data and rewards in parallel
        const [userResponse, rewardsResponse] = await Promise.all([
          fetch('/api/user'),
          fetch('/api/rewards')
        ])

        if (!userResponse.ok || !rewardsResponse.ok) {
          throw new Error('Failed to fetch data')
        }

        const userData: UserData | ApiError = await userResponse.json()
        const rewardsData: Reward[] | ApiError = await rewardsResponse.json()

        // Type guards to check if responses contain errors
        if ('error' in userData) {
          throw new Error(userData.error)
        }
        
        if ('error' in rewardsData) {
          throw new Error(rewardsData.error)
        }

        setUserData(userData)
        setRewards(rewardsData)
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred'
        setError(errorMessage)
        console.error('Error fetching data:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  const copyReferralCode = (): void => {
    if (userData?.referralCode) {
      navigator.clipboard.writeText(userData.referralCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleRetry = (): void => {
    window.location.reload()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Loading dashboard...</span>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-red-600">Error</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">{error}</p>
            <Button onClick={handleRetry}>
              Try Again
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!userData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p>No user data available</p>
      </div>
    )
  }

  const progressToNext: number = (userData.totalDonations / 5000) * 100

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Trophy className="h-8 w-8 text-blue-600" />
              <h1 className="text-xl font-semibold text-gray-900">InternTracker</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/leaderboard">
                <Button variant="outline" size="sm">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  Leaderboard
                </Button>
              </Link>
              <Link href="/">
                <Button variant="ghost" size="sm">
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <div className="flex items-center space-x-4 mb-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={userData.avatar || "/placeholder.svg"} alt={userData.name} />
              <AvatarFallback>
                {userData.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Welcome back, {userData.name}!</h2>
              <p className="text-gray-600">{userData.email}</p>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Donations</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${userData.totalDonations.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+12% from last month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Referrals Made</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{userData.referralsCount}</div>
              <p className="text-xs text-muted-foreground">+3 this month</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Current Rank</CardTitle>
              <Trophy className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">#{userData.rank}</div>
              <p className="text-xs text-muted-foreground">Top 10% performer</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Referral Code Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Gift className="h-5 w-5" />
                Your Referral Code
              </CardTitle>
              <CardDescription>Share this code with others to track your referrals</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-2">
                <div className="flex-1 p-3 bg-gray-100 rounded-md font-mono text-lg">{userData.referralCode}</div>
                <Button onClick={copyReferralCode} variant="outline" size="icon">
                  <Copy className="h-4 w-4" />
                </Button>
              </div>
              {copied && <p className="text-sm text-green-600">Copied to clipboard!</p>}

              {/* Progress to next milestone */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Progress to Elite Fundraiser</span>
                  <span>${userData.totalDonations} / $5,000</span>
                </div>
                <Progress value={progressToNext} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  ${5000 - userData.totalDonations} more to unlock Elite Fundraiser reward
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Rewards Section */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Award className="h-5 w-5" />
                Rewards & Achievements
              </CardTitle>
              <CardDescription>Track your progress and unlock rewards</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {rewards.map((reward) => {
                  const IconComponent = iconMap[reward.icon] || Trophy
                  return (
                    <div
                      key={reward.id}
                      className={`flex items-center space-x-3 p-3 rounded-lg border ${
                        reward.unlocked ? "bg-green-50 border-green-200" : "bg-gray-50 border-gray-200"
                      }`}
                    >
                      <div
                        className={`p-2 rounded-full ${
                          reward.unlocked ? "bg-green-100 text-green-600" : "bg-gray-100 text-gray-400"
                        }`}
                      >
                        <IconComponent className="h-4 w-4" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h4 className="font-medium text-sm">{reward.title}</h4>
                          {reward.unlocked && (
                            <Badge variant="secondary" className="text-xs">
                              Unlocked
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{reward.description}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium">+{reward.points}</p>
                        <p className="text-xs text-muted-foreground">points</p>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}