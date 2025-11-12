"use client";

import { Button } from "@/components/ui/button";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Layout198() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 lg:gap-x-20">
          <div className="order-2 md:order-1">
            <img
              src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image.svg"
              className="w-full rounded-image object-cover"
              alt="Relume placeholder image"
            />
          </div>
          <div className="order-1 md:order-2">
            <p className="mb-3 font-semibold md:mb-4">Empower</p>
            <h2 className="heading-h2 mb-5 font-bold md:mb-6">
              Build digital tools without writing a single line of code
            </h2>
            <p className="text-medium mb-6 md:mb-8">
              Our platform simplifies app development for non-technical
              creators. Transform your ideas into functional digital solutions
              in minutes.
            </p>
            <div className="grid grid-cols-1 gap-6 py-2 lg:grid-cols-2">
              <div>
                <h6 className="heading-h6 mb-3 font-bold md:mb-4">
                  Easy design
                </h6>
                <p>
                  Intuitive drag-and-drop interface makes creating apps as
                  simple as building with digital blocks
                </p>
              </div>
              <div>
                <h6 className="heading-h6 mb-3 font-bold md:mb-4">
                  Powerful integrations
                </h6>
                <p>
                  Connect your app with popular tools and platforms to extend
                  functionality without complex coding
                </p>
              </div>
            </div>
            <div className="mt-6 flex flex-wrap gap-4 md:mt-8">
              <Button title="Learn more" variant="secondary">
                Learn more
              </Button>
              <Button
                title="Watch demo"
                variant="link"
                size="link"
                iconRight={<RxChevronRight />}
              >
                Watch demo
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
