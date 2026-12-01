import type { MDXComponents } from "mdx/types";
import type { ComponentPropsWithoutRef } from "react";
import { Placeholder } from "@/components/mdx/placeholder";

function Anchor({ href, children, ...props }: ComponentPropsWithoutRef<"a">) {
  const external = typeof href === "string" && href.startsWith("http");
  return (
    <a href={href} {...props} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  );
}

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: (props) => <h2 className="case-h2" {...props} />,
    p: (props) => <p className="case-p" {...props} />,
    ul: (props) => <ul className="case-list" {...props} />,
    a: Anchor,
    Placeholder,
    ...components,
  };
}
