
import React, { useEffect, useState } from "react";

const DAYS = ["월", "화", "수", "목", "금"];
const PERIODS = [1,2,3,4,5,6,7];
const STORAGE_KEY = "timetable_single_v1";

function loadInitial() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

function TimetablePage() {
  const [grid,setGrid]=useState({});

  useEffect(()=>{ setGrid(loadInitial()); },[]);

  const save=(g)=>{
    localStorage.setItem(STORAGE_KEY, JSON.stringify(g));
  };

  const setCell=(d,p,v)=>{
    const key=`${d}-${p}`;
    const g={...grid};
    if(v.trim()==="") delete g[key];
    else g[key]=v;
    setGrid(g);
    save(g);
  };

  const getCell=(d,p)=>grid[`${d}-${p}`]||"";

  return (
    <div className="card timetable-card">
      <h2>주간 시간표</h2>
      <p className="card-subtitle">입력한 과목은 매주 자동 반복됩니다.</p>

      <div className="timetable-wrapper">
        <table className="timetable-table">
          <thead>
            <tr>
              <th className="th-period">교시</th>
              {DAYS.map((d,i)=><th key={i}>{d}</th>)}
            </tr>
          </thead>
          <tbody>
            {PERIODS.map((p,pi)=>(
              <tr key={p}>
                <td className="td-period">{p}교시</td>
                {DAYS.map((d,di)=>(
                  <td key={di}>
                    <input
                      className="timetable-input"
                      value={getCell(di,pi)}
                      onChange={(e)=>setCell(di,pi,e.target.value)}
                      placeholder="과목"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="timetable-help">localStorage에 자동 저장됩니다.</p>
    </div>
  );
}

export default TimetablePage;
