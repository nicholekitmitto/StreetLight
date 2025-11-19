import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    CognitoUserPool,
    CognitoUser,
    AuthenticationDetails,
  } from "amazon-cognito-identity-js";
  
  const memoryStorage: Record<string, string> = {};
  const localStorageSync = {
    getItem: (key: string): string | null => {
      return memoryStorage[key] || null;
    },
    setItem: (key: string, value: string): void => {
      memoryStorage[key] = value;
      AsyncStorage.setItem(key, value); // store asynchronously for persistence
    },
    removeItem: (key: string): void => {
      delete memoryStorage[key];
      AsyncStorage.removeItem(key);
    },
  };

  AsyncStorage.getAllKeys().then(async (keys) => {
    const entries = await AsyncStorage.multiGet(keys);
    for (const [key, value] of entries) {
      if (key && value) memoryStorage[key] = value;
    }
  });

  const poolData = {
    UserPoolId: "us-west-2_tOIxGDJSN",
    ClientId: "6pjomk82cfn0d4l9nnoekqada2",
  };

  (global as any).localStorage = localStorageSync;

  let pendingUser: any = null;

  export const setPendingUser = (user: any) => {
    pendingUser = user;
  };

  export const getPendingUser = () => pendingUser;
  export const clearPendingUser = () => (pendingUser = null);
  
  export const userPool = new CognitoUserPool(poolData);
  
  export const signIn = (username: string, password: string) => {
    return new Promise((resolve, reject) => {
      const authDetails = new AuthenticationDetails({
        Username: username,
        Password: password,
      });
  
      const user = new CognitoUser({
        Username: username,
        Pool: userPool,
      });
  
      user.authenticateUser(authDetails, {
        onSuccess: (session) => resolve(session),
        onFailure: (err) => reject(err),
        newPasswordRequired: (userAttributes, requiredAttributes) => {
          console.log("⚠️ New password required for this user");
          // reject({
          //   code: "NEW_PASSWORD_REQUIRED",
          //   message: "User must set a new password.",
          //   user: user,
          //   userAttributes,
          //   requiredAttributes,
          // });
          resolve({
            status: "NEW_PASSWORD_REQUIRED",
            user,
            userAttributes,
            requiredAttributes,
          });
        },
      });
    });
  };
  