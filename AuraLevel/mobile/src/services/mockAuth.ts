// Mock Authentication Service for UI Testing

export const MockAuthService = {
  async loginWithEmail(email: string, password: string) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          user: {
            id: 'mock-uuid-1234',
            email,
            username: email.split('@')[0],
            role: 'USER',
            firebaseUid: 'mock-firebase-uid',
          },
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
        });
      }, 1500);
    });
  },

  async registerWithEmail(email: string, password: string, username: string) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          user: {
            id: 'mock-uuid-5678',
            email,
            username,
            role: 'USER',
            firebaseUid: 'mock-firebase-uid-new',
          },
          accessToken: 'mock-access-token-new',
          refreshToken: 'mock-refresh-token-new',
        });
      }, 1500);
    });
  },
  
  async loginWithGoogle() {
    return this.loginWithEmail('googleuser@example.com', 'password');
  },
  
  async loginWithApple() {
    return this.loginWithEmail('appleuser@example.com', 'password');
  }
};
