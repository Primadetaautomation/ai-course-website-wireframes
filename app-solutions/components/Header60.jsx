"use client";

import React from "react";

export function Header60() {
  return (
    <section className="relative px-[5%] py-16 md:py-24 lg:py-28">
      <div className="relative z-10 container">
        <div className="grid grid-cols-1 items-start gap-x-12 gap-y-5 md:grid-cols-2 lg:gap-x-20 lg:gap-y-16">
          <div>
            <h1 className="heading-h1 font-bold text-white">
              Build apps without coding
            </h1>
          </div>
          <div>
            <p className="text-medium text-white">
              Transform your business ideas into digital solutions with
              VibeCoding's no-code app builder. We help non-technical
              entrepreneurs create powerful applications quickly and affordably.
            </p>
          </div>
        </div>
      </div>
      <div className="absolute inset-0 z-0">
        <img
          src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg"
          className="size-full object-cover"
          alt="Relume placeholder image"
        />
        <div className="absolute inset-0 bg-neutral-darkest/50" />
      </div>
    </section>
  );
}
