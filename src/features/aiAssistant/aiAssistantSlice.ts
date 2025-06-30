import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AiAssistantState {
  userProfile: string;
  opportunityDetails: string;
  generatedResponse: string;
  isLoading: boolean;
  error: string | null;
}

const initialState: AiAssistantState = {
  userProfile: '',
  opportunityDetails: '',
  generatedResponse: '',
  isLoading: false,
  error: null,
};

const aiAssistantSlice = createSlice({
  name: 'aiAssistant',
  initialState,
  reducers: {
    setUserProfile(state, action: PayloadAction<string>) {
      state.userProfile = action.payload;
    },
    setOpportunityDetails(state, action: PayloadAction<string>) {
      state.opportunityDetails = action.payload;
    },
    generateStart(state) {
      state.isLoading = true;
      state.error = null;
      state.generatedResponse = '';
    },
    generateSuccess(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.generatedResponse = action.payload;
    },
    generateError(state, action: PayloadAction<string>) {
      state.isLoading = false;
      state.error = action.payload;
    },
    clearResponse(state) {
      state.generatedResponse = '';
      state.error = null;
    },
  },
});

export const {
  setUserProfile,
  setOpportunityDetails,
  generateStart,
  generateSuccess,
  generateError,
  clearResponse,
} = aiAssistantSlice.actions;

export default aiAssistantSlice.reducer;