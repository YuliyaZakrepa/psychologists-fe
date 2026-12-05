import Link from "next/link";
import { usePathname } from "next/navigation";
import css from "./MobileMenu.module.css";
import { useAuthStore } from "@/lib/store/authStore";
import Icon from "../Icon/Icon";

interface MobileMenuProps {
  onClose: () => void;
  onLogout: () => void;
}
export default function MobileMenu({ onClose, onLogout }: MobileMenuProps) {
  const pathname = usePathname();
  const { user, isAuthenticated, isLoading } = useAuthStore();
  return (
    <div className={css.menuContainer}>
      <nav aria-label="Mobile Navigation">
        <ul className={css.navList}>
          <li>
            <Link href="/" className={css.link} onClick={onClose}>
              Home
            </Link>
          </li>
          <li>
            <Link
              href="/psychologists"
              className={css.link}
              data-active={pathname?.startsWith("/psychologists")}
              onClick={onClose}
            >
              Psychologists
            </Link>
          </li>
          {isAuthenticated && (
            <li>
              <Link
                href="/favorites"
                className={css.link}
                data-active={pathname?.startsWith("/favorites")}
                onClick={onClose}
              >
                Favorites
              </Link>
            </li>
          )}
        </ul>
      </nav>

      {!isLoading && (
        <div className={css.authSection}>
          {isAuthenticated && user ? (
            <>
              <div className={css.user}>
                <span className={css.avatar}>
                  <Icon name="icon-user" size={24} />
                </span>
                <span className={css.userName}>{user.name}</span>
              </div>
              <button
                type="button"
                className={css.linkLogout}
                onClick={onLogout}
              >
                Log out
              </button>
            </>
          ) : (
            <div className={css.authButtons}>
              <Link href="/login" className={css.linkLogin} onClick={onClose}>
                Log in
              </Link>
              <Link
                href="/register"
                className={css.linkRegistretion}
                onClick={onClose}
              >
                Registration
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
