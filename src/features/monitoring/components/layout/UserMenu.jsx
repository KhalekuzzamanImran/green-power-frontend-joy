import { useEffect, useRef, useState } from "react";
import { ChevronDown, LogOut } from "lucide-react";

import { useAuth } from "../../../auth/context/AuthContext";
import { useLogoutMutation } from "../../../auth/hooks/useLogoutMutation";

function getInitials(user) {
  const source = user?.full_name || user?.email || "GP";
  return source
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || "")
    .join("");
}

export function UserMenu() {
  const { user } = useAuth();
  const logoutMutation = useLogoutMutation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    function onDoc(event) {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    }
    function onKey(event) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDoc);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div className="topnav-user relative shrink-0" ref={ref}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label={user?.full_name ? `Account menu for ${user.full_name}` : "Account menu"}
        className="flex h-12 items-center gap-2 rounded-[10px] bg-transparent px-2 transition hover:bg-white/5"
      >
        <span
          className="grid h-8 w-8 place-items-center rounded-full text-[11px] font-extrabold text-white"
          style={{ backgroundImage: "linear-gradient(135deg, #2b7fff 0%, #155dfc 100%)" }}
        >
          {getInitials(user)}
        </span>
        <ChevronDown className="h-4 w-4 text-white/70" aria-hidden />
      </button>

      {open ? (
        <div
          role="menu"
          className="absolute right-0 top-[calc(100%+6px)] z-50 w-[200px] overflow-hidden rounded-[10px] border border-gp-slate-200 bg-white text-left shadow-[0_12px_32px_rgba(17,24,40,0.12)]"
        >
          <div className="border-b border-gp-slate-200 px-4 py-3">
            <div className="text-[13px] font-semibold text-gp-slate-800 truncate">
              {user?.full_name || "Client"}
            </div>
            {user?.email ? (
              <div className="text-[11px] text-gp-slate-500 truncate">{user.email}</div>
            ) : null}
          </div>
          <button
            type="button"
            role="menuitem"
            onClick={() => {
              setOpen(false);
              logoutMutation.mutate();
            }}
            className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-[13px] font-medium text-gp-slate-700 transition hover:bg-gp-slate-50"
          >
            <LogOut className="h-4 w-4" aria-hidden />
            <span>Sign out</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
