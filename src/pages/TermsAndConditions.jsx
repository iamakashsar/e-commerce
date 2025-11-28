import React from "react";
import { Helmet } from "react-helmet";

const TermsAndConditions = () => {
  return (
    <div className="container py-5">
      <Helmet>
        <title>Terms & Conditions | Trivyxa Tech</title>
        <meta
          name="description"
          content="Read the terms and conditions of using Trivyxa Tech’s website, services, and digital solutions. Stay informed and protected."
        />
        <meta
          name="keywords"
          content="terms and conditions, user policy, Trivyxa Tech, service agreement"
        />

        {/* ✅ Open Graph Meta Tags */}
        <meta property="og:title" content="Terms & Conditions | Trivyxa Tech" />
        <meta
          property="og:description"
          content="Understand the terms and conditions that apply when using Trivyxa Tech’s services and digital solutions."
        />
        <meta
          property="og:image"
          content="https://placehold.co/1200x630?text=Trivyxa+Tech+Terms"
        />
        <meta property="og:url" content="https://trivyxa.com/terms" />
        <meta property="og:type" content="website" />

        {/* ✅ Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Terms & Conditions | Trivyxa Tech" />
        <meta
          name="twitter:description"
          content="Read the official Trivyxa Tech Terms & Conditions to understand your rights and responsibilities."
        />
        <meta
          name="twitter:image"
          content="https://placehold.co/1200x630?text=Trivyxa+Tech+Terms"
        />
      </Helmet>

      <h1 className="text-center mb-4 fw-bold">Terms & Conditions</h1>
      <p>
        Welcome to Trivyxa Tech. By accessing or using our website and services,
        you agree to comply with the following terms and conditions.
      </p>
      <p>
        Trivyxa Tech reserves the right to modify or update these terms at any
        time without prior notice. Continued use of our platform implies your
        acceptance of such changes.
      </p>
    </div>
  );
};

export default TermsAndConditions;
