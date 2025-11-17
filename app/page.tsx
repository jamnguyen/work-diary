'use client'

import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { startSession, endSession } from '@/store/sessionSlice'
import { YStack, XStack, Button, Card, H1, H3, Text, Separator, Avatar } from 'tamagui'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function Home() {
  const dispatch = useAppDispatch()
  const router = useRouter()
  const currentSession = useAppSelector((state) => state.sessions.currentSession)
  const name = useAppSelector((state) => state.settings.name)
  const avatar = useAppSelector((state) => state.settings.avatar)
  const [elapsedTime, setElapsedTime] = useState('')

  useEffect(() => {
    if (currentSession) {
      const interval = setInterval(() => {
        const elapsed = Date.now() - currentSession.startTime
        const hours = Math.floor(elapsed / 3600000)
        const minutes = Math.floor((elapsed % 3600000) / 60000)
        const seconds = Math.floor((elapsed % 60000) / 1000)
        setElapsedTime(
          `${hours.toString().padStart(2, '0')}:${minutes
            .toString()
            .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
        )
      }, 1000)
      return () => clearInterval(interval)
    }
  }, [currentSession])

  const handleStartSession = () => {
    dispatch(startSession())
  }

  const handleEndSession = () => {
    dispatch(endSession())
    setElapsedTime('')
  }

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })
  }

  return (
    <YStack
      flex={1}
      backgroundColor="$background"
      padding="$4"
      space="$4"
      alignItems="center"
      minHeight="100vh"
    >
      <YStack maxWidth={600} width="100%" space="$4" marginTop="$8">
        {/* Header with Avatar and Settings */}
        <XStack justifyContent="space-between" alignItems="center">
          <XStack space="$3" alignItems="center" flex={1}>
            <Avatar circular size="$5">
              {avatar ? (
                <Avatar.Image src={avatar} />
              ) : (
                <Avatar.Fallback backgroundColor="$blue5">
                  <Text fontSize="$5" color="$blue11">
                    {name ? name.charAt(0).toUpperCase() : '?'}
                  </Text>
                </Avatar.Fallback>
              )}
            </Avatar>
            <YStack>
              <H1 color="$color">Work Logger</H1>
              {name && (
                <Text fontSize="$3" color="$gray11">
                  {name}
                </Text>
              )}
            </YStack>
          </XStack>
          <Button
            size="$3"
            theme="gray"
            circular
            onPress={() => router.push('/settings')}
          >
            ⚙️
          </Button>
        </XStack>

        <Card
          elevate
          padding="$6"
          backgroundColor="$background"
          borderWidth={1}
          borderColor="$borderColor"
        >
          <YStack space="$4">
            <H3 textAlign="center">Session Tracker</H3>
            <Separator />

            {currentSession ? (
              <YStack space="$4" alignItems="center">
                <YStack space="$2" alignItems="center">
                  <Text fontSize="$3" color="$color">
                    Session Started
                  </Text>
                  <Text fontSize="$6" fontWeight="bold" color="$green10">
                    {formatTime(currentSession.startTime)}
                  </Text>
                </YStack>

                <YStack space="$2" alignItems="center">
                  <Text fontSize="$3" color="$color">
                    Elapsed Time
                  </Text>
                  <Text fontSize="$8" fontWeight="bold" color="$blue10">
                    {elapsedTime}
                  </Text>
                </YStack>

                <Button
                  size="$6"
                  theme="red"
                  onPress={handleEndSession}
                  width="100%"
                  marginTop="$4"
                >
                  End Session
                </Button>
              </YStack>
            ) : (
              <YStack space="$4" alignItems="center">
                <Text fontSize="$5" textAlign="center" color="$gray10">
                  No active session
                </Text>
                <Text fontSize="$3" textAlign="center" color="$gray9">
                  Start a new work session to begin tracking your time
                </Text>
                <Button
                  size="$6"
                  theme="green"
                  onPress={handleStartSession}
                  width="100%"
                  marginTop="$4"
                >
                  Start Session
                </Button>
              </YStack>
            )}
          </YStack>
        </Card>

        <XStack space="$3" justifyContent="center">
          <Button
            size="$4"
            theme="blue"
            onPress={() => router.push('/statistics')}
            flex={1}
          >
            📊 Statistics
          </Button>
          <Button
            size="$4"
            theme="gray"
            onPress={() => router.push('/settings')}
            flex={1}
          >
            ⚙️ Settings
          </Button>
        </XStack>
      </YStack>
    </YStack>
  )
}
