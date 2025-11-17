'use client'

import { TamaguiProvider } from 'tamagui'
import { Provider } from 'react-redux'
import { PersistGate } from 'redux-persist/integration/react'
import { store, persistor } from '@/store/store'
import tamaguiConfig from '@/tamagui.config'

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <TamaguiProvider config={tamaguiConfig}>
          {children}
        </TamaguiProvider>
      </PersistGate>
    </Provider>
  )
}

