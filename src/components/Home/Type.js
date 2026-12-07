import React from "react";
import Typewriter from "typewriter-effect";
import { SITE } from "../../data/siteConfig";

function Type() {
  return (
    <Typewriter
      options={{
        strings: SITE.roles,
        autoStart: true,
        loop: true,
        deleteSpeed: 50,
      }}
    />
  );
}

export default Type;
