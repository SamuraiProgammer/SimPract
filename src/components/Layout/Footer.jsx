import { Input, Button } from 'antd';
import {
  FacebookOutlined,
  TwitterOutlined,
  InstagramOutlined,
  LinkedinOutlined,
  SendOutlined,
} from '@ant-design/icons';

const footerLinks = {
  'About our product': ['Product demo', 'Pricing', 'Compare', 'All features', 'Customer stories', 'Reviews'],
  'For practitioners': ['Switch to SimplePractice', 'New practices', 'Solo practices', 'Group practices', 'All specialties', 'Sign in'],
  'For clients': ['Access Client Portal', 'Join telehealth', 'Find a therapist'],
  'Company': ['About us', 'Careers', 'Press', 'Partner with us', 'Refer a colleague'],
  'Help & support': ['Help Center', 'FAQs', 'Product tutorials'],
};

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="section-container py-12 lg:py-16">
        <div className="grid lg:grid-cols-6 gap-8 mb-12">
          <div className="lg:col-span-2">
            <h3 className="text-xl font-display mb-4">SimplePractice</h3>
            <p className="text-sm text-primary-foreground/70 mb-4">Sign up for updates</p>
            <div className="flex gap-2">
              <Input
                placeholder="Email address"
                className="!bg-primary-foreground/10 !border-primary-foreground/20 !text-primary-foreground !placeholder-primary-foreground/40 !rounded-full"
              />
              <Button
                icon={<SendOutlined />}
                className="!bg-accent !border-accent !text-accent-foreground !rounded-full"
              />
            </div>
            <div className="flex gap-4 mt-6 text-xl text-primary-foreground/70">
              <FacebookOutlined className="hover:text-primary-foreground cursor-pointer transition-colors" />
              <TwitterOutlined className="hover:text-primary-foreground cursor-pointer transition-colors" />
              <InstagramOutlined className="hover:text-primary-foreground cursor-pointer transition-colors" />
              <LinkedinOutlined className="hover:text-primary-foreground cursor-pointer transition-colors" />
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-semibold mb-3 text-primary-foreground/90">{title}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-xs text-primary-foreground/60 hover:text-primary-foreground transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-primary-foreground/15 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-primary-foreground/50">
            Proudly made in Santa Monica, CA © 2026 SimplePractice, LLC
          </p>
          <div className="flex gap-4 text-xs text-primary-foreground/50">
            <a href="#" className="hover:text-primary-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">BAA</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">System status</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
