import { useEffect, useRef } from "react";

/**
 * Modal accesible según WAI-ARIA
 *
 * - Focus inicial con retraso para garantizar montaje del DOM
 * - Focus trap (no puedes escapar del modal con TAB)
 * - Cerrar con Escape
 * - Retorno del foco al trigger button al cerrar
 * - Permite definir un ref de foco inicial
 */

export default function useAccessibleDialog(
  isOpen,
  onClose,
  initialFocusRef,
  triggerButtonRef
) {
  const dialogRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const dialog = dialogRef.current;
    if (!dialog) return;

    // Guardamos refs EN VARIABLES LOCALES para evitar el warning del cleanup
    const initialFocusEl = initialFocusRef?.current || null;
    const triggerButton = triggerButtonRef?.current || null;

    // Esperar un pequeño delay para garantizar que el input existe en el DOM
    const focusTimer = setTimeout(() => {
      if (initialFocusEl) {
        initialFocusEl.focus();
      } else {
        const firstFocusable = dialog.querySelector("[data-dialog-first-focus]");
        if (firstFocusable) firstFocusable.focus();
      }
    }, 10);

    // Selectores focusables
    const focusableSelectors =
      'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])';

    function trapFocus(e) {
      if (e.key !== "Tab") return;

      const focusables = Array.from(
        dialog.querySelectorAll(focusableSelectors)
      ).filter(
        (el) =>
          !el.hasAttribute("disabled") &&
          el.offsetParent !== null
      );

      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      // SHIFT + TAB (ir al último)
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
        return;
      }

      // TAB normal (ir al primero)
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    function handleEscape(e) {
      if (e.key === "Escape") {
        e.stopPropagation();
        e.preventDefault();
        onClose();
      }
    }

    dialog.addEventListener("keydown", trapFocus);
    dialog.addEventListener("keydown", handleEscape);

    return () => {
      clearTimeout(focusTimer);

      dialog.removeEventListener("keydown", trapFocus);
      dialog.removeEventListener("keydown", handleEscape);

      // Devolver foco al botón que abrió el modal
      if (triggerButton) {
        triggerButton.focus();
      }
    };
  }, [
    isOpen,
    onClose,
    initialFocusRef,
    triggerButtonRef,
  ]);

  return dialogRef;
}
