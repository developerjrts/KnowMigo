"use client";
import Footer from "@/components/common/Footer";
import Nav from "@/components/common/Nav";
import React from "react";

const PublicPageLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div>
      <Nav />
      <section className="flex-1">{children}</section>
      <Footer />
    </div>
  );
};

export default PublicPageLayout;
