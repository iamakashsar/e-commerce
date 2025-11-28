import React from "react";
import { Helmet } from "react-helmet";

const PrivacyPolicy = () => {
  return (
    <div className="container py-5">
      <Helmet>
        <title>Privacy Policy | Trivyxa Tech</title>
        <meta
          name="description"
          content="Learn how Trivyxa Tech collects, uses, and protects your personal data. Your privacy and trust are our priority."
        />
        <meta
          name="keywords"
          content="privacy policy, data protection, personal data, Trivyxa Tech"
        />

        {/* ✅ Open Graph Meta Tags */}
        <meta property="og:title" content="Privacy Policy | Trivyxa Tech" />
        <meta
          property="og:description"
          content="Discover how Trivyxa Tech protects your data and ensures transparency in our privacy practices."
        />
        <meta
          property="og:image"
          content="https://placehold.co/1200x630?text=Trivyxa+Tech+Privacy"
        />
        <meta property="og:url" content="https://trivyxa.com/privacy" />
        <meta property="og:type" content="website" />

        {/* ✅ Twitter Card Meta Tags */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Privacy Policy | Trivyxa Tech" />
        <meta
          name="twitter:description"
          content="Your privacy matters. Learn how Trivyxa Tech keeps your data safe and secure."
        />
        <meta
          name="twitter:image"
          content="https://placehold.co/1200x630?text=Trivyxa+Tech+Privacy"
        />
      </Helmet>

      <h1 className="text-center mb-4 fw-bold">Privacy Policy</h1>
      <p>
        Trivyxa Tech respects your privacy and is committed to protecting your
        personal information. This Privacy Policy explains how we collect, use,
        and safeguard your data when you interact with our website and services.
      </p>
    </div>
  );
};

export default PrivacyPolicy;
