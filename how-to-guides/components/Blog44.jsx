"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import React from "react";
import { RxChevronRight } from "react-icons/rx";

export function Blog44() {
  return (
    <section className="px-[5%] py-16 md:py-24 lg:py-28">
      <div className="container">
        <div className="mb-12 grid grid-cols-1 items-start justify-start gap-y-8 md:mb-18 md:grid-cols-[1fr_max-content] md:items-end md:justify-between md:gap-x-12 md:gap-y-4 lg:mb-20 lg:gap-x-20">
          <div className="w-full max-w-lg">
            <p className="mb-3 font-semibold md:mb-4">Guides</p>
            <h1 className="heading-h2 mb-3 font-bold md:mb-4">
              Latest tech guides
            </h1>
            <p className="text-medium">
              Practical tutorials to help you navigate the digital world with
              ease.
            </p>
          </div>
          <div className="hidden flex-wrap items-center justify-end md:block">
            <Button title="View all guides" variant="secondary">
              View all guides
            </Button>
          </div>
        </div>
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16 lg:grid-cols-3">
          <Card>
            <a
              href="#"
              className="flex size-full flex-col items-center justify-start"
            >
              <div className="relative w-full overflow-hidden pt-[66%]">
                <img
                  src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                  alt="Relume placeholder image 1"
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
                    Create your first website without coding
                  </h2>
                </a>
                <p>
                  Learn how to build a simple website using no-code tools and
                  drag-and-drop platforms.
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
            </a>
          </Card>
          <Card>
            <a
              href="#"
              className="flex size-full flex-col items-center justify-start"
            >
              <div className="relative w-full overflow-hidden pt-[66%]">
                <img
                  src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                  alt="Relume placeholder image 1"
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <div className="px-5 py-6 md:p-6">
                <div className="mb-4 flex w-full items-center justify-start">
                  <Badge className="mr-4">Design</Badge>
                  <p className="text-small inline font-semibold">7 min read</p>
                </div>
                <a className="mb-2" href="#">
                  <h2 className="heading-h5 mb-2 font-bold">
                    Design basics for non-designers
                  </h2>
                </a>
                <p>
                  Discover essential design principles to make your digital
                  projects look professional.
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
            </a>
          </Card>
          <Card>
            <a
              href="#"
              className="flex size-full flex-col items-center justify-start"
            >
              <div className="relative w-full overflow-hidden pt-[66%]">
                <img
                  src="https://d22po4pjz3o32e.cloudfront.net/placeholder-image-landscape.svg"
                  alt="Relume placeholder image 1"
                  className="absolute inset-0 size-full object-cover"
                />
              </div>
              <div className="px-5 py-6 md:p-6">
                <div className="mb-4 flex w-full items-center justify-start">
                  <Badge className="mr-4">Productivity</Badge>
                  <p className="text-small inline font-semibold">6 min read</p>
                </div>
                <a className="mb-2" href="#">
                  <h2 className="heading-h5 mb-2 font-bold">
                    Automate your workflow with simple tools
                  </h2>
                </a>
                <p>
                  Explore free apps and strategies to streamline your work and
                  save time.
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
            </a>
          </Card>
        </div>
        <Button
          title="View all"
          variant="secondary"
          className="mt-12 md:hidden"
        >
          View all
        </Button>
      </div>
    </section>
  );
}
