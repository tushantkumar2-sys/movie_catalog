import React from 'react';

const formatDate = (iso) => {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: '2-digit',
    });
  } catch {
    return iso;
  }
};

const MovieCard = ({ movie }) => {
  return (
    <article className="card" id="movies">
      <div className="cardGlow" aria-hidden="true" />

      <div className="posterWrap">
        <img
          className="poster"
          src={movie.poster}
          alt={`${movie.name} poster`}
          onError={(e) => {
            e.currentTarget.src = '/logo.png';
          }}

        />
        {movie.hd && <div className="hdBadge">HD</div>}
      </div>

      <div className="cardBody">
        <h3 className="cardTitle">{movie.name}</h3>

        <div className="metaRow">
          <span className="rating">
            IMDb {movie.imdbRating} <span className="star">⭐</span>
          </span>
        </div>

        <div className="metaGrid">
          <div className="metaItem">
            <span className="metaLabel">Release</span>
            <span className="metaValue">{formatDate(movie.releaseDate)}</span>
          </div>
          <div className="metaItem">
            <span className="metaLabel">Duration</span>
            <span className="metaValue">{movie.duration}</span>
          </div>
        </div>

        <div className="tagRow">
          <span className="tag">{movie.genre}</span>
          <span className="tag">{movie.language}</span>
        </div>

        <p className="cardDesc">{movie.shortDescription}</p>

        <button
          className="watchBtn"
          type="button"
          onClick={() => {
            alert(`Now playing: ${movie.name}`);
          }}

        >
          Watch
        </button>
      </div>

      <style>{`
        .card{
          position:relative;
          border-radius: 18px;
          background: linear-gradient(180deg, rgba(255,255,255,.09), rgba(255,255,255,.05));
          border: 1px solid rgba(255,255,255,.13);
          box-shadow: var(--shadow);
          overflow:hidden;
          transform: translateZ(0);
          transition: transform .25s ease, border-color .25s ease, box-shadow .25s ease;
          animation: cardIn .55s ease both;
          will-change: transform;
        }
        .cardGlow{
          position:absolute;
          inset:-1px;
          background: radial-gradient(500px 200px at 30% -10%, rgba(124,58,237,.35), transparent 60%),
                      radial-gradient(350px 160px at 100% 20%, rgba(229,9,20,.28), transparent 60%);
          opacity:0;
          transition: opacity .25s ease;
          pointer-events:none;
        }
        .card:hover{transform: translateY(-8px); border-color: rgba(124,58,237,.45); box-shadow: 0 26px 80px rgba(0,0,0,.6);} 
        .card:hover .cardGlow{opacity:1;}
        
        @keyframes cardIn{from{opacity:0; transform: translateY(10px)} to{opacity:1; transform: translateY(0)}}

        .posterWrap{position:relative; height: 210px; background: rgba(0,0,0,.18);}
        .poster{
          width:100%; height:100%; object-fit: cover;
          transform: scale(1.0);
          transition: transform .35s ease, filter .35s ease;
          filter: saturate(1.05) contrast(1.05);
        }
        .card:hover .poster{transform: scale(1.08); filter: brightness(1.05) saturate(1.1);} 

        .hdBadge{
          position:absolute;
          top: 12px;
          left: 12px;
          padding: 6px 10px;
          border-radius: 999px;
          background: rgba(0,0,0,.35);
          border: 1px solid rgba(255,255,255,.18);
          backdrop-filter: blur(10px);
          font-weight: 900;
          font-size: 12px;
          color: rgba(255,255,255,.95);
          box-shadow: 0 18px 60px rgba(0,0,0,.35);
        }

        .cardBody{padding: 14px 14px 16px;}
        .cardTitle{
          margin:0;
          font-size: 15.5px;
          line-height:1.3;
          letter-spacing:.2px;
          font-weight: 900;
          min-height: 40px;
        }
        .metaRow{margin-top: 8px; display:flex; align-items:center; justify-content:space-between;}
        .rating{color: rgba(255,255,255,.88); font-weight: 800; font-size: 13px;}
        .star{color: #fbbf24; margin-left:4px;}

        .metaGrid{margin-top: 10px; display:grid; grid-template-columns: 1fr 1fr; gap: 10px;}
        .metaItem{padding: 10px 10px; border-radius: 14px; background: rgba(0,0,0,.12); border: 1px solid rgba(255,255,255,.08);}
        .metaLabel{display:block; font-size: 11.5px; color: rgba(233,238,252,.65); margin-bottom:4px;}
        .metaValue{display:block; font-weight: 900; font-size: 12.5px;}

        .tagRow{display:flex; gap:8px; flex-wrap:wrap; margin-top: 10px;}
        .tag{padding: 7px 10px; border-radius: 999px; background: rgba(255,255,255,.06); border: 1px solid rgba(255,255,255,.10); color: rgba(255,255,255,.85); font-size: 12px; font-weight: 700;}

        .cardDesc{margin: 10px 0 0; color: var(--muted); line-height:1.55; font-size: 13px; min-height: 62px;}

        .watchBtn{
          margin-top: 12px;
          width: 100%;
          padding: 11px 12px;
          border-radius: 14px;
          border: 1px solid rgba(255,255,255,.14);
          background: linear-gradient(135deg, rgba(229,9,20,.95), rgba(124,58,237,.85));
          color:#fff;
          font-weight: 900;
          cursor:pointer;
          transition: transform .18s ease, filter .2s ease, box-shadow .25s ease;
          box-shadow: 0 18px 60px rgba(229,9,20,.14);
        }
        .watchBtn:hover{transform: translateY(-2px); filter: brightness(1.06);} 
        .watchBtn:active{transform: translateY(0px);} 
      `}</style>
    </article>
  );
};

export default MovieCard;


