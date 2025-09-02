import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="simple-footer">
      © {new Date().getFullYear()} Polaris Dance Team. All rights reserved.
    </footer>
  );
}
