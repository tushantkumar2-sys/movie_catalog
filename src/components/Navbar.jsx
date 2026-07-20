import React from 'react';

const Navbar = ({ searchQuery, onSearchQueryChange }) => {
  const handleSubmit = (e) => {
    e.preventDefault();

  };

  return (
    <header className="navWrap">
      <nav className="nav">
        <div className="navLeft">
          <div className="brand">
            <span className="brandDot" />
            <span className="brandText">Movie Catalog</span>
          </div>
        </div>

        <div className="navLinks" aria-label="Main navigation">
          <a className="navLink active" href="#home">Home</a>
          <a className="navLink" href="#movies">Movies</a>
          <a className="navLink" href="#about">About</a>
        </div>

        <form className="searchForm" onSubmit={handleSubmit}>
          <input
            className="searchInput"
            type="text"
            value={searchQuery}
            placeholder="Search movies, genre, language..."
            onChange={(e) => onSearchQueryChange(e.target.value)}
          />
          <button className="searchBtn" type="submit">Search</button>
        </form>
      </nav>

      <style>{`
        .navWrap{
          position: sticky;
          top: 0;
          z-index: 10;
          background: linear-gradient(180deg, rgba(0,0,0,.75), rgba(0,0,0,.2));
          backdrop-filter: blur(14px);
          border-bottom: 1px solid rgba(255,255,255,.08);
        }
        .nav{
          max-width:1100px;
          margin:0 auto;
          padding: 14px 20px;
          display:flex;
          align-items:center;
          justify-content:space-between;
          gap:14px;
        }
        .brand{display:flex; align-items:center; gap:10px; user-select:none;}
        .brandDot{width:12px; height:12px; border-radius:50%; background: radial-gradient(circle at 30% 30%, #fff, var(--brand)); box-shadow: 0 0 0 5px rgba(229,9,20,.15), 0 12px 38px rgba(229,9,20,.35);} 
        .brandText{font-weight:900; letter-spacing:.3px; font-size: 15px;}

        .navLinks{display:flex; gap:18px; align-items:center;}
        .navLink{color: rgba(233,238,252,.78); text-decoration:none; font-size: 13.5px; padding: 8px 10px; border-radius: 10px; transition: all .25s ease;}
        .navLink:hover{background: rgba(255,255,255,.06); color: rgba(255,255,255,.95); transform: translateY(-1px);}
        .navLink.active{background: rgba(229,9,20,.14); border: 1px solid rgba(229,9,20,.25); color: rgba(255,255,255,.95);} 

        .searchForm{display:flex; align-items:center; gap:10px; flex: 1; justify-content:flex-end;}
        .searchInput{
          width: min(430px, 100%);
          background: rgba(255,255,255,.06);
          border: 1px solid rgba(255,255,255,.14);
          color: var(--text);
          outline:none;
          border-radius: 14px;
          padding: 10px 12px;
          transition: border-color .2s ease, box-shadow .2s ease;
          backdrop-filter: blur(12px);
        }
        .searchInput:focus{border-color: rgba(124,58,237,.6); box-shadow: 0 0 0 4px rgba(124,58,237,.18);}
        .searchBtn{
          padding: 10px 14px;
          border-radius: 14px;
          border: 1px solid rgba(255,255,255,.14);
          background: linear-gradient(135deg, rgba(229,9,20,.95), rgba(124,58,237,.85));
          color: white;
          font-weight: 800;
          cursor:pointer;
          transition: transform .18s ease, filter .2s ease, box-shadow .25s ease;
          box-shadow: 0 16px 50px rgba(229,9,20,.18);
        }
        .searchBtn:hover{transform: translateY(-1px); filter: brightness(1.05);}
        .searchBtn:active{transform: translateY(0px);}

        @media (max-width: 820px){
          .nav{flex-wrap:wrap; justify-content:center;}
          .navLinks{display:none;}
          .searchForm{justify-content:center;}
        }
      `}</style>
    </header>
  );
};

export default Navbar;

