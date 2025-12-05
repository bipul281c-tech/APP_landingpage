import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="relative z-10 pt-32 pb-20 max-w-3xl mx-auto px-6 min-h-screen">
      <Link
        to="/"
        className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-12 group"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm font-medium">Back to Home</span>
      </Link>

      <div className="space-y-12">
        <div className="border-b border-white/10 pb-8">
          <h1 className="text-4xl font-medium text-white tracking-tight mb-4">Privacy Policy</h1>
          <p className="text-zinc-500">Effective Date: May 22, 2024</p>
        </div>

        <section className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-xl font-medium text-zinc-200">1. Introduction</h2>
            <p className="text-zinc-400 leading-relaxed text-sm">
              Welcome to the Kahani Suno App ("we," "our," or "us"), available at kahanisuno.online. We are committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use our mobile application.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-medium text-zinc-200">2. Information We Collect</h2>
            <p className="text-zinc-400 leading-relaxed text-sm">
              We do not collect any personal information from our users. The app is designed to provide stories without requiring user accounts or personal data submission.
            </p>

            <div className="bg-zinc-900/50 border border-white/5 rounded-xl p-6">
              <h3 className="text-sm font-medium text-zinc-200 mb-3">2.1 Automatically Collected Information</h3>
              <p className="text-zinc-400 leading-relaxed text-sm mb-3">We may collect non-personal information automatically, such as:</p>
              <ul className="list-disc pl-5 space-y-2 text-zinc-500 text-sm">
                <li>Device type and model</li>
                <li>Operating system version</li>
                <li>App usage data (e.g., time spent in app, stories read)</li>
                <li>Crash logs (via Google Play Services)</li>
              </ul>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-medium text-zinc-200">3. How We Use Information</h2>
            <p className="text-zinc-400 leading-relaxed text-sm">We use the collected non-personal information to:</p>
            <ul className="list-disc pl-5 space-y-2 text-zinc-400 text-sm">
              <li>Improve the app's performance and stability.</li>
              <li>Analyze user engagement to create better content.</li>
              <li>Fix bugs and technical issues.</li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-medium text-zinc-200">4. Third-Party Services</h2>
            <p className="text-zinc-400 leading-relaxed text-sm">
              We may use third-party services like Google Play Services for analytics and crash reporting. These services may collect information used to identify your device.
            </p>
            <ul className="list-disc pl-5 space-y-2 text-zinc-400 text-sm">
              <li>
                <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:text-orange-300 transition-colors underline decoration-orange-400/30 underline-offset-4">
                  Google Play Services
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-medium text-zinc-200">5. AI-Generated Content</h2>
            <p className="text-zinc-400 leading-relaxed text-sm">
              Please be aware that the stories, audio narrations, and related content available within the Khanisuno application are generated using Artificial Intelligence (AI) technologies. While we strive for high quality, users should note that the content is algorithmically created.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-medium text-zinc-200">6. Children's Privacy</h2>
            <p className="text-zinc-400 leading-relaxed text-sm">
              Our app is designed for a general audience. We do not knowingly collect personal information from children under the age of 13.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-medium text-zinc-200">7. Changes to This Policy</h2>
            <p className="text-zinc-400 leading-relaxed text-sm">
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-medium text-zinc-200">8. Contact Us</h2>
            <p className="text-zinc-400 leading-relaxed text-sm">
              If you have any questions about this Privacy Policy, please contact us at: <br />
              <a href="mailto:contact@kahanisuno.online" className="text-orange-400 hover:text-orange-300 transition-colors mt-2 inline-block">contact@kahanisuno.online</a>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;