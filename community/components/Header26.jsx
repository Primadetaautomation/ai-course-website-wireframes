"use client";

import { Button } from "@/components/ui/button";
import React from "react";

export function Header26() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="flex flex-col items-center">
          <div className="mb-12 text-center md:mb-18 lg:mb-20">
            <div className="w-full max-w-lg">
              <h1 className="heading-h1 mb-5 font-bold md:mb-6">
                Code together, learn together, grow together
              </h1>
              <p className="text-medium">
                Join a vibrant community of learners and creators who are
                breaking down tech barriers. Connect with peers, share projects,
                and turn your digital dreams into reality.
              </p>
              <div className="mt-6 flex items-center justify-center gap-x-4 md:mt-8">
                <Button title="Join">Join</Button>
                <Button title="Explore" variant="secondary">
                  Explore
                </Button>
              </div>
            </div>
          </div>
          <div>
            <img
              src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
              className="size-full rounded-image object-cover"
              alt="Relume placeholder image"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
