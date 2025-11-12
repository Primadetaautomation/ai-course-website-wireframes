"use client";

import { Card } from "@/components/ui/card";
import React from "react";
import {
  BiLogoFacebookCircle,
  BiLogoInstagram,
  BiLogoLinkedinSquare,
  BiLogoYoutube,
} from "react-icons/bi";
import { FaXTwitter } from "react-icons/fa6";

export function Footer11() {
  return (
    <footer className="px-[5%] py-12 md:py-18 lg:py-20">
      <div className="container">
        <Card className="grid grid-cols-1 gap-x-[4vw] gap-y-12 p-8 md:gap-y-16 md:p-12 lg:grid-cols-[1fr_0.5fr] lg:gap-y-4">
          <div>
            <div className="mb-6 md:mb-8">
              <a href="#">
                <img
                  src="https://d22po4pjz3o32e.cloudfront.net/logo-image.svg"
                  alt="Logo image"
                  className="inline-block"
                />
              </a>
            </div>
            <div className="mb-6 md:mb-8">
              <p className="text-small mb-1 font-semibold">Address</p>
              <p className="text-small mb-5 md:mb-6">
                Level 1, 12 Innovation Way, Sydney NSW 2000
              </p>
              <p className="text-small mb-1 font-semibold">Contact</p>
              <a
                href="tel:1800 123 4567"
                className="text-small block underline"
              >
                1800 VIBECODE
              </a>
              <a
                href="mailto:info@relume.io"
                className="text-small block underline"
              >
                info@relume.io
              </a>
            </div>
            <div className="grid grid-flow-col grid-cols-[max-content] items-start justify-start gap-x-3">
              <a href="#">
                <BiLogoFacebookCircle className="size-6" />
              </a>
              <a href="#">
                <BiLogoInstagram className="size-6" />
              </a>
              <a href="#">
                <FaXTwitter className="size-6 p-0.5" />
              </a>
              <a href="#">
                <BiLogoLinkedinSquare className="size-6" />
              </a>
              <a href="#">
                <BiLogoYoutube className="size-6" />
              </a>
            </div>
          </div>
          <div className="grid grid-cols-1 items-start gap-x-6 gap-y-10 sm:grid-cols-2 md:gap-x-8 md:gap-y-4">
            <ul>
              <li className="text-small py-2 font-semibold">
                <a href="#">Courses</a>
              </li>
              <li className="text-small py-2 font-semibold">
                <a href="#">Community</a>
              </li>
              <li className="text-small py-2 font-semibold">
                <a href="#">How-to guides</a>
              </li>
              <li className="text-small py-2 font-semibold">
                <a href="#">App solutions</a>
              </li>
              <li className="text-small py-2 font-semibold">
                <a href="#">Resources</a>
              </li>
            </ul>
            <ul>
              <li className="text-small py-2 font-semibold">
                <a href="#">Blog</a>
              </li>
              <li className="text-small py-2 font-semibold">
                <a href="#">About us</a>
              </li>
              <li className="text-small py-2 font-semibold">
                <a href="#">Support</a>
              </li>
              <li className="text-small py-2 font-semibold">
                <a href="#">Careers</a>
              </li>
              <li className="text-small py-2 font-semibold">
                <a href="#">Contact us</a>
              </li>
            </ul>
          </div>
        </Card>
        <div className="text-small flex flex-col-reverse items-start justify-between pt-6 pb-4 md:flex-row md:items-center md:pt-8 md:pb-0">
          <p className="mt-8 md:mt-0">© 2024 Relume. All rights reserved.</p>
          <ul className="text-small grid grid-flow-row grid-cols-[max-content] justify-center gap-y-4 md:grid-flow-col md:gap-x-6 md:gap-y-0">
            <li className="underline">
              <a href="#">Privacy policy</a>
            </li>
            <li className="underline">
              <a href="#">Terms of service</a>
            </li>
            <li className="underline">
              <a href="#">Cookie settings</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
