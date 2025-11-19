let currentUser: any = null;
let currentSession: any = null;

export const setAuthData = (session: any) => {
//   currentUser = user;
    console.log('session data: ', session)
    currentSession = session;
};

export const getAuthData = () => ({
  user: currentUser,
  session: currentSession,
});

export const clearAuthData = () => {
  currentUser = null;
  currentSession = null;
};