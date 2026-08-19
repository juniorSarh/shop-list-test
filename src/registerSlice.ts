import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';


interface RegisterUserData {
    name: string;
    lastname: string;
    email: string;
    password: string;
  }
  
// Async thunk for posting registration data to JSON server
export const registerUser = createAsyncThunk<any, RegisterUserData>(
    'register/registerUser',
    async (userData, { rejectWithValue }) => {
      try {
        const response = await fetch('http://localhost:3000/users', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(userData), // TypeScript now knows userData is RegisterUserData
        });
  
        if (!response.ok) {
          throw new Error('Failed to register user');
        }
  
        const data = await response.json();
        return data;
      } catch (error: any) {
        return rejectWithValue(error.message);
      }
    }
  );

const registerSlice = createSlice({
  name: 'register',
  initialState: {
    user: null,
    loading: false,
    error: null,
    success: false,
  },
  reducers: {
    resetRegisterState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.user = action.payload;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetRegisterState } = registerSlice.actions;
export default registerSlice.reducer;
