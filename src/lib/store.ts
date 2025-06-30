import { configureStore } from '@reduxjs/toolkit';
import aiAssistantReducer from '@/features/aiAssistant/aiAssistantSlice';

export const store = configureStore({
  reducer: {
    aiAssistant: aiAssistantReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;