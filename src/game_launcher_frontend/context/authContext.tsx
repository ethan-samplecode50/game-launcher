import React from "react";
import { Identity } from "@dfinity/agent";
import { AuthClient } from "@dfinity/auth-client";
import { getAuthClient, nfidLogin, getNfid, nfidEmbedLogin } from "@/utils";
import { NFID } from "@nfid/embed";
// @ts-ignore 
import { IdentityKitProvider, useAuth, useIdentity, useAgent } from "@nfid/identitykit/react";

interface Session {
  identity: Identity | undefined;
  address: string | null;
}

interface AuthContext {
  isLoading: boolean;
  session: Session | null;
  logout: () => Promise<void>;
  login: () => Promise<void>;
}

export const AuthContext = React.createContext({} as AuthContext);

export const AuthContextProvider = ({ children }: React.PropsWithChildren) => {
  const [isLoading, setIsLoading] = React.useState(true);
  const [session, setSession] = React.useState<Session | null>(null);
  const { disconnect, isConnecting, user } = useAuth();
  const identity = useIdentity();


  // const assignSession = (nfid : NFID) => {
  //   const identity = nfid.getIdentity();
  //   const address = identity.getPrincipal().toString();

  //   setSession({
  //     identity, 
  //     address
  //   });
  // };

  const assignKitSession = () => {
    const address = (user?.principal).toString();
    setSession({
      identity,
      address
    });
  };

  // const checkAuth = async () => {
  //   try {
  //     const nfid = await getNfid();
  //     const isAuthenticated = nfid.isAuthenticated;
  //     if(!isAuthenticated) return;
  //     assignSession(nfid);
  //   } catch (error) {
  //     console.log("err while checking auth", error);
  //     setSession(null);
  //   } finally {
  //     setIsLoading(false);
  //   };
  // };

  const checkKitAuth = async () => {
    try {
      // const nfid = await getNfid();
      // const isAuthenticated = nfid.isAuthenticated;
      // if(!isAuthenticated) return;
      // assignSession(nfid);

      if (user && !isConnecting) {
        assignKitSession();
      } else return;
    } catch (error) {
      console.log("err while checking auth", error);
      setSession(null);
    } finally {
      setIsLoading(false);
    };
  };

  React.useEffect(() => {
    // checkAuth();
    checkKitAuth();
  }, [isConnecting]);

  const logout = async () => {
    // const nfid = await getNfid();
    // await nfid.logout();
    // setSession(null);

    await disconnect();
    setSession(null);
  };

  const login = async () => {
    // const nfid = await getNfid();
    // const isAuthenticated = nfid.isAuthenticated;
    // if(isAuthenticated) return assignSession(nfid);
    // await nfidEmbedLogin(nfid);
    // window.location.reload();
    // return checkAuth();

    // window.location.reload();
    return checkKitAuth();
  };

  const value = {
    isLoading,
    session,
    logout,
    login,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuthContext = () => React.useContext(AuthContext);
