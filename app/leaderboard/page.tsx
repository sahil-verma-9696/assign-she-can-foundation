"use client"

import { useState, useEffect, JSX } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Trophy, Medal, Award, ArrowLeft, Crown, Star, Loader2 } from "lucide-react"
import Link from "next/link"

import type { LeaderboardUser, LeaderboardStats, LeaderboardResponse, BadgeType } from "@/app/api/leaderboard/route"

interface ApiError {
  error: string
}

const getRankIcon = (rank: number): JSX.Element => {
  switch (rank) {
    case 1:
      return <Crown className="h-5 w-5 text-yellow-500" />
    case 2:
      return <Medal className="h-5 w-5 text-gray-400" />
    case 3:
      return <Award className="h-5 w-5 text-amber-600" />
    default:
      return <span className="text-lg font-bold text-gray-600">#{rank}</span>
  }
}

const getBadgeVariant = (badge: BadgeType): "default" | "secondary" | "outline" => {
  switch (badge) {
    case "Elite":
      return "default"
    case "Rising":
      return "secondary"
    case "Active":
      return "outline"
    default:
      return "outline"
  }
}

export default function Leaderboard(): JSX.Element {
  const [leaderboardData, setLeaderboardData] = useState<LeaderboardUser[]>([])
  const [stats, setStats] = useState<LeaderboardStats | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchLeaderboardData = async (): Promise<void> => {
      try {
        setLoading(true)
        
        const response = await fetch('/api/leaderboard')
        
        if (!response.ok) {
          throw new Error('Failed to fetch leaderboard data')
        }

        const data: LeaderboardResponse | ApiError = await response.json()

        if ('error' in data) {
          throw new Error(data.error)
        }

        setLeaderboardData(data.users)
        setStats(data.stats)
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred'
        setError(errorMessage)
        console.error('Error fetching leaderboard data:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchLeaderboardData()
  }, [])

  const handleRetry = (): void => {
    window.location.reload()
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <Loader2 className="h-6 w-6 animate-spin" />
          <span>Loading leaderboard...</span>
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

  if (leaderboardData.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p>No leaderboard data available</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Link href="/dashboard">
                <Button variant="ghost" size="sm">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Dashboard
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <Trophy className="h-8 w-8 text-blue-600" />
                <h1 className="text-xl font-semibold text-gray-900">Leaderboard</h1>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Top 3 Podium */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-center mb-6">Top Performers</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {leaderboardData.slice(0, 3).map((user) => (
              <Card
                key={user.rank}
                className={`text-center ${
                  user.rank === 1
                    ? "ring-2 ring-yellow-400 bg-gradient-to-b from-yellow-50 to-white"
                    : user.rank === 2
                      ? "ring-2 ring-gray-300 bg-gradient-to-b from-gray-50 to-white"
                      : "ring-2 ring-amber-300 bg-gradient-to-b from-amber-50 to-white"
                } ${user.isCurrentUser ? "ring-blue-400 bg-gradient-to-b from-blue-50 to-white" : ""}`}
              >
                <CardHeader className="pb-4">
                  <div className="flex justify-center mb-2">{getRankIcon(user.rank)}</div>
                  <Avatar className="h-16 w-16 mx-auto mb-2">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                    <AvatarFallback>
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <CardTitle className="text-lg">{user.name}</CardTitle>
                  {user.isCurrentUser && (
                    <Badge variant="outline" className="mx-auto">
                      You
                    </Badge>
                  )}
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Donations:</span>
                      <span className="font-semibold">${user.donations.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Referrals:</span>
                      <span className="font-semibold">{user.referrals}</span>
                    </div>
                    <Badge variant={getBadgeVariant(user.badge)} className="w-full">
                      {user.badge}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Full Leaderboard */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="h-5 w-5" />
              Full Rankings
            </CardTitle>
            <CardDescription>Complete leaderboard showing all participants</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {leaderboardData.map((user) => (
                <div
                  key={user.rank}
                  className={`flex items-center space-x-4 p-4 rounded-lg border ${
                    user.isCurrentUser
                      ? "bg-blue-50 border-blue-200 ring-1 ring-blue-300"
                      : "bg-white border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center justify-center w-8">
                    {user.rank <= 3 ? (
                      getRankIcon(user.rank)
                    ) : (
                      <span className="text-lg font-bold text-gray-600">#{user.rank}</span>
                    )}
                  </div>

                  <Avatar className="h-10 w-10">
                    <AvatarImage src={user.avatar || "/placeholder.svg"} alt={user.name} />
                    <AvatarFallback>
                      {user.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{user.name}</h4>
                      {user.isCurrentUser && (
                        <Badge variant="outline" className="text-xs">
                          You
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground">{user.referrals} referrals made</p>
                  </div>

                  <div className="text-right">
                    <p className="font-semibold text-lg">${user.donations.toLocaleString()}</p>
                    <Badge variant={getBadgeVariant(user.badge)} className="text-xs">
                      {user.badge}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Stats Summary */}
        {stats && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-blue-600">
                  ${stats.totalRaised.toLocaleString()}
                </div>
                <p className="text-sm text-muted-foreground">Total Raised</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600">
                  {stats.totalReferrals}
                </div>
                <p className="text-sm text-muted-foreground">Total Referrals</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-purple-600">{stats.activeInterns}</div>
                <p className="text-sm text-muted-foreground">Active Interns</p>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}