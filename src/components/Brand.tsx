import React from "react";

export function Brand() {
  return (
    <a className="react-brand" href="/" aria-label="Minecraftify home">
      <img
        className="react-brand-title"
        src="/minecraft-title.webp"
        alt="Minecraftify — by Dhairya and Veer"
        onError={(event) => {
          event.currentTarget.hidden = true;
          event.currentTarget.nextElementSibling?.classList.add("is-visible");
        }}
      />
      <span className="react-brand-fallback" aria-hidden="true">
        MINECRAFTIFY <small>BY DHAIRYA AND VEER</small>
      </span>
    </a>
  );
}
