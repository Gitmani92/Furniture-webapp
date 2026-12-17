import { useState } from 'react';
import { NAV_ITEMS } from '../../data/storeContent';

const HELP_LINKS = ['Payment Options', 'Returns', 'Privacy Policies'];

export function Footer({ onNavigate }) {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  function handleSubscribe(e) {
    e.preventDefault();
    if (!email.includes('@')) {
      setMessage('Please enter a valid email address.');
      return;
    }
    setMessage(`Subscribed ${email}`);
    setEmail('');
  }

  return (
    <footer className="border-t border-black/15 bg-white">
      <div className="mx-auto max-w-[1280px] px-6 pt-12 pb-9">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-2xl font-bold text-black">Furniro.</h2>
            <p className="mt-8 max-w-[285px] text-sm leading-relaxed text-[#666666]">
              400 University Drive Suite 200
              <br />
              Coral Gables, FL 33134 USA
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-base font-medium text-[#767676]">Links</h3>
            <ul className="mt-8 space-y-6">
              {NAV_ITEMS.map((item) => (
                <li key={item.route}>
                  <button
                    onClick={() => onNavigate(item.route)}
                    className="text-base font-medium text-black hover:text-[#B88E2F]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-base font-medium text-[#767676]">Help</h3>
            <ul className="mt-8 space-y-6">
              {HELP_LINKS.map((label) => (
                <li key={label}>
                  <button
                    onClick={() => onNavigate('contact')}
                    className="text-base font-medium text-black hover:text-[#B88E2F]"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-base font-medium text-[#767676]">Newsletter</h3>
            <form onSubmit={handleSubscribe} className="mt-8 flex flex-wrap items-end gap-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter Your Email Address"
                className="min-w-[200px] flex-1 border-b border-black pb-1.5 text-sm outline-none focus:border-[#B88E2F]"
              />
              <button
                type="submit"
                className="border-b border-black pb-1.5 text-sm font-medium text-black hover:border-[#B88E2F] hover:text-[#B88E2F]"
              >
                SUBSCRIBE
              </button>
            </form>
            {message && <p className="mt-2 text-xs text-[#247A6C]">{message}</p>}
          </div>
        </div>

        <div className="mt-12 border-t border-[#D9D9D9] pt-8 text-sm text-black">
          2026 Furniro. All rights reserved.
        </div>
      </div>
    </footer>
  );
}