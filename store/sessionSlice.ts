import { createSlice, PayloadAction } from '@reduxjs/toolkit'

export interface WorkSession {
  id: string
  startTime: number
  endTime?: number
  date: string // YYYY-MM-DD format
}

interface SessionState {
  sessions: WorkSession[]
  currentSession: WorkSession | null
}

const initialState: SessionState = {
  sessions: [],
  currentSession: null,
}

const sessionSlice = createSlice({
  name: 'sessions',
  initialState,
  reducers: {
    startSession: (state) => {
      const now = Date.now()
      const date = new Date(now).toISOString().split('T')[0]
      const newSession: WorkSession = {
        id: `${now}`,
        startTime: now,
        date,
      }
      state.currentSession = newSession
    },
    endSession: (state) => {
      if (state.currentSession) {
        const completedSession = {
          ...state.currentSession,
          endTime: Date.now(),
        }
        state.sessions.push(completedSession)
        state.currentSession = null
      }
    },
    deleteSession: (state, action: PayloadAction<string>) => {
      state.sessions = state.sessions.filter(
        (session) => session.id !== action.payload
      )
    },
    // For future API integration
    setSessions: (state, action: PayloadAction<WorkSession[]>) => {
      state.sessions = action.payload
    },
  },
})

export const { startSession, endSession, deleteSession, setSessions } =
  sessionSlice.actions

export default sessionSlice.reducer

