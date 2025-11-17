import { createSlice, PayloadAction } from '@reduxjs/toolkit'

interface SettingsState {
  name: string
  avatar: string | null // base64 data URL or external URL
}

const initialState: SettingsState = {
  name: '',
  avatar: null,
}

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setName: (state, action: PayloadAction<string>) => {
      state.name = action.payload
    },
    setAvatar: (state, action: PayloadAction<string | null>) => {
      state.avatar = action.payload
    },
    clearSettings: (state) => {
      state.name = ''
      state.avatar = null
    },
  },
})

export const { setName, setAvatar, clearSettings } = settingsSlice.actions
export default settingsSlice.reducer

