"use client";

import NextLink from "next/link";
import type { AnchorHTMLAttributes, MouseEvent } from "react";

type DocumentLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  href: string;
  reloadDocument?: boolean;
};

export default function DocumentLink({
  href,
  reloadDocument = true,
  onClick,
  target,
  download,
  ...props
}: DocumentLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    if (
      !reloadDocument ||
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      (target && target !== "_self") ||
      download !== undefined
    ) {
      return;
    }

    event.preventDefault();
    window.location.assign(href);
  }

  return (
    <NextLink
      {...props}
      href={href}
      target={target}
      download={download}
      prefetch={false}
      onClick={handleClick}
    />
  );
}
