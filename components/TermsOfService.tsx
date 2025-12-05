import React, { useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const TermsOfService: React.FC = () => {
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
          <h1 className="text-4xl font-medium text-white tracking-tight mb-4">Terms of Service</h1>
          <p className="text-zinc-500">Effective Date: May 22, 2024</p>
        </div>

        <section className="space-y-8">
          <div className="space-y-4">
            <h2 className="text-xl font-medium text-zinc-200">1. Acceptance of Terms</h2>
            <p className="text-zinc-400 leading-relaxed text-sm">
              By downloading, installing, or using the Khanisuno mobile application, you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the application.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-medium text-zinc-200">2. Description of Service</h2>
            <p className="text-zinc-400 leading-relaxed text-sm">
              Khanisuno provides a platform for listening to audio stories in Hindi. The service is provided "as is" and is intended for personal, non-commercial use.
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-zinc-900/50 border border-orange-500/10 rounded-xl p-6">
              <h2 className="text-xl font-medium text-zinc-200 mb-4 flex items-center gap-2">
                3. AI-Generated Content Disclaimer
              </h2>
              <p className="text-zinc-400 leading-relaxed text-sm">
                <strong>Please Note:</strong> The stories, scripts, audio narrations, and artwork featured in the Khanisuno application are generated using Artificial Intelligence (AI).
              </p>
              <p className="text-zinc-400 leading-relaxed text-sm mt-3">
                While we endeavor to provide engaging and high-quality content, these stories are fictional and algorithmically created. Any resemblance to actual persons, living or dead, or actual events is purely coincidental. The voice narrations are synthetic AI voices.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-medium text-zinc-200">4. User Conduct</h2>
            <p className="text-zinc-400 leading-relaxed text-sm">
              You agree not to misuse the application, interfere with its operation, or attempt to access the service using a method other than the interface and instructions we provide.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-medium text-zinc-200">5. Limitation of Liability</h2>
            <p className="text-zinc-400 leading-relaxed text-sm">
              Khanisuno shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your access to or use of, or inability to access or use, the application or any content on the application.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-medium text-zinc-200">6. Changes to Terms</h2>
            <p className="text-zinc-400 leading-relaxed text-sm">
              We reserve the right to modify these terms at any time. Your continued use of the application following any changes indicates your acceptance of the new Terms of Service.
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-xl font-medium text-zinc-200">7. Contact</h2>
            <p className="text-zinc-400 leading-relaxed text-sm">
              For any questions regarding these terms, please contact us at: <br />
              <a href="mailto:contact@kahanisuno.online" className="text-orange-400 hover:text-orange-300 transition-colors mt-2 inline-block">contact@kahanisuno.online</a>
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default TermsOfService;