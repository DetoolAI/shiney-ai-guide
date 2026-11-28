import { useEffect } from 'react';

const GOOGLE_ADS_ID = 'AW-17894527490';
const GTM_ID = 'GTM-5C5R5KWC';

const ThirdPartyScripts = () => {
  useEffect(() => {
    // Google Tag Manager initialization
    const initGTM = () => {
      if (typeof window !== 'undefined' && !(window as any).gtmLoaded) {
        (window as any).dataLayer = (window as any).dataLayer || [];
        (window as any).dataLayer.push({
          'gtm.start': new Date().getTime(),
          event: 'gtm.js'
        });
        
        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
        document.head.appendChild(script);
        (window as any).gtmLoaded = true;
      }
    };

    // Google Ads / gtag.js initialization
    const initGoogleAds = () => {
      if (typeof window !== 'undefined' && !(window as any).gtag) {
        // Load the gtag.js script
        const script = document.createElement('script');
        script.async = true;
        script.src = `https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ADS_ID}`;
        document.head.appendChild(script);

        // Initialize dataLayer and gtag function
        (window as any).dataLayer = (window as any).dataLayer || [];
        function gtag(...args: any[]) {
          (window as any).dataLayer.push(args);
        }
        (window as any).gtag = gtag;
        gtag('js', new Date());
        gtag('config', GOOGLE_ADS_ID);
      }
    };

    initGTM();
    initGoogleAds();
  }, []);

  // Noscript fallbacks for GTM and Meta Pixel
  return (
    <>
      {/* Google Tag Manager noscript fallback */}
      <noscript>
        <iframe 
          src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
          height="0" 
          width="0" 
          style={{ display: 'none', visibility: 'hidden' }}
          title="Google Tag Manager"
        />
      </noscript>
    </>
  );
};

export default ThirdPartyScripts;