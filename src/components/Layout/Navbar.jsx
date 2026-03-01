import { useState } from 'react';
import { Button } from 'antd';
import { DownOutlined, MenuOutlined, CloseOutlined } from '@ant-design/icons';

const navItems = [
  { label: "Who we're for", hasDropdown: true },
  { label: 'Features', hasDropdown: true },
  { label: 'Resources', hasDropdown: true },
  { label: 'Pricing', hasDropdown: false },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-card border-b border-border">
      <div className="section-container flex items-center justify-between h-16 lg:h-20">
        <a href="/" className="text-xl lg:text-2xl font-display text-primary font-bold tracking-tight">
          SimplePractice
        </a>

        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href="#"
              className="flex items-center gap-1 text-sm font-medium text-foreground hover:text-primary transition-colors"
            >
              {item.label}
              {item.hasDropdown && <DownOutlined className="text-[10px]" />}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <a href="#" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            Sign in
          </a>
          <Button
            type="primary"
            size="large"
            className="!bg-primary !border-primary !text-primary-foreground !rounded-full !font-semibold !px-6 hover:!opacity-90"
          >
            Start free trial
          </Button>
        </div>

        <button
          className="lg:hidden text-foreground text-xl"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <CloseOutlined /> : <MenuOutlined />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-card border-t border-border px-4 py-6 space-y-4">
          {navItems.map((item) => (
            <a key={item.label} href="#" className="block text-foreground font-medium py-2">
              {item.label}
            </a>
          ))}
          <div className="pt-4 border-t border-border space-y-3">
            <a href="#" className="block text-foreground font-medium">Sign in</a>
            <Button type="primary" block className="!bg-primary !border-primary !text-primary-foreground !rounded-full !font-semibold">
              Start free trial
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
