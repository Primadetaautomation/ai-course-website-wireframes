"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Layout361() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mb-12 md:mb-18 lg:mb-20">
          <div className="mx-auto max-w-lg text-center">
            <p className="mb-3 font-semibold md:mb-4">Benefits</p>
            <h2 className="heading-h2 mb-5 font-bold md:mb-6">
              Unlock your digital potential
            </h2>
            <p className="text-medium">
              Discover how VibeCoding simplifies your digital transformation
              journey.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2 md:gap-8">
          <Card>
            <div className="flex items-center justify-center">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                className="size-full object-cover"
                alt="Relume placeholder image 1"
              />
            </div>
            <div className="p-6 md:p-8 lg:p-12">
              <p className="text-small mb-2 font-semibold">Accessible</p>
              <h3 className="heading-h3 mb-5 font-bold md:mb-6">
                No technical skills required
              </h3>
              <p>
                Our intuitive platform empowers anyone to create digital
                solutions without coding knowledge.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                <Button title="Learn more" variant="secondary">
                  Learn more
                </Button>
                <Button
                  title="Explore tools"
                  variant="link"
                  size="link"
                  iconRight={<RxChevronRight />}
                >
                  Explore tools
                </Button>
              </div>
            </div>
          </Card>
          <Card>
            <div className="flex items-center justify-center">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                className="size-full object-cover"
                alt="Relume placeholder image 1"
              />
            </div>
            <div className="p-6 md:p-8 lg:p-12">
              <p className="text-small mb-2 font-semibold">Affordable</p>
              <h3 className="heading-h3 mb-5 font-bold md:mb-6">
                Cost-effective digital solutions
              </h3>
              <p>
                Build powerful digital tools at a fraction of traditional
                development costs.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4 md:mt-8">
                <Button title="View pricing" variant="secondary">
                  View pricing
                </Button>
                <Button
                  title="Compare plans"
                  variant="link"
                  size="link"
                  iconRight={<RxChevronRight />}
                >
                  Compare plans
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
