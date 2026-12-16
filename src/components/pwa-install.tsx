import { useEffect, useState } from "react";
import { Download, Share, PlusSquare, X, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

type InstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
};

export function PwaInstall() {
  const [installEvent, setInstallEvent] = useState<InstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [ios, setIos] = useState(false);
  const [standalone, setStandalone] = useState(false);

  useEffect(() => {
    const isStandalone = window.matchMedia("(display-mode: standalone)").matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    const isIosDevice = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    setStandalone(isStandalone);
    setInstalled(isStandalone);
    setIos(isIosDevice);

    const onBeforeInstall = (event: Event) => {
      event.preventDefault();
      setInstallEvent(event as InstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setInstallEvent(null);
      setHelpOpen(false);
    };

    window.addEventListener("beforeinstallprompt", onBeforeInstall);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onBeforeInstall);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  const install = async () => {
    if (!installEvent) {
      setHelpOpen(true);
      return;
    }
    await installEvent.prompt();
    const choice = await installEvent.userChoice;
    if (choice.outcome === "accepted") setInstalled(true);
    setInstallEvent(null);
  };

  if (installed || standalone) {
    return <div className="pwa-installed" role="status"><Smartphone size={15} /> App installed</div>;
  }

  return (
    <>
      <Button
        variant="celestial"
        size="sm"
        className="pwa-install-button"
        onClick={install}
        aria-label="Install Navgrah Orbit app"
      >
        <Download size={16} /> Install App
      </Button>

      {helpOpen && (
        <div className="pwa-help-backdrop" role="presentation" onClick={() => setHelpOpen(false)}>
          <section
            className="pwa-help-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="pwa-help-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button className="pwa-help-close" onClick={() => setHelpOpen(false)} aria-label="Close install instructions">
              <X size={18} />
            </button>
            <span className="pwa-help-icon"><Smartphone size={24} /></span>
            <p className="eyebrow">YOUR APP, ONE TAP AWAY</p>
            <h2 id="pwa-help-title">Add Navgrah Orbit to your home screen</h2>
            {ios ? (
              <ol>
                <li>Open this website in <strong>Safari</strong>.</li>
                <li>Tap the <Share size={15} aria-label="Share" /> <strong>Share</strong> button.</li>
                <li>Choose <strong>Add to Home Screen</strong>.</li>
                <li>Tap <strong>Add</strong> to finish.</li>
              </ol>
            ) : (
              <ol>
                <li>Open the browser menu ( <strong>⋮</strong> ).</li>
                <li>Choose <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li>
                <li>Confirm the installation.</li>
              </ol>
            )}
            <p className="pwa-help-note">
              {ios
                ? "On iPhone and iPad, use Safari to add the app to your Home Screen."
                : "When your browser supports direct installation, the Install App button will open its native install prompt."}
            </p>
            <Button variant="gold" className="w-full" onClick={() => setHelpOpen(false)}>Got it</Button>
          </section>
        </div>
      )}
    </>
  );
}
