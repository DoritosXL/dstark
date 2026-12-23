import * as React from 'react';

export interface DialogProps
  extends Omit<React.DialogHTMLAttributes<HTMLDialogElement>, 'title' | 'open' | 'onClose'> {
  /** Shows the dialog on top of the page, which cannot be used until it closes. */
  open: boolean;
  /** Called when someone closes it, with the button or with Escape. */
  onClose: () => void;
  title: React.ReactNode;
  /** Name of the close button for screen readers. Default `'Close'`. */
  closeLabel?: string;
  /** Optional area below the body that stays in view, e.g. for action buttons. */
  footer?: React.ReactNode;
}

/**
 * Stark Dialog — a sheet of paper laid on top of the page. Built on the
 * native `<dialog>`, so focus stays inside, Escape closes it, and focus
 * returns to where it was. Long content scrolls between title and footer.
 *
 * ```tsx
 * <Dialog
 *   open={isOpen}
 *   onClose={() => setIsOpen(false)}
 *   title="Clean the board?"
 *   footer={<Button variant="danger" onClick={clean}>Clean it</Button>}
 * >
 *   Everything on it will be gone.
 * </Dialog>
 * ```
 */
export const Dialog = React.forwardRef<HTMLDialogElement, DialogProps>(function Dialog(
  { open, onClose, title, closeLabel = 'Close', footer, className, children, ...rest },
  ref,
) {
  const dialog = React.useRef<HTMLDialogElement>(null);
  const titleId = React.useId();
  React.useImperativeHandle(ref, () => dialog.current as HTMLDialogElement);

  React.useEffect(() => {
    if (open && !dialog.current?.open) dialog.current?.showModal();
    if (!open && dialog.current?.open) dialog.current.close();
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className={['stk-dialog', className].filter(Boolean).join(' ')}
      aria-labelledby={titleId}
      // Also fires after our own close() above, which nobody needs to hear about.
      onClose={(event) => event.target === event.currentTarget && open && onClose()}
      {...rest}
    >
      <div className="stk-dialog__sheet">
        <div className="stk-dialog__header">
          <h2 id={titleId} className="stk-dialog__title">
            {title}
          </h2>
          <button
            type="button"
            className="stk-btn stk-btn--ghost stk-btn--sm stk-btn--icon"
            aria-label={closeLabel}
            onClick={onClose}
          >
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        <div className="stk-dialog__body">{children}</div>
        {footer && <div className="stk-dialog__footer">{footer}</div>}
      </div>
    </dialog>
  );
});
