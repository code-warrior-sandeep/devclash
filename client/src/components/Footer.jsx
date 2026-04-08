import { Link } from 'react-router-dom';
import { FaGithub, FaInstagram, FaEnvelope } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="relative mt-20" id="footer">
      {/* Top glow line */}
      <div className="section-divider" />

      <div className="glass py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Brand */}
            <div>
              <h3 className="text-2xl font-bold neon-text mb-3"
                  style={{ fontFamily: 'var(--font-family-heading)' }}>
                DEV<span className="text-purple-400">CLASH</span>
              </h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                Coding & Development Competition — Where innovation meets excellence.
                Showcase your skills, compete, and win!
              </p>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-neon-blue mb-4"
                  style={{ fontFamily: 'var(--font-family-heading)' }}>
                Quick Links
              </h4>
              <div className="space-y-2">
                {[
                  { name: 'Home', path: '/' },
                  { name: 'About', path: '/about' },
                  { name: 'Register', path: '/register' },
                  // { name: 'Contact', path: '/contact' },
                ].map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className="block text-sm text-gray-400 hover:text-neon-blue transition-colors duration-300"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Connect */}
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-neon-blue mb-4"
                  style={{ fontFamily: 'var(--font-family-heading)' }}>
                Connect
              </h4>
              <div className="flex gap-4">
                {[
                  { icon: FaEnvelope, href: 'bcatechteams@gmail.com', label: 'Email' },
                  { icon: FaInstagram, href: '#', label: 'Instagram' },
                  { icon: FaGithub, href: '#', label: 'GitHub' },
                ].map(({ icon: Icon, href, label }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-gray-400 hover:text-neon-blue hover:bg-white/5 transition-all duration-300 border border-white/5 hover:border-neon-blue/30"
                  >
                    <Icon size={18} />
                  </a>
                ))}
              </div>
              <p className="mt-4 text-xs text-gray-500">
                Department of Computer Application
              </p>
            </div>
          </div>

          {/* Bottom */}
          <div className="mt-10 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-500">
              © 2026 DEVCLASH. All rights reserved.
            </p>
            <p className="text-xs text-gray-600">
              Built with ❤️ for coders
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
