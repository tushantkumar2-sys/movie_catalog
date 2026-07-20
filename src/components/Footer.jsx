import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footerInner">
        <div className="footerCol">
          <h4 className="footerTitle">About</h4>
          <p className="footerText">
            MovieCatalog is a premium, Netflix-inspired (but original) dark-mode OTT
            movie catalog UI.
          </p>
        </div>

        <div className="footerCol">
          <h4 className="footerTitle">Contact</h4>
          <p className="footerText">email@example.com</p>
          <p className="footerText">+1 (555) 123-4567</p>
        </div>

        <div className="footerCol">
          <h4 className="footerTitle">Privacy Policy</h4>
          <p className="footerText">We respect your privacy and keep data handling minimal.</p>
        </div>

        <div className="footerCol footerSocial">
          <h4 className="footerTitle">Social Media</h4>
          <div className="icons" aria-label="Social media">
            <a className="icon" href="#" title="Twitter" aria-label="Twitter">𝕏</a>
            <a className="icon" href="#" title="Instagram" aria-label="Instagram">⌁</a>
            <a className="icon" href="#" title="YouTube" aria-label="YouTube">▶</a>
            <a className="icon" href="#" title="Facebook" aria-label="Facebook">f</a>
          </div>
        </div>
      </div>

      <div className="footerBottom">
        <span>© {new Date().getFullYear()} MovieCatalog. All rights reserved.</span>
      </div>

      <style>{`
        .footer{
          border-top: 1px solid rgba(255,255,255,.08);
          padding: 28px 20px;
          background: linear-gradient(180deg, rgba(0,0,0,.0), rgba(0,0,0,.35));
        }
        .footerInner{
          max-width:1100px;
          margin:0 auto;
          display:grid;
          grid-template-columns: 1.2fr 1fr 1fr 1.1fr;
          gap: 18px;
        }
        .footerTitle{margin:0; font-size: 14px; letter-spacing:.25px; font-weight: 950;}
        .footerText{margin: 10px 0 0; color: var(--muted); line-height:1.6; font-size: 13px;}

        .footerSocial .icons{margin-top: 12px; display:flex; gap: 10px; flex-wrap:wrap;}
        .icon{
          width: 40px; height: 40px;
          display:flex; align-items:center; justify-content:center;
          border-radius: 14px;
          background: rgba(255,255,255,.06);
          border: 1px solid rgba(255,255,255,.12);
          color: rgba(255,255,255,.88);
          text-decoration:none;
          font-weight: 900;
          transition: transform .2s ease, background .2s ease, border-color .2s ease;
        }
        .icon:hover{transform: translateY(-2px); background: rgba(255,255,255,.09); border-color: rgba(124,58,237,.45);} 

        .footerBottom{
          max-width:1100px;
          margin: 22px auto 0;
          color: rgba(233,238,252,.55);
          font-size: 12.5px;
          text-align:center;
        }

        @media (max-width: 900px){
          .footerInner{grid-template-columns: 1fr 1fr;}
        }
        @media (max-width: 520px){
          .footerInner{grid-template-columns: 1fr;}
        }
      `}</style>
    </footer>
  );
};

export default Footer;

