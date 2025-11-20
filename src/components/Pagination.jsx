import React from 'react';

export default function Pagination({ page, setPage, totalPages }){
  function prev(){ if(page>1) setPage(page-1); }
  function next(){ if(page<totalPages) setPage(page+1); }

  return (
    <div className="pagination-row">
      <button className="pg-btn" onClick={prev}>◀</button>
      <div className="pg-pages">
        {Array.from({length: totalPages}).map((_,i)=> (
          <button key={i} className={`pg-number ${page===i+1? 'active':''}`} onClick={()=>setPage(i+1)}>{i+1}</button>
        ))}
      </div>
      <button className="pg-btn" onClick={next}>▶</button>
    </div>
  );
}
