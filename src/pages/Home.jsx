import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function Home() {
  const { user } = useAuth();
  return (
    <div className="hero">
      <div>
        <em>Web development • Student portal</em>
        <h1>
          Your study
          <br />
          space<span>.</span>
        </h1>
        <p>
          Explore five courses, work through practical assignments and keep your
          solutions in one place.
        </p>
        <Link className="btn" to={user ? "/dashboard" : "/login"}>
          {user ? "Open dashboard" : "Log in to StudentHub"}　→
        </Link>
      </div>
      <svg viewBox="0 0 420 410" aria-hidden="true">
        <circle cx="210" cy="210" r="181" fill="#e1dbff" />
        <g stroke="#201d38" strokeWidth="4" strokeLinejoin="round">
          <ellipse cx="215" cy="347" rx="163" ry="16" fill="#201d38" />
          {["#9977ff", "#ff925a", "#c1eb70"].map((color, i) => (
            <g
              key={i}
              transform={
                "translate(" +
                (i === 1 ? 92 : 62) +
                " " +
                (274 - i * 68) +
                ") rotate(" +
                [0, 5, -9][i] +
                " 135 34)"
              }
            >
              <path fill={color} d="M280 0H34a34 34 0 0 0 0 68H280Z" />
              <path
                fill="#fffbea"
                d="M280 10H67a24 24 0 0 0 0 48H280Q268 34 280 10Z"
              />
              <path d="M90 29H250M149 42H256" strokeWidth="2" />
              <path
                fill={i === 2 ? "#ff925a" : "#9977ff"}
                d="M102 30h30v57l-15-13-15 13Z"
              />
            </g>
          ))}
          <path
            fill="#ffca49"
            d="M226 24l15 39 41-8-24 35 29 30-43-2-10 41-19-38-40 12 21-37-32-27 43-3Z"
          />
          <path
            d="M214 82v7m21-9v7m-17 12q9 9 17-2M106 68l15 26M79 103l28 9M323 82l-15 22M351 116l-28 7"
            strokeLinecap="round"
            fill="none"
          />
        </g>
      </svg>
    </div>
  );
}
