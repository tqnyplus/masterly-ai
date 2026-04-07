import { useEffect, useRef } from "react";
import { useAdSense, type AdSlot } from "../../lib/AdSenseContext";

interface AdBannerProps {
  slotId?: string;
  position?: AdSlot["position"];
  page?: string;
  className?: string;
}

export default function AdBanner({ slotId, position, page, className = "" }: AdBannerProps) {
  const { settings, getSlotsByPosition } = useAdSense();
  const adRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;

  // Find the slot to render
  let slot: AdSlot | undefined;
  if (slotId) {
    slot = settings.adSlots.find((s) => s.id === slotId);
  } else if (position) {
    const slots = getSlotsByPosition(position, page);
    slot = slots[0];
  }

  useEffect(() => {
    if (!slot || !slot.enabled || !settings.enabled) return;
    if (!slot.adCode || settings.testMode) return;

    // Inject the real ad code
    const container = adRef.current;
    if (!container) return;
    container.innerHTML = slot.adCode;

    // Execute any scripts in the ad code
    const scripts = container.querySelectorAll("script");
    scripts.forEach((oldScript) => {
      const newScript = document.createElement("script");
      if (oldScript.src) {
        newScript.src = oldScript.src;
        newScript.async = true;
      } else {
        newScript.textContent = oldScript.textContent;
      }
      oldScript.parentNode?.replaceChild(newScript, oldScript);
    });
  }, [slot, settings.enabled, settings.testMode]);

  if (!settings.enabled || !slot || !slot.enabled) return null;

  // Check device visibility
  if (slot.showOn === "mobile") {
    // Only show on mobile
    return (
      <div className={`block md:hidden ${className}`}>
        <AdContent slot={slot} testMode={settings.testMode} adRef={adRef} />
      </div>
    );
  }
  if (slot.showOn === "desktop") {
    return (
      <div className={`hidden md:block ${className}`}>
        <AdContent slot={slot} testMode={settings.testMode} adRef={adRef} />
      </div>
    );
  }

  return (
    <div className={className}>
      <AdContent slot={slot} testMode={settings.testMode} adRef={adRef} />
    </div>
  );
}

interface AdContentProps {
  slot: AdSlot;
  testMode: boolean;
  adRef: React.RefObject<HTMLDivElement>;
}

function AdContent({ slot, testMode, adRef }: AdContentProps) {
  const isResponsive = slot.format === "responsive" || slot.width === "auto";

  if (testMode || !slot.adCode) {
    // Test mode: show placeholder
    return (
      <div
        className={`relative overflow-hidden rounded-lg border-2 border-dashed transition-colors ${
          testMode ? "border-amber-400/50 bg-amber-50/30 dark:bg-amber-900/10" : "border-border bg-muted/30"
        }`}
        style={isResponsive ? { width: "100%", minHeight: "90px" } : { width: `${slot.width}px`, height: `${slot.height}px`, maxWidth: "100%" }}
      >
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-2">
          <span className="text-xs font-medium text-muted-foreground/70">{slot.name}</span>
          <span className="text-[10px] text-muted-foreground/50 mt-0.5">
            {testMode ? "وضع الاختبار" : "أضف شفرة الإعلان"}
          </span>
          <span className="text-[10px] text-muted-foreground/40 mt-0.5">
            {isResponsive ? "متجاوب" : `${slot.width}×${slot.height}`}
          </span>
        </div>
      </div>
    );
  }

  // Real ad code
  return (
    <div
      ref={adRef}
      className="ad-container flex items-center justify-center overflow-hidden"
      style={isResponsive ? { width: "100%" } : { width: `${slot.width}px`, height: `${slot.height}px`, maxWidth: "100%" }}
      data-ad-slot={slot.id}
    />
  );
}

// Sticky mobile ad at the bottom
export function StickyMobileAd() {
  const { settings } = useAdSense();

  if (!settings.enabled) return null;

  const mobileSlot = settings.adSlots.find((s) => s.id === "mobile-sticky" && s.enabled);
  if (!mobileSlot) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden bg-background/95 backdrop-blur border-t border-border p-1 flex justify-center">
      <AdBanner slotId="mobile-sticky" />
    </div>
  );
}
