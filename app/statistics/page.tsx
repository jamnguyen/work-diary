'use client'

import { useAppSelector } from '@/store/hooks'
import {
  YStack,
  XStack,
  Button,
  Card,
  H1,
  H3,
  Text,
  ScrollView,
} from 'tamagui'
import { useRouter } from 'next/navigation'
import { useMemo } from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts'

export default function StatisticsPage() {
  const router = useRouter()
  const sessions = useAppSelector((state) => state.sessions.sessions)

  const statistics = useMemo(() => {
    const today = new Date().toISOString().split('T')[0]
    const todaySessions = sessions.filter((s) => s.date === today && s.endTime)

    // Calculate total time
    const totalTimeMs = todaySessions.reduce((acc, session) => {
      return acc + ((session.endTime || 0) - session.startTime)
    }, 0)

    const totalHours = totalTimeMs / 3600000
    const totalMinutes = (totalTimeMs % 3600000) / 60000

    // Calculate average session duration
    const avgSessionMs =
      todaySessions.length > 0 ? totalTimeMs / todaySessions.length : 0
    const avgMinutes = avgSessionMs / 60000

    // Get last 7 days data
    const last7Days = []
    for (let i = 6; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split('T')[0]
      const daySessions = sessions.filter((s) => s.date === dateStr && s.endTime)
      const dayTotalMs = daySessions.reduce(
        (acc, s) => acc + ((s.endTime || 0) - s.startTime),
        0
      )
      last7Days.push({
        date: dateStr,
        dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
        hours: dayTotalMs / 3600000,
        sessions: daySessions.length,
      })
    }

    // Distribution by hour
    const hourlyDistribution = new Array(24).fill(0).map((_, i) => ({
      hour: i,
      sessions: 0,
      minutes: 0,
    }))

    todaySessions.forEach((session) => {
      const startHour = new Date(session.startTime).getHours()
      const endHour = session.endTime ? new Date(session.endTime).getHours() : startHour
      const durationMinutes = ((session.endTime || 0) - session.startTime) / 60000

      // Distribute across hours
      if (startHour === endHour) {
        hourlyDistribution[startHour].sessions++
        hourlyDistribution[startHour].minutes += durationMinutes
      } else {
        // Session spans multiple hours - simplified distribution
        const startMinutes = 60 - new Date(session.startTime).getMinutes()
        hourlyDistribution[startHour].sessions++
        hourlyDistribution[startHour].minutes += startMinutes

        for (let h = startHour + 1; h < endHour; h++) {
          hourlyDistribution[h].minutes += 60
        }

        if (session.endTime) {
          const endMinutes = new Date(session.endTime).getMinutes()
          hourlyDistribution[endHour].minutes += endMinutes
        }
      }
    })

    // Filter to show only hours with activity (with padding)
    const activeHours = hourlyDistribution
      .map((h, i) => ({ ...h, hour: i }))
      .filter((h) => h.minutes > 0 || h.sessions > 0)

    const chartData =
      activeHours.length > 0
        ? activeHours.map((h) => ({
            hour: `${h.hour.toString().padStart(2, '0')}:00`,
            minutes: Math.round(h.minutes),
            sessions: h.sessions,
          }))
        : []

    return {
      totalHours: Math.floor(totalHours),
      totalMinutes: Math.round(totalMinutes),
      totalSessions: todaySessions.length,
      avgMinutes: Math.round(avgMinutes),
      last7Days,
      chartData,
      todaySessions,
    }
  }, [sessions])

  const formatDuration = (ms: number) => {
    const hours = Math.floor(ms / 3600000)
    const minutes = Math.floor((ms % 3600000) / 60000)
    const seconds = Math.floor((ms % 60000) / 1000)

    if (hours > 0) {
      return `${hours}h ${minutes}m ${seconds}s`
    } else if (minutes > 0) {
      return `${minutes}m ${seconds}s`
    }
    return `${seconds}s`
  }

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <ScrollView>
      <YStack
        backgroundColor="$background"
        padding="$4"
        space="$4"
        alignItems="center"
        minHeight="100vh"
      >
        <YStack maxWidth={1000} width="100%" space="$4" marginTop="$4">
          <XStack justifyContent="space-between" alignItems="center">
            <H1 color="$color">Statistics</H1>
            <XStack space="$2">
              <Button size="$3" onPress={() => router.push('/settings')}>
                ⚙️
              </Button>
              <Button size="$3" onPress={() => router.push('/')}>
                🏠 Home
              </Button>
            </XStack>
          </XStack>

          {/* Today&apos;s Summary */}
          <Card elevate padding="$4" backgroundColor="$background">
            <H3 marginBottom="$4">Today&apos;s Summary</H3>
            <XStack space="$4" flexWrap="wrap">
              <Card flex={1} minWidth={150} padding="$4" backgroundColor="$blue2">
                <Text fontSize="$2" color="$gray11">
                  Total Time
                </Text>
                <Text fontSize="$8" fontWeight="bold" color="$blue10">
                  {statistics.totalHours}h {statistics.totalMinutes}m
                </Text>
              </Card>

              <Card flex={1} minWidth={150} padding="$4" backgroundColor="$green2">
                <Text fontSize="$2" color="$gray11">
                  Sessions
                </Text>
                <Text fontSize="$8" fontWeight="bold" color="$green10">
                  {statistics.totalSessions}
                </Text>
              </Card>

              <Card flex={1} minWidth={150} padding="$4" backgroundColor="$purple2">
                <Text fontSize="$2" color="$gray11">
                  Avg Duration
                </Text>
                <Text fontSize="$8" fontWeight="bold" color="$purple10">
                  {statistics.avgMinutes}m
                </Text>
              </Card>
            </XStack>
          </Card>

          {/* Hourly Distribution Chart */}
          {statistics.chartData.length > 0 && (
            <Card elevate padding="$4" backgroundColor="$background">
              <H3 marginBottom="$4">Today&apos;s Session Distribution</H3>
              <YStack height={300}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={statistics.chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hour" />
                    <YAxis label={{ value: 'Minutes', angle: -90, position: 'insideLeft' }} />
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div
                              style={{
                                backgroundColor: 'white',
                                padding: '10px',
                                border: '1px solid #ccc',
                                borderRadius: '4px',
                              }}
                            >
                              <p style={{ margin: 0 }}>
                                <strong>{payload[0].payload.hour}</strong>
                              </p>
                              <p style={{ margin: 0, color: '#3b82f6' }}>
                                {payload[0].value} minutes
                              </p>
                              <p style={{ margin: 0, color: '#666' }}>
                                {payload[0].payload.sessions} session(s)
                              </p>
                            </div>
                          )
                        }
                        return null
                      }}
                    />
                    <Bar dataKey="minutes" radius={[8, 8, 0, 0]}>
                      {statistics.chartData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={`hsl(${200 + index * 10}, 70%, 50%)`}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </YStack>
            </Card>
          )}

          {/* Last 7 Days */}
          <Card elevate padding="$4" backgroundColor="$background">
            <H3 marginBottom="$4">Last 7 Days</H3>
            <YStack space="$2">
              {statistics.last7Days.map((day) => (
                <XStack
                  key={day.date}
                  justifyContent="space-between"
                  padding="$3"
                  backgroundColor="$gray2"
                  borderRadius="$4"
                >
                  <Text fontWeight="bold" color="$color">
                    {day.dayName} ({day.date.substring(5)})
                  </Text>
                  <XStack space="$4">
                    <Text color="$gray11">
                      {day.sessions} session{day.sessions !== 1 ? 's' : ''}
                    </Text>
                    <Text color="$blue10" fontWeight="bold">
                      {day.hours.toFixed(1)}h
                    </Text>
                  </XStack>
                </XStack>
              ))}
            </YStack>
          </Card>

          {/* Today&apos;s Sessions List */}
          {statistics.todaySessions.length > 0 && (
            <Card elevate padding="$4" backgroundColor="$background">
              <H3 marginBottom="$4">Today&apos;s Sessions</H3>
              <YStack space="$2">
                {statistics.todaySessions.map((session) => (
                  <Card
                    key={session.id}
                    padding="$3"
                    backgroundColor="$gray2"
                    borderRadius="$4"
                  >
                    <XStack justifyContent="space-between" alignItems="center">
                      <YStack flex={1}>
                        <Text fontSize="$3" color="$gray11">
                          {formatTime(session.startTime)} →{' '}
                          {session.endTime ? formatTime(session.endTime) : 'In Progress'}
                        </Text>
                        <Text fontSize="$5" fontWeight="bold" color="$blue10">
                          {session.endTime
                            ? formatDuration(session.endTime - session.startTime)
                            : 'Active'}
                        </Text>
                      </YStack>
                    </XStack>
                  </Card>
                ))}
              </YStack>
            </Card>
          )}
        </YStack>
      </YStack>
    </ScrollView>
  )
}

