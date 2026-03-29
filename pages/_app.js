// pages/_app.js
import '@/styles/bootstrap.min.css';
import "@/styles/globals.css";
import Layout from '@/components/Layout';
import RouteGuard from '@/components/RouteGuard';
import { SWRConfig } from 'swr';

// Global fetcher for SWR
const fetcher = async (...args) => {
  const res = await fetch(...args);
  if (!res.ok) throw new Error(`Request failed with status: ${res.status}`);
  return res.json();
};

export default function App({ Component, pageProps }) {
  return (
    <SWRConfig value={{ fetcher }}>
      <RouteGuard>
        <Layout>
          <Component {...pageProps} />
        </Layout>
      </RouteGuard>
    </SWRConfig>
  );
}