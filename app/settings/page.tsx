'use client'

import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { setName, setAvatar, clearSettings } from '@/store/settingsSlice'
import { setSessions } from '@/store/sessionSlice'
import { resizeImage, isValidImageUrl } from '@/utils/imageResize'
import {
  YStack,
  XStack,
  Button,
  Card,
  H1,
  H3,
  Text,
  Input,
  Avatar,
  Separator,
  ScrollView,
  Sheet,
} from 'tamagui'
import { useRouter } from 'next/navigation'
import { useState, useRef, useEffect } from 'react'

export default function SettingsPage() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const name = useAppSelector((state) => state.settings.name)
  const avatar = useAppSelector((state) => state.settings.avatar)

  const [localName, setLocalName] = useState(name)
  const [avatarUrl, setAvatarUrl] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  // Sync local name with redux state
  useEffect(() => {
    setLocalName(name)
  }, [name])

  const handleSaveName = () => {
    dispatch(setName(localName))
  }

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      if (typeof window !== 'undefined') {
        alert('Please select an image file')
      }
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      if (typeof window !== 'undefined') {
        alert('Image size should be less than 5MB')
      }
      return
    }

    setIsUploading(true)
    try {
      const resizedImage = await resizeImage(file, 200)
      dispatch(setAvatar(resizedImage))
    } catch (error) {
      console.error('Error processing image:', error)
      if (typeof window !== 'undefined') {
        alert('Failed to process image. Please try again.')
      }
    } finally {
      setIsUploading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleAvatarUrlSubmit = () => {
    if (!avatarUrl.trim()) {
      if (typeof window !== 'undefined') {
        alert('Please enter a valid URL')
      }
      return
    }

    if (!isValidImageUrl(avatarUrl)) {
      if (typeof window !== 'undefined') {
        alert('Please enter a valid image URL (jpg, png, gif, webp, svg)')
      }
      return
    }

    dispatch(setAvatar(avatarUrl))
    setAvatarUrl('')
  }

  const handleRemoveAvatar = () => {
    dispatch(setAvatar(null))
  }

  const handleDeleteAllData = () => {
    // Clear all data from Redux store
    dispatch(clearSettings())
    dispatch(setSessions([]))
    setShowDeleteConfirm(false)
    if (typeof window !== 'undefined') {
      alert('All data has been deleted successfully')
    }
    router.push('/')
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
        <YStack maxWidth={600} width="100%" space="$4" marginTop="$4">
          <XStack justifyContent="space-between" alignItems="center">
            <H1 color="$color">Settings</H1>
            <Button size="$3" onPress={() => router.push('/')}>
              Back to Home
            </Button>
          </XStack>

          {/* Profile Section */}
          <Card elevate padding="$4" backgroundColor="$background">
            <H3 marginBottom="$4">Profile</H3>

            {/* Avatar Display */}
            <YStack space="$3" alignItems="center" marginBottom="$4">
              <Avatar circular size="$10">
                {avatar ? (
                  <Avatar.Image src={avatar} />
                ) : (
                  <Avatar.Fallback backgroundColor="$blue5">
                    <Text fontSize="$8" color="$blue11">
                      {name ? name.charAt(0).toUpperCase() : '?'}
                    </Text>
                  </Avatar.Fallback>
                )}
              </Avatar>
              {avatar && (
                <Button size="$2" theme="red" onPress={handleRemoveAvatar}>
                  Remove Avatar
                </Button>
              )}
            </YStack>

            <Separator marginVertical="$3" />

            {/* Name Input */}
            <YStack space="$3" marginBottom="$4">
              <Text fontSize="$4" fontWeight="bold" color="$color">
                Name
              </Text>
              <Input
                size="$4"
                placeholder="Enter your name"
                value={localName}
                onChangeText={setLocalName}
              />
              <Button size="$3" theme="blue" onPress={handleSaveName}>
                Save Name
              </Button>
            </YStack>

            <Separator marginVertical="$3" />

            {/* Avatar Upload */}
            <YStack space="$3">
              <Text fontSize="$4" fontWeight="bold" color="$color">
                Avatar
              </Text>

              {/* Upload from file */}
              <YStack space="$2">
                <Text fontSize="$3" color="$gray11">
                  Upload from device
                </Text>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  style={{ display: 'none' }}
                />
                <Button
                  size="$3"
                  theme="green"
                  onPress={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                >
                  {isUploading ? 'Processing...' : 'Choose File'}
                </Button>
              </YStack>

              {/* URL Input */}
              <YStack space="$2">
                <Text fontSize="$3" color="$gray11">
                  Or enter image URL
                </Text>
                <XStack space="$2">
                  <Input
                    flex={1}
                    size="$3"
                    placeholder="https://example.com/image.jpg"
                    value={avatarUrl}
                    onChangeText={setAvatarUrl}
                  />
                  <Button size="$3" theme="blue" onPress={handleAvatarUrlSubmit}>
                    Set
                  </Button>
                </XStack>
              </YStack>
            </YStack>
          </Card>

          {/* Danger Zone */}
          <Card elevate padding="$4" backgroundColor="$red2" borderColor="$red7">
            <H3 color="$red11" marginBottom="$4">
              Danger Zone
            </H3>
            <Text fontSize="$3" color="$gray11" marginBottom="$3">
              Delete all your data including sessions, settings, and avatar. This
              action cannot be undone.
            </Text>
            <Button
              size="$4"
              theme="red"
              onPress={() => setShowDeleteConfirm(true)}
            >
              Delete All Data
            </Button>
          </Card>
        </YStack>
      </YStack>

      {/* Delete Confirmation Sheet */}
      <Sheet
        modal
        open={showDeleteConfirm}
        onOpenChange={setShowDeleteConfirm}
        snapPoints={[40]}
        dismissOnSnapToBottom
      >
        <Sheet.Overlay
          animation="lazy"
          enterStyle={{ opacity: 0 }}
          exitStyle={{ opacity: 0 }}
        />
        <Sheet.Frame padding="$4" space="$4" backgroundColor="$background">
          <Sheet.Handle />
          <H3 color="$red11">⚠️ Confirm Deletion</H3>
          <Text fontSize="$4" color="$color">
            Are you sure you want to delete all your data? This will remove:
          </Text>
          <YStack space="$2" paddingLeft="$4">
            <Text color="$gray11">• All work sessions</Text>
            <Text color="$gray11">• Your name and avatar</Text>
            <Text color="$gray11">• All settings</Text>
          </YStack>
          <Text fontSize="$3" fontWeight="bold" color="$red10">
            This action cannot be undone!
          </Text>
          <XStack space="$3" marginTop="$4">
            <Button
              flex={1}
              size="$4"
              theme="gray"
              onPress={() => setShowDeleteConfirm(false)}
            >
              Cancel
            </Button>
            <Button
              flex={1}
              size="$4"
              theme="red"
              onPress={handleDeleteAllData}
            >
              Delete Everything
            </Button>
          </XStack>
        </Sheet.Frame>
      </Sheet>
    </ScrollView>
  )
}

