import type { Analytics } from './configuration/types/site';

export function Analytics({
  cloudflare,
  fathom,
  goatcounter,
  google,
  matomo,
  umami,
}: Analytics) {
  return (
    <>
      {cloudflare && (
        <script
          async
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon={`{"token": "${cloudflare}"}`}
        ></script>
      )}

      {fathom && (
        <script
          async
          defer
          src="https://cdn.usefathom.com/script.js"
          data-site={fathom}
        ></script>
      )}

      {goatcounter && (
        <script
          async
          defer
          src="https://gc.zgo.at/count.js"
          data-goatcounter={`https://${goatcounter}.goatcounter.com/count`}
        ></script>
      )}

      {google && (
        <>
          <script
            async
            defer
            src={`https://www.googletagmanager.com/gtag/js?id=${google}`}
          ></script>
          <script>
            {`
              document.addEventListener('DOMContentLoaded', () => {
                window.dataLayer = window.dataLayer || [];
                function gtag() {
                  dataLayer.push(arguments);
                }

                gtag('js', new Date());
                gtag('config', '${google}');
              });
          `}
          </script>
        </>
      )}

      {matomo && (
        <script>
          {`
            document.addEventListener('DOMContentLoaded', () => {
              var _paq = (window._paq = window._paq || []);
              _paq.push(['trackPageView']);
              _paq.push(['enableLinkTracking']);
              var u="//${matomo}/";
              _paq.push(['setTrackerUrl', u+'matomo.php']);
              _paq.push(['setSiteId', ${matomo}]);
              var d=document, g=d.createElement('script'), s=d.getElementsByTagName('script')[0];
              g.type='text/javascript'; g.async=true; g.src=u+'matomo.js'; s.parentNode.insertBefore(g,s);
            });
          </script>
            `}
        </script>
      )}

      {umami && (
        <script
          async
          defer
          src={`${umami}/script.js`}
          data-website-id={umami}
        ></script>
      )}
    </>
  );
}
