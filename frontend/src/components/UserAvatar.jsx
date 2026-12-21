import { useEffect, useState } from "react";
import styles from "./UserAvatar.module.css";
import { useUser } from "../context/UserContext";
import { Link, useNavigate } from "react-router-dom";
function UserAvatar() {
  const { user, logout } = useUser();
  const [isShowModel, setIsShowModel] = useState(false);
  const navigate = useNavigate();
  useEffect(() => {
    function toggleShowModel() {
      setIsShowModel(false);
    }
    document.addEventListener("click", toggleShowModel);
    return () => {
      document.removeEventListener("click", toggleShowModel);
    };
  }, []);
  return (
    <div className={styles.container}>
      <div
        className={styles.imageContainer}
        onClick={(e) => {
          e.stopPropagation();

          setIsShowModel(!isShowModel);
        }}
      >
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5f8Sogv_VZH0fGeOdT6hTEfhzcGHHcJwONZcFFaKlsA&s=10"
          alt=""
        />
      </div>

      {isShowModel && (
        <div className={styles.model}>
          <h3>
            Welcome {user?.name || "User"}({user.role}){" "}
          </h3>
          <ul>
            {user?.role == "client" ? (
              <li>
                <Link to="/my-projects">My Projects</Link>
                
                <Link to="/become-freelancer">Become Freelancer</Link>
              </li>
            ) : (
              <li>
                <Link to="/my-applications">My Application</Link>
              </li>
            )}
            <button
              onClick={() => {
                logout();
                navigate("/login");
              }}
            >
              Logout
            </button>
          </ul>
        </div>
      )}
    </div>
  );
}

export default UserAvatar;
