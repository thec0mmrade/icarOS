import { memo, useCallback, useEffect, useRef, useState } from "react";
import StyledDialTheOldGods from "components/apps/DialTheOldGods/StyledDialTheOldGods";
import { type ComponentProcessProps } from "components/system/Apps/RenderComponent";
import StyledLoading from "components/system/Apps/StyledLoading";
import { useProcesses } from "contexts/process";
import { useSession } from "contexts/session";
import {
  IFRAME_CONFIG,
  ONE_TIME_PASSIVE_EVENT,
  PREVENT_SCROLL,
} from "utils/constants";

const DialTheOldGods: FC<ComponentProcessProps> = ({ id }) => {
  const {
    processes: {
      [id]: { componentWindow, libs: [gameSrc = ""] = [] } = {},
    } = {},
  } = useProcesses();
  const { foregroundId, setForegroundId } = useSession();
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [loaded, setLoaded] = useState(false);

  // The game is keyboard-only, so it should hold focus whenever its window is
  // in front rather than waiting for a click on the canvas. Deferred a frame so
  // it lands after the window manager has focused the window element itself.
  const focusGame = useCallback(
    () =>
      requestAnimationFrame(() => {
        const { contentWindow } = iframeRef.current || {};

        contentWindow?.focus();
        contentWindow?.document
          .querySelector<HTMLCanvasElement>("canvas")
          ?.focus(PREVENT_SCROLL);
      }),
    []
  );

  useEffect(() => {
    const { contentWindow } = iframeRef.current || {};

    if (!loaded || !contentWindow) return;

    if (foregroundId === id) focusGame();
    else {
      contentWindow.addEventListener(
        "pointerdown",
        () => setForegroundId(id),
        ONE_TIME_PASSIVE_EVENT
      );
    }
  }, [focusGame, foregroundId, id, loaded, setForegroundId]);

  useEffect(() => {
    // Clicking the title bar of an already-foreground window leaves focus on
    // the title bar, so pull it back into the game (but not for the
    // minimize/maximize/close controls).
    const onTitlebarClick = ({ target }: MouseEvent): void => {
      const element = target as HTMLElement;

      if (element.closest("header") && !element.closest("nav")) focusGame();
    };

    componentWindow?.addEventListener("click", onTitlebarClick);

    return () => componentWindow?.removeEventListener("click", onTitlebarClick);
  }, [componentWindow, focusGame]);

  return (
    <StyledDialTheOldGods $loaded={loaded}>
      {!loaded && <StyledLoading className="loading" />}
      <iframe
        ref={iframeRef}
        allow="autoplay; fullscreen"
        height="100%"
        id={`dialtheoldgods-${id}`}
        onLoad={() => setLoaded(true)}
        src={gameSrc}
        title="Dial the Old Gods"
        width="100%"
        {...IFRAME_CONFIG}
      />
    </StyledDialTheOldGods>
  );
};

export default memo(DialTheOldGods);
