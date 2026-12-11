import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useRouterState } from "@tanstack/react-router";

const AssistantPanel = lazy(() => import("./AssistantPanel"));

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);
  const pathname = useRouterState({ select: st => st.location.pathname });
  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    const openFromPage = () => {
      setLoaded(true);
      setOpen(true);
    };
    window.addEventListener("nataa:open-assistant", openFromPage);
    return () => window.removeEventListener("nataa:open-assistant", openFromPage);
  }, []);

  const close = () => {
    setOpen(false);
    launcher.current?.focus();
  };
  return (
    <div className="nataa-assistant">
      {loaded && (
        <Suspense
          fallback={
            <div className="assistant-loading" role="status">
              Opening NaTAA…
            </div>
          }
        >
          <AssistantPanel open={open} onClose={close} />
        </Suspense>
      )}
      <Button
        ref={launcher}
        className="nataa-assistant-launcher"
        aria-label="Open NaTAA Virtual Assistant"
        aria-expanded={open}
        title="NaTAA Virtual Assistant"
        hidden={open}
        onClick={() => {
          setLoaded(true);
          setOpen(true);
        }}
      >
        <img src="/favicon.png" alt="" width={28} height={28} />
        <span>NaTAA Assistant</span>
      </Button>
    </div>
  );
}
