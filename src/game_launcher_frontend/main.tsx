import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import App from "./App";
import "./i18n";
import "./styles/index.css";
import { NFIDW } from "@nfid/identitykit"

import "@nfid/identitykit/react/styles.css"
// @ts-ignore 
import { ConnectWallet } from "@nfid/identitykit/react"
// @ts-ignore 
import { IdentityKitProvider } from "@nfid/identitykit/react"

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container!);
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnMount: false,
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

const IdentityKitAuthType = {
  DELEGATION: "DELEGATION",
  ACCOUNTS: "ACCOUNTS",
};

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <IdentityKitProvider
          authType={IdentityKitAuthType.DELEGATION}
          signers={[ NFIDW ]}
          signerClientOptions={{
            derivationOrigin: "https://7p3gx-jaaaa-aaaal-acbda-cai.ic0.app",
            keyType: 'Ed25519',
            idleOptions: { idleTimeout: 1000 * 60 * 60 * 24 },
          }}
          discoverExtensionSigners={false}
        >
          <App />
        </IdentityKitProvider>
      </QueryClientProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
