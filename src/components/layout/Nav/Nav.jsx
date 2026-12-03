import { useState } from "react";
import { NavLink } from "react-router-dom";
import {
  FaShoppingCart,
  FaUserPlus,
  FaSignOutAlt,
  FaUserCheck,
} from "react-icons/fa";
import styles from "./Nav.module.css";
import { useCart } from "../../../context/CartContext";
import { useAuth } from "../../../context/AuthContext";

function Nav() {
  const { getCartQuantity } = useCart();
  const { user, logout } = useAuth();
  const totalCards = getCartQuantity();
  const [open, setOpen] = useState(false);

  const getClassName = ({ isActive }) => {
    const classes = [styles.link];
    if (isActive) {
      classes.push(styles.active);
    }
    return classes.join(" ");
  };

  return (
    <nav>
      <ul className={styles.list}>
        <li>
          <NavLink to="/" className={getClassName}>
            Inicio
          </NavLink>
        </li>
        <li>
          <NavLink to="/products" className={getClassName}>
            Productos
          </NavLink>
        </li>

        {user?.rol === "admin" && (
          <li>
            <NavLink to="/management" className={getClassName}>
              Panel
            </NavLink>
          </li>
        )}

        <li>
          <NavLink to="/cart" className={getClassName}>
            <FaShoppingCart />{" "}
            {totalCards > 0 && (
              <span className={styles.count}>{totalCards}</span>
            )}
          </NavLink>
        </li>

        {user ? (
          <li className={styles.userMenu}>
            <button
              type="button"
              className={`${styles.link} ${styles.loggedIn}`}
              onClick={() => setOpen((prev) => !prev)}
              aria-label="Cuenta"
            >
              <FaUserCheck />
            </button>

            {open && (
              <ul className={styles.dropdown}>
                <li className={styles.dropdownEmail}>{user.email}</li>
                <li>
                  <button
                    type="button"
                    className={styles.dropdownItem}
                    onClick={() => {
                      logout();
                      setOpen(false);
                    }}
                  >
                    <FaSignOutAlt /> Cerrar sesión
                  </button>
                </li>
              </ul>
            )}
          </li>
        ) : (
          <li>
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `${styles.link} ${styles.loggedOut} ${isActive ? styles.active : ""}`
              }
              aria-label="Iniciar sesión"
            >
              <FaUserPlus />
            </NavLink>
          </li>
        )}
      </ul>
    </nav>
  );
}

export default Nav;
