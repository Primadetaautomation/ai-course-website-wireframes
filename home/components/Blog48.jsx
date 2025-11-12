"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Blog48() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mb-12 md:mb-18 lg:mb-20">
          <div className="mx-auto w-full max-w-lg text-center">
            <p className="mb-3 font-semibold md:mb-4">Resources</p>
            <h2 className="heading-h2 mb-5 font-bold md:mb-6">
              Learn and grow
            </h2>
            <p className="text-medium">
              Discover insights and strategies to empower your digital journey.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:gap-x-8 lg:gap-x-12">
          <Card className="flex size-full flex-col items-center justify-start">
            <div className="relative w-full overflow-hidden pt-[66%]">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                alt="Relume placeholder image"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="px-5 py-6 md:p-6">
              <div className="mb-4 flex w-full items-center justify-start">
                <Badge className="mr-4">Beginner</Badge>
                <p className="text-small inline font-semibold">5 min read</p>
              </div>
              <a className="mb-2" href="#">
                <h2 className="heading-h5 mb-2 font-bold">
                  Getting started with no-code development
                </h2>
              </a>
              <p>
                Explore the fundamentals of creating digital solutions without
                complex programming skills.
              </p>
              <Button
                title="Read more"
                variant="link"
                size="link"
                iconRight={<RxChevronRight />}
                className="mt-6 flex items-center gap-x-1"
              >
                Read more
              </Button>
            </div>
          </Card>
          <Card className="flex size-full flex-col items-center justify-start">
            <div className="relative w-full overflow-hidden pt-[66%]">
              <img
                src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                alt="Relume placeholder image"
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="px-5 py-6 md:p-6">
              <div className="mb-4 flex w-full items-center justify-start">
                <Badge className="mr-4">Strategy</Badge>
                <p className="text-small inline font-semibold">7 min read</p>
              </div>
              <a className="mb-2" href="#">
                <h2 className="heading-h5 mb-2 font-bold">
                  Transforming small business with digital tools
                </h2>
              </a>
              <p>
                Learn how innovative digital solutions can streamline operations
                and boost productivity.
              </p>
              <Button
                title="Read more"
                variant="link"
                size="link"
                iconRight={<RxChevronRight />}
                className="mt-6 flex items-center gap-x-1"
              >
                Read more
              </Button>
            </div>
          </Card>
        </div>
        <div className="flex items-center justify-center">
          <Button
            title="View all"
            variant="secondary"
            className="mt-12 flex items-center justify-center md:mt-20"
          >
            View all
          </Button>
        </div>
      </div>
    </section>
  );
}
