import React from 'react';
import ContactForm from '../components/ContactForm';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';

function getShareUrl() {
  const configuredUrl = import.meta.env.VITE_PUBLIC_SITE_URL?.trim();
  const baseUrl = configuredUrl || window.location.origin;

  return new URL('/', baseUrl).toString();
}

export default function Contact() {
  const shareUrl = getShareUrl();
  const isLocalAddress = /localhost|127\.0\.0\.1/i.test(shareUrl);

  return (
    <div className="min-h-screen bg-gray-50 py-16">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-5xl font-bold text-center mb-4">Get In Touch</h1>
        <p className="text-center text-gray-600 mb-12">
          I’m open to BI, data analysis, dashboarding, and full-stack opportunities.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">📧</div>
            <h3 className="text-xl font-bold mb-2">Email</h3>
            <a href="mailto:bejaoui.roua2003@gmail.com" className="text-blue-600 hover:text-blue-800">
              bejaoui.roua2003@gmail.com
            </a>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">📱</div>
            <h3 className="text-xl font-bold mb-2">Phone</h3>
            <div className="space-y-2">
              <a href="tel:+21656781146" className="block text-blue-600 hover:text-blue-800">
                +216 56781146
              </a>
              <a href="tel:+21699999501" className="block text-blue-600 hover:text-blue-800">
                +216 99999501
              </a>
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <div className="text-4xl mb-4">📍</div>
            <h3 className="text-xl font-bold mb-2">Location</h3>
            <p className="text-gray-600">Bizerte, Tunisia</p>
          </div>
        </div>

        <div className="mb-12 text-center">
          <Link to="/projects" className="inline-flex items-center justify-center rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 transition">
            Explore Projects
          </Link>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8 mb-12">
          <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-8 items-center">
            <div className="flex justify-center">
              <div className="rounded-2xl border border-gray-200 bg-white p-4">
                <QRCodeSVG value={shareUrl} size={180} level="M" includeMargin />
              </div>
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-blue-600 mb-3">Phone access</p>
              <h2 className="text-3xl font-bold text-gray-900 mb-3">Scan to open this portfolio on your phone</h2>
              <p className="text-gray-600 mb-4">
                This QR code opens the portfolio URL directly on any phone. If you are testing locally,
                open the app with a network IP or set <span className="font-semibold">VITE_PUBLIC_SITE_URL</span> to a public link.
              </p>
              <a href={shareUrl} className="text-blue-600 hover:text-blue-800 break-all">
                {shareUrl}
              </a>
              {isLocalAddress && (
                <p className="mt-3 text-sm text-amber-700">
                  Localhost URLs do not work on another phone. Use a LAN address or deploy the site first.
                </p>
              )}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-8">
          <h2 className="text-3xl font-bold mb-6">Send Me a Message</h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
