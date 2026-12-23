import React, { useState, useEffect } from 'react';
import {
  calculateIts,
  getApprovalLevel,
  ormMatrixCategories,
  specialFactorsConfig,
  OrmRiskTier,
  ApprovalRank
} from '../data/ormConfig';
// @ts-ignore
import html2pdf from 'html2pdf.js';

interface FuelLog {
  zuluTime: string;
  fuel: number;
  elapsedMins: number;
}

interface MissionFolderProps {
  missionLogs: { [key: string]: string };
  fuelInit: string;
  fuelCurrent: string;
  fuelLogs: FuelLog[];
  engOnTotal: { hrs: number; mins: number; totalMins: number } | null;
  flightTotal: { hrs: number; mins: number; totalMins: number } | null;
}

interface CrewOpRow {
  trig: string;
  funcao: string;
  inicio1: string;
  fim1: string;
  inicio2: string;
  fim2: string;
  total: string;
}

interface CrewUniRow {
  trig: string;
  autoTo: boolean;
  autoLand: boolean;
  att: string | number;
  hoto: boolean;
  isr: boolean;
  lidar: boolean;
  gsTo: string;
  gsLand: string;
}

export default function MissionFolder({
  missionLogs,
  fuelInit,
  fuelCurrent,
  fuelLogs,
  engOnTotal,
  flightTotal
}: MissionFolderProps) {
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);

  // General Info State
  const [general, setGeneral] = useState(() => {
    const saved = localStorage.getItem('mf_general');
    return saved ? JSON.parse(saved) : {
      re: '',
      missionName: '',
      folderNum: 'OP261001',
      logbook: '',
      mgoQuali: '',
      date: new Date().toISOString().split('T')[0],
      ac: '',
      tailNo: '',
      airtask: '',
      flightNo: '',
      cs: '',
      iff: '',
      from: '',
      to: '',
      alts: '',
      initAlt: '',
      qnh: '',
      mbarOffset: '',
      iat: '',
      rpmM: '',
      idle: '',
      thrMin: '',
      etd: '',
      eta: '',
      ete: '',
      atr: '',
      towerTo: '',
      towerLand: '',
      hoToStart: '',
      hoToEnd: '',
      onstationStart: '',
      onstationEnd: '',
      mcSignature: '',
      ormSignature: '',
      crewCount: ''
    };
  });

  // Dynamic Crew tables
  const [crewOp, setCrewOp] = useState<CrewOpRow[]>(() => {
    const saved = localStorage.getItem('mf_crew_op');
    return saved ? JSON.parse(saved) : [
      { trig: '', funcao: 'MC', inicio1: '', fim1: '', inicio2: '', fim2: '', total: '' },
      { trig: '', funcao: 'PRI', inicio1: '', fim1: '', inicio2: '', fim2: '', total: '' },
      { trig: '', funcao: 'PRE', inicio1: '', fim1: '', inicio2: '', fim2: '', total: '' },
      { trig: '', funcao: 'OS', inicio1: '', fim1: '', inicio2: '', fim2: '', total: '' }
    ];
  });

  const [crewUni, setCrewUni] = useState<CrewUniRow[]>(() => {
    const saved = localStorage.getItem('mf_crew_uni');
    return saved ? JSON.parse(saved) : [
      { trig: '', autoTo: false, autoLand: false, att: '', hoto: false, isr: false, lidar: false, gsTo: '', gsLand: '' }
    ];
  });

  // Briefings
  const [briefings, setBriefings] = useState(() => {
    const saved = localStorage.getItem('mf_briefings');
    return saved ? JSON.parse(saved) : {
      considerations: '',
      safety: '',
      to: '',
      land: '',
      meat: '',
      others: ''
    };
  });

  // ORM State (OP261001)
  const [ormSelections, setOrmSelections] = useState<{ [rowId: string]: OrmRiskTier }>(() => {
    const saved = localStorage.getItem('mf_orm_selections_v2');
    return saved ? JSON.parse(saved) : {};
  });

  // Special Factors State (OP261001)
  const [specialFactors, setSpecialFactors] = useState<{ [id: string]: 'coa' | 'doa' | 'tgen' }>(() => {
    const saved = localStorage.getItem('mf_special_factors');
    return saved ? JSON.parse(saved) : {};
  });

  // ITS State
  const [itsInput, setItsInput] = useState(() => {
    const saved = localStorage.getItem('mf_its_input');
    return saved ? JSON.parse(saved) : { temp: '', humidity: '' };
  });

  // XWind State
  const [xwindInput, setXwindInput] = useState(() => {
    const saved = localStorage.getItem('mf_xwind_input');
    return saved ? JSON.parse(saved) : { rwy: '', windDir: '', windSpeed: '', gust: '', halfGust: false };
  });

  // Sync general values on changes
  useEffect(() => {
    localStorage.setItem('mf_general', JSON.stringify(general));
  }, [general]);

  useEffect(() => {
    localStorage.setItem('mf_crew_op', JSON.stringify(crewOp));
  }, [crewOp]);

  useEffect(() => {
    localStorage.setItem('mf_crew_uni', JSON.stringify(crewUni));
  }, [crewUni]);

  useEffect(() => {
    localStorage.setItem('mf_briefings', JSON.stringify(briefings));
  }, [briefings]);

  useEffect(() => {
    localStorage.setItem('mf_orm_selections_v2', JSON.stringify(ormSelections));
  }, [ormSelections]);

  useEffect(() => {
    localStorage.setItem('mf_special_factors', JSON.stringify(specialFactors));
  }, [specialFactors]);

  useEffect(() => {
    localStorage.setItem('mf_its_input', JSON.stringify(itsInput));
  }, [itsInput]);

  useEffect(() => {
    localStorage.setItem('mf_xwind_input', JSON.stringify(xwindInput));
  }, [xwindInput]);

  // Sync from parent state (missionLogs, fuel, etc.)
  useEffect(() => {
    setGeneral((prev: any) => ({
      ...prev,
      eOn: missionLogs['eng-on'] || prev.eOn || '',
      atd: missionLogs['atd'] || prev.atd || '',
      ata: missionLogs['ata'] || prev.ata || '',
      eOff: missionLogs['eng-off'] || prev.eOff || '',
      indFuel: fuelInit || prev.indFuel || ''
    }));
  }, [missionLogs, fuelInit]);

  // Calculations
  const formatTimeDiff = (diff: { hrs: number; mins: number } | null) => {
    if (!diff) return '';
    return `${diff.hrs.toString().padStart(2, '0')}:${diff.mins.toString().padStart(2, '0')}`;
  };

  const computedEOn = general.eOn || missionLogs['eng-on'] || '';
  const computedATD = general.atd || missionLogs['atd'] || '';
  const computedATA = general.ata || missionLogs['ata'] || '';
  const computedEOff = general.eOff || missionLogs['eng-off'] || '';

  const parseTime = (timeStr: string) => {
    if (!timeStr) return null;
    const clean = timeStr.replace(/[^0-9]/g, '');
    if (clean.length === 4) {
      const hrs = parseInt(clean.substring(0, 2));
      const mins = parseInt(clean.substring(2, 4));
      if (hrs >= 0 && hrs < 24 && mins >= 0 && mins < 60) {
        return { hrs, mins };
      }
    }
    if (timeStr.includes(':')) {
      const parts = timeStr.split(':');
      if (parts.length >= 2) {
        const hrs = parseInt(parts[0]);
        const mins = parseInt(parts[1]);
        if (!isNaN(hrs) && !isNaN(mins) && hrs >= 0 && hrs < 24 && mins >= 0 && mins < 60) {
          return { hrs, mins };
        }
      }
    }
    return null;
  };

  const calculateHoursTotal = (start: string, end: string) => {
    const t1 = parseTime(start);
    const t2 = parseTime(end);
    if (!t1 || !t2) return null;
    let diffMins = (t2.hrs * 60 + t2.mins) - (t1.hrs * 60 + t1.mins);
    if (diffMins < 0) diffMins += 24 * 60; // Crosses midnight
    const hrs = Math.floor(diffMins / 60);
    const mins = Math.round(diffMins % 60);
    return { hrs, mins, totalMins: diffMins };
  };

  const calculateRowTotal = (row: CrewOpRow) => {
    let totalMins = 0;
    if (row.inicio1 && row.fim1) {
      const diff1 = calculateHoursTotal(row.inicio1, row.fim1);
      if (diff1) totalMins += diff1.totalMins;
    }
    if (row.inicio2 && row.fim2) {
      const diff2 = calculateHoursTotal(row.inicio2, row.fim2);
      if (diff2) totalMins += diff2.totalMins;
    }
    if (totalMins === 0) return '';
    const hrs = Math.floor(totalMins / 60);
    const mins = Math.round(totalMins % 60);
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  };

  const computedETotal = formatTimeDiff(calculateHoursTotal(computedEOn, computedEOff)) || formatTimeDiff(engOnTotal);
  const computedATE = formatTimeDiff(calculateHoursTotal(computedATD, computedATA)) || formatTimeDiff(flightTotal);

  // Auto-calculated ITS
  const itsResult = calculateIts(parseFloat(itsInput.temp), parseFloat(itsInput.humidity));

  // Determine ITS ORM score (OP261001: C = Low 3, D = High 5)
  useEffect(() => {
    if (itsResult.zone) {
      setOrmSelections(prev => {
        const next = { ...prev };
        if (itsResult.zone === 'CAUTION') {
          next['its'] = 'low';
        } else if (itsResult.zone === 'DANGER') {
          next['its'] = 'high';
        } else {
          delete next['its'];
        }
        return next;
      });
    }
  }, [itsResult.zone]);

  // Auto-calculated Crosswind
  const calculateCrosswindValue = () => {
    const rwyRaw = parseFloat(xwindInput.rwy);
    const windDir = parseFloat(xwindInput.windDir);
    const windSpeed = parseFloat(xwindInput.windSpeed) || 0;
    const gust = parseFloat(xwindInput.gust) || 0;

    if (isNaN(rwyRaw) || isNaN(windDir)) return null;

    let rwyAngle = rwyRaw;
    if (rwyRaw <= 36) {
      rwyAngle = rwyRaw * 10;
    }

    let effectiveWind = windSpeed;
    if (gust > windSpeed) {
      const gustFactor = gust - windSpeed;
      effectiveWind = windSpeed + (xwindInput.halfGust ? 0.5 : 1.0) * gustFactor;
    }

    const angleDiff = Math.abs(windDir - rwyAngle);
    const angleRad = (angleDiff * Math.PI) / 180;
    const crosswind = effectiveWind * Math.abs(Math.sin(angleRad));

    return Math.round(crosswind * 10) / 10;
  };

  const xwindResult = calculateCrosswindValue();

  // OP261001 Xwind: >= 5kts (Low 3) / >= 7kts (Med 4) / >= 9kts (High 5) / >= 10kts aircraft limit (Extreme TGEN CA)
  useEffect(() => {
    if (xwindResult !== null) {
      setOrmSelections(prev => {
        const next = { ...prev };
        if (xwindResult >= 10) {
          next['xwind'] = 'extreme';
        } else if (xwindResult >= 9) {
          next['xwind'] = 'high';
        } else if (xwindResult >= 7) {
          next['xwind'] = 'med';
        } else if (xwindResult >= 5) {
          next['xwind'] = 'low';
        } else {
          delete next['xwind'];
        }
        return next;
      });
    }
  }, [xwindResult]);

  useEffect(() => {
    if (isGeneratingPdf) {
      setTimeout(() => {
        const element = document.querySelector('.print-mission-folder');
        if (element) {
          // Sync checkbox/radio states
          element.querySelectorAll('input[type="checkbox"], input[type="radio"]').forEach((input: any) => {
            if (input.checked) {
              input.setAttribute('checked', 'true');
            } else {
              input.removeAttribute('checked');
            }
          });

          // Replace text/date inputs with spans for perfect PDF rendering
          element.querySelectorAll('input:not([type="checkbox"]):not([type="radio"])').forEach((input: any) => {
            const span = document.createElement('span');
            span.textContent = input.value;
            span.className = input.className;
            span.style.cssText = input.style.cssText;
            span.style.color = 'black';
            span.style.fontWeight = 'bold';
            span.style.display = 'inline-block';
            span.style.fontSize = '0.9em';
            input.parentNode.replaceChild(span, input);
          });

          // Replace textareas with divs
          element.querySelectorAll('textarea').forEach((textarea: any) => {
            const div = document.createElement('div');
            div.textContent = textarea.value;
            div.className = textarea.className;
            div.style.cssText = textarea.style.cssText;
            div.style.whiteSpace = 'pre-wrap';
            div.style.color = 'black';
            div.style.minHeight = textarea.style.height || '50px';
            textarea.parentNode.replaceChild(div, textarea);
          });

          // Replace selects with spans
          element.querySelectorAll('select').forEach((select: any) => {
            const span = document.createElement('span');
            span.textContent = select.options[select.selectedIndex]?.text || '';
            span.className = select.className;
            span.style.cssText = select.style.cssText;
            span.style.color = 'black';
            span.style.fontWeight = 'bold';
            select.parentNode.replaceChild(span, select);
          });

          const opt = {
            margin:       0,
            filename:     `Mission_Folder_${general.folderNum || 'OP'}_${general.date || ''}.pdf`,
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { 
              scale: 2, 
              useCORS: true,
              logging: false
            },
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' },
            pagebreak:    { mode: 'css' }
          };
          html2pdf().from(element).set(opt).toPdf().get('pdf').then((pdf: any) => {
            pdf.setProperties({ title: 'Esq991 Mission Folder', author: 'Fabio Santos' });
          }).save().then(() => {
            setIsGeneratingPdf(false);
          }).catch(() => {
            setIsGeneratingPdf(false);
          });
        } else {
          setIsGeneratingPdf(false);
        }
      }, 300);
    }
  }, [isGeneratingPdf]);

  // ORM calculation (OP261001)
  const getRowScore = (rowId: string, low?: number, med?: number, high?: number): number => {
    const sel = ormSelections[rowId];
    if (sel === 'low' && low !== undefined) return low;
    if (sel === 'med' && med !== undefined) return med;
    if (sel === 'high' && high !== undefined) return high;
    return 0;
  };

  const getCategorySubtotal = (catId: string): number => {
    const cat = ormMatrixCategories.find(c => c.id === catId);
    if (!cat) return 0;
    return cat.rows.reduce((sum, r) => sum + getRowScore(r.id, r.low, r.med, r.high), 0);
  };

  const ormScore = ormMatrixCategories.reduce((sum, cat) => sum + getCategorySubtotal(cat.id), 0);
  const extremeCount = Object.values(ormSelections).filter(v => v === 'extreme').length;
  const hasExtreme = extremeCount > 0;

  const minSpecialRank: ApprovalRank = Object.values(specialFactors).reduce<ApprovalRank>((maxRank, val) => {
    const r: ApprovalRank = val === 'tgen' ? 5 : val === 'doa' ? 4 : val === 'coa' ? 3 : 0;
    return (r > maxRank ? r : maxRank) as ApprovalRank;
  }, 0);

  const approval = getApprovalLevel(ormScore, hasExtreme, minSpecialRank);

  // Select ORM Tier cell (toggle off if clicking the same tier)
  const selectOrmTier = (rowId: string, tier: OrmRiskTier, isAuto?: boolean) => {
    if (isAuto) return;
    setOrmSelections(prev => {
      const next = { ...prev };
      if (next[rowId] === tier) {
        delete next[rowId];
      } else {
        next[rowId] = tier;
      }
      return next;
    });
  };

  // Select Special Factor tier
  const selectSpecialFactor = (id: string, tier: 'coa' | 'doa' | 'tgen') => {
    setSpecialFactors(prev => {
      const next = { ...prev };
      if (next[id] === tier) {
        delete next[id];
      } else {
        next[id] = tier;
      }
      return next;
    });
  };

  // Dynamic row managers
  const addCrewOpRow = () => {
    setCrewOp([...crewOp, { trig: '', funcao: '', inicio1: '', fim1: '', inicio2: '', fim2: '', total: '' }]);
  };
  const removeCrewOpRow = (index: number) => {
    const next = [...crewOp];
    next.splice(index, 1);
    setCrewOp(next);
  };

  const addCrewUniRow = () => {
    setCrewUni([...crewUni, { trig: '', autoTo: false, autoLand: false, att: '', hoto: false, isr: false, lidar: false, gsTo: '', gsLand: '' }]);
  };
  const removeCrewUniRow = (index: number) => {
    const next = [...crewUni];
    next.splice(index, 1);
    setCrewUni(next);
  };

  const handlePrint = () => {
    setIsGeneratingPdf(true);
  };

  const mapFuelToY = (f: number) => 220 - (f / 16) * 200;
  const mapTimeToX = (h: number) => 40 + (h / 15) * 400;

  const uniqueCrewCount = new Set(
    crewOp.map(c => c.trig.trim().toUpperCase()).filter(t => t !== '')
  ).size;

  const initialFuel = parseFloat(fuelInit || general.indFuel) || 16;

  return (
    <div className="mission-folder-container" style={{ padding: '20px 0' }}>
      {/* UI Controls */}
      <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', padding: '15px', backgroundColor: 'var(--card-bg)', borderRadius: '8px', border: '1px solid var(--border-color)' }}>
        <div>
          <h3 style={{ margin: 0, color: 'var(--primary-color)' }}>Mission Folder Interativo (ZULU Time)</h3>
          <span style={{ fontSize: '0.85em', opacity: 0.8 }}>Preencha os campos abaixo e clique em Gerar PDF para transferir o documento.</span>
        </div>
        <button 
          onClick={handlePrint}
          disabled={isGeneratingPdf}
          style={{ padding: '10px 20px', backgroundColor: isGeneratingPdf ? '#aaa' : 'var(--primary-color)', color: 'white', border: 'none', borderRadius: '4px', cursor: isGeneratingPdf ? 'not-allowed' : 'pointer', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          {isGeneratingPdf ? '⏳ A Gerar PDF...' : '📄 Gerar PDF (Download)'}
        </button>
      </div>

      <div className={`print-mission-folder ${isGeneratingPdf ? 'is-generating-pdf' : ''}`}>
        {/* PAGE 1 */}
        <div className="print-page page-1">
          <div className="mf-header">
            <div className="header-left">
              <div>RE: <input type="text" value={general.re} onChange={e => setGeneral({...general, re: e.target.value})} /></div>
              <div>Mission: <input type="text" value={general.missionName} onChange={e => setGeneral({...general, missionName: e.target.value})} /></div>
            </div>
            <div className="header-center">
              <h2 style={{ color: '#d32f2f', margin: 0, fontSize: '1.2em', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}>
                Mission Folder - 
                <input 
                  type="text" 
                  value={general.folderNum} 
                  onChange={e => setGeneral({...general, folderNum: e.target.value})} 
                  style={{ color: '#d32f2f', border: 'none', borderBottom: '1px dashed #d32f2f', width: '90px', padding: 0, fontSize: 'inherit', fontWeight: 'bold', textAlign: 'center' }} 
                />
              </h2>
              <span className="subtitle">991SQN MISSION FOLDER</span>
            </div>
            <div className="header-right">
              <div>LOGBOOK: <input type="text" value={general.logbook} onChange={e => setGeneral({...general, logbook: e.target.value})} /></div>
              <div>MGO / Quali.: <input type="text" value={general.mgoQuali} onChange={e => setGeneral({...general, mgoQuali: e.target.value})} /></div>
            </div>
          </div>

          <div className="grid-inputs-container">
            <div className="input-row">
              <div className="col">DATE: <input type="date" value={general.date} onChange={e => setGeneral({...general, date: e.target.value})} /></div>
              <div className="col">A/C: <input type="text" value={general.ac} onChange={e => setGeneral({...general, ac: e.target.value})} /></div>
              <div className="col">TAIL Nº: <input type="text" value={general.tailNo} onChange={e => setGeneral({...general, tailNo: e.target.value})} /></div>
              <div className="col">AIRTASK: <input type="text" value={general.airtask} onChange={e => setGeneral({...general, airtask: e.target.value})} /></div>
              <div className="col">FLIGHT Nº: <input type="text" value={general.flightNo} onChange={e => setGeneral({...general, flightNo: e.target.value})} /></div>
            </div>
            <div className="input-row">
              <div className="col">C/S: <input type="text" value={general.cs} onChange={e => setGeneral({...general, cs: e.target.value})} /></div>
              <div className="col">IFF: <input type="text" value={general.iff} onChange={e => setGeneral({...general, iff: e.target.value})} /></div>
              <div className="col">FROM: <input type="text" value={general.from} onChange={e => setGeneral({...general, from: e.target.value})} /></div>
              <div className="col">TO: <input type="text" value={general.to} onChange={e => setGeneral({...general, to: e.target.value})} /></div>
              <div className="col">ALTs: <input type="text" value={general.alts} onChange={e => setGeneral({...general, alts: e.target.value})} /></div>
            </div>
            <div className="input-row">
              <div className="col">IAT (ºC): <input type="text" value={general.iat} onChange={e => setGeneral({...general, iat: e.target.value})} /></div>
              <div className="col">IND FUEL: <input type="text" value={general.indFuel} onChange={e => setGeneral({...general, indFuel: e.target.value})} /></div>
              <div className="col">INIT ALT: <input type="text" value={general.initAlt} onChange={e => setGeneral({...general, initAlt: e.target.value})} /></div>
              <div className="col">QNH (hPa): <input type="text" value={general.qnh} onChange={e => setGeneral({...general, qnh: e.target.value})} /></div>
              <div className="col">[mBar]Offset: <input type="text" value={general.mbarOffset} onChange={e => setGeneral({...general, mbarOffset: e.target.value})} /></div>
            </div>
            <div className="input-row">
              <div className="col">RPM M: <input type="text" value={general.rpmM} onChange={e => setGeneral({...general, rpmM: e.target.value})} /></div>
              <div className="col">IDLE: <input type="text" value={general.idle} onChange={e => setGeneral({...general, idle: e.target.value})} /></div>
              <div className="col">THR MIN %: <input type="text" value={general.thrMin} onChange={e => setGeneral({...general, thrMin: e.target.value})} /></div>
              <div className="col">ETD (Z): <input type="text" placeholder="--:-- Z" value={general.etd} onChange={e => setGeneral({...general, etd: e.target.value})} /></div>
              <div className="col">ETA (Z): <input type="text" placeholder="--:-- Z" value={general.eta} onChange={e => setGeneral({...general, eta: e.target.value})} /></div>
              <div className="col">ETE: <input type="text" placeholder="HH:MM" value={general.ete} onChange={e => setGeneral({...general, ete: e.target.value})} /></div>
            </div>
            <div className="input-row">
              <div className="col">Nº Tripulantes: <input type="number" value={general.crewCount !== undefined && general.crewCount !== '' ? general.crewCount : uniqueCrewCount} onChange={e => setGeneral({...general, crewCount: e.target.value})} /></div>
              <div className="col">ATR: <input type="text" value={general.atr} onChange={e => setGeneral({...general, atr: e.target.value})} /></div>
              <div className="col">ATD (Z): <input type="text" placeholder="--:-- Z" value={computedATD} onChange={e => setGeneral({...general, atd: e.target.value})} /></div>
              <div className="col">ATA (Z): <input type="text" placeholder="--:-- Z" value={computedATA} onChange={e => setGeneral({...general, ata: e.target.value})} /></div>
              <div className="col">ATE: <input type="text" placeholder="HH:MM" readOnly value={computedATE} /></div>
            </div>
            <div className="input-row">
              <div className="col">E/On (Z): <input type="text" placeholder="--:-- Z" value={computedEOn} onChange={e => setGeneral({...general, eOn: e.target.value})} /></div>
              <div className="col">Tower T/O (Z): <input type="text" placeholder="--:-- Z" value={general.towerTo} onChange={e => setGeneral({...general, towerTo: e.target.value})} /></div>
              <div className="col">Tower Land (Z): <input type="text" placeholder="--:-- Z" value={general.towerLand} onChange={e => setGeneral({...general, towerLand: e.target.value})} /></div>
              <div className="col">E/Off (Z): <input type="text" placeholder="--:-- Z" value={computedEOff} onChange={e => setGeneral({...general, eOff: e.target.value})} /></div>
              <div className="col">E/Total: <input type="text" placeholder="HH:MM" readOnly value={computedETotal} /></div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '20px', marginTop: '15px' }}>
            <div style={{ flex: '1.2' }}>
              <table className="time-shifts-table">
                <tbody>
                  <tr>
                    <td className="bold">HO / TO (Z)</td>
                    <td>➔</td>
                    <td><input type="text" placeholder="--:--" value={general.hoToStart} onChange={e => setGeneral({...general, hoToStart: e.target.value})} /></td>
                    <td style={{ width: '10px', textAlign: 'center' }}>|</td>
                    <td><input type="text" placeholder="--:--" value={general.hoToEnd} onChange={e => setGeneral({...general, hoToEnd: e.target.value})} /></td>
                  </tr>
                  <tr>
                    <td className="bold">ONSTATION / OFFSTATION (Z)</td>
                    <td>➔</td>
                    <td><input type="text" placeholder="--:--" value={general.onstationStart} onChange={e => setGeneral({...general, onstationStart: e.target.value})} /></td>
                    <td style={{ width: '10px', textAlign: 'center' }}>|</td>
                    <td><input type="text" placeholder="--:--" value={general.onstationEnd} onChange={e => setGeneral({...general, onstationEnd: e.target.value})} /></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div style={{ flex: '0.8', border: '1px solid var(--border-color)', padding: '10px', borderRadius: '4px', backgroundColor: approval.bg }}>
              <span style={{ fontSize: '0.75em', fontWeight: 'bold', display: 'block', marginBottom: '5px' }}>ORM MATRIX RESULT:</span>
              <div style={{ fontSize: '1.15em', fontWeight: 'bold', color: approval.color }}>
                {ormScore}{hasExtreme ? ` (+${extremeCount} Extreme)` : ''} - {approval.level}
              </div>
            </div>
          </div>

          {/* SVG Endurance Chart */}
          <div className="endurance-chart-container" style={{ marginTop: '20px', border: '1px solid var(--border-color)', padding: '10px', borderRadius: '4px', position: 'relative' }}>
            <h4 style={{ margin: '0 0 5px 0', fontSize: '0.85em', textAlign: 'center' }}>ENDURANCE REFERENCE CHART & ACTIVE FLIGHT BURN</h4>
            <svg viewBox="0 0 480 250" style={{ width: '100%', height: 'auto', backgroundColor: '#fcfcfc' }}>
              {Array.from({ length: 9 }).map((_, i) => {
                const f = i * 2;
                const y = mapFuelToY(f);
                return (
                  <g key={`y-${i}`}>
                    <line x1="40" y1={y} x2="440" y2={y} stroke="#e0e0e0" strokeWidth="0.5" />
                    <text x="35" y={y + 3} fontSize="7" textAnchor="end" fontFamily="monospace">{f.toFixed(1)}L</text>
                  </g>
                );
              })}
              {Array.from({ length: 16 }).map((_, i) => {
                const x = mapTimeToX(i);
                return (
                  <g key={`x-${i}`}>
                    <line x1={x} y1="20" x2={x} y2="220" stroke="#e0e0e0" strokeWidth="0.5" />
                    <text x={x} y="230" fontSize="7" textAnchor="middle" fontFamily="monospace">{i}h</text>
                  </g>
                );
              })}

              <line x1="40" y1={mapFuelToY(2.5)} x2="440" y2={mapFuelToY(2.5)} stroke="#d32f2f" strokeWidth="1.5" strokeDasharray="3,3" />
              <text x="445" y={mapFuelToY(2.5) + 3} fontSize="7" fill="#d32f2f" fontWeight="bold">BINGO 2.5L</text>

              <line x1={mapTimeToX(0)} y1={mapFuelToY(initialFuel)} x2={mapTimeToX(initialFuel)} y2={mapFuelToY(0)} stroke="#1976d2" strokeWidth="1" />
              <text x={mapTimeToX(initialFuel * 0.75)} y={mapFuelToY(initialFuel * 0.25) - 5} fontSize="6" fill="#1976d2">1 L/H</text>

              <line x1={mapTimeToX(0)} y1={mapFuelToY(initialFuel)} x2={mapTimeToX(initialFuel / 1.25)} y2={mapFuelToY(0)} stroke="#388e3c" strokeWidth="1" />
              <text x={mapTimeToX(initialFuel / 1.25 * 0.75)} y={mapFuelToY(initialFuel * 0.25) - 5} fontSize="6" fill="#388e3c">1.25 L/H</text>

              <line x1={mapTimeToX(0)} y1={mapFuelToY(initialFuel)} x2={mapTimeToX(initialFuel / 1.5)} y2={mapFuelToY(0)} stroke="#fbc02d" strokeWidth="1" />
              <text x={mapTimeToX(initialFuel / 1.5 * 0.75)} y={mapFuelToY(initialFuel * 0.25) - 5} fontSize="6" fill="#fbc02d">1.5 L/H</text>

              <line x1={mapTimeToX(0)} y1={mapFuelToY(initialFuel)} x2={mapTimeToX(initialFuel / 2)} y2={mapFuelToY(0)} stroke="#d32f2f" strokeWidth="1" />
              <text x={mapTimeToX(initialFuel / 2 * 0.75)} y={mapFuelToY(initialFuel * 0.25) - 5} fontSize="6" fill="#d32f2f">2 L/H</text>

              {fuelLogs && fuelLogs.length > 0 && (
                <>
                  <path
                    d={fuelLogs.map((log, i) => {
                      const diff = calculateHoursTotal(computedEOn, log.zuluTime);
                      const elapsedMins = diff !== null ? diff.totalMins : log.elapsedMins;
                      const x = mapTimeToX(elapsedMins / 60);
                      const y = mapFuelToY(log.fuel);
                      return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
                    }).join(' ')}
                    fill="none"
                    stroke="#8e24aa"
                    strokeWidth="2"
                  />
                  {fuelLogs.map((log, i) => {
                    const diff = calculateHoursTotal(computedEOn, log.zuluTime);
                    const elapsedMins = diff !== null ? diff.totalMins : log.elapsedMins;
                    const x = mapTimeToX(elapsedMins / 60);
                    const y = mapFuelToY(log.fuel);
                    return (
                      <g key={i}>
                        <circle cx={x} cy={y} r="3.5" fill="#8e24aa" />
                        <text x={x + 5} y={y - 5} fontSize="6" fontWeight="bold" fill="#8e24aa">
                          {log.fuel.toFixed(1)}L ({log.zuluTime}Z)
                        </text>
                      </g>
                    );
                  })}
                </>
              )}
            </svg>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px', borderTop: '1px solid #ccc', paddingTop: '10px' }}>
            <div></div>
            <div className="bold" style={{ borderBottom: '1px solid black', width: '150px', textAlign: 'center', fontSize: '0.9em' }}>
              MC: <input type="text" placeholder="Assinatura" style={{ border: 'none', width: '120px', padding: 0, textAlign: 'center' }} value={general.mcSignature} onChange={e => setGeneral({...general, mcSignature: e.target.value})} />
            </div>
            <div style={{ fontSize: '0.7em', opacity: 0.7 }}>MP 6/42</div>
          </div>
        </div>

        {/* PAGE 2 */}
        <div className="print-page page-2">
          <h3 style={{ borderBottom: '2px solid black', paddingBottom: '5px' }}>Operações</h3>
          <table className="crew-table operations-grid">
            <thead>
              <tr>
                <th style={{ width: '80px' }}>TRIG</th>
                <th style={{ width: '120px' }}>Função</th>
                <th>Início (Z)</th>
                <th>Fim (Z)</th>
                <th>Início (Z)</th>
                <th>Fim (Z)</th>
                <th style={{ width: '80px' }}>Total</th>
                <th className="no-print" style={{ width: '50px' }}>Ação</th>
              </tr>
            </thead>
            <tbody>
              {crewOp.map((row, idx) => (
                <tr key={idx}>
                  <td>
                    <input 
                      type="text" 
                      value={row.trig} 
                      onChange={e => {
                        const next = [...crewOp];
                        next[idx].trig = e.target.value.toUpperCase();
                        setCrewOp(next);
                      }} 
                    />
                  </td>
                  <td>
                    <input 
                      type="text" 
                      list="crew-functions" 
                      value={row.funcao}
                      placeholder="Função"
                      onChange={e => {
                        const next = [...crewOp];
                        next[idx].funcao = e.target.value.toUpperCase();
                        setCrewOp(next);
                      }} 
                    />
                    <datalist id="crew-functions">
                      <option value="MC" />
                      <option value="PRI" />
                      <option value="PRE" />
                      <option value="OS" />
                      <option value="TRIP" />
                      <option value="PRI-I" />
                      <option value="PRI-A" />
                      <option value="PRE-I" />
                      <option value="PRE-A" />
                    </datalist>
                  </td>
                  <td>
                    <input 
                      type="text" 
                      placeholder="--:--" 
                      value={row.inicio1} 
                      onChange={e => {
                        const next = [...crewOp];
                        next[idx].inicio1 = e.target.value;
                        setCrewOp(next);
                      }} 
                    />
                  </td>
                  <td>
                    <input 
                      type="text" 
                      placeholder="--:--" 
                      value={row.fim1} 
                      onChange={e => {
                        const next = [...crewOp];
                        next[idx].fim1 = e.target.value;
                        setCrewOp(next);
                      }} 
                    />
                  </td>
                  <td>
                    <input 
                      type="text" 
                      placeholder="--:--" 
                      value={row.inicio2} 
                      onChange={e => {
                        const next = [...crewOp];
                        next[idx].inicio2 = e.target.value;
                        setCrewOp(next);
                      }} 
                    />
                  </td>
                  <td>
                    <input 
                      type="text" 
                      placeholder="--:--" 
                      value={row.fim2} 
                      onChange={e => {
                        const next = [...crewOp];
                        next[idx].fim2 = e.target.value;
                        setCrewOp(next);
                      }} 
                    />
                  </td>
                  <td>
                    <input 
                      type="text" 
                      placeholder="HH:MM" 
                      readOnly
                      value={calculateRowTotal(row)} 
                      style={{ textAlign: 'center', fontWeight: 'bold' }}
                    />
                  </td>
                  <td className="no-print">
                    <button onClick={() => removeCrewOpRow(idx)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>❌</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="no-print" onClick={addCrewOpRow} style={{ padding: '5px 10px', marginTop: '5px', cursor: 'pointer' }}>➕ Adicionar Tripulante</button>

          <h3 style={{ borderBottom: '2px solid black', paddingBottom: '5px', marginTop: '40px' }}>Uniformização</h3>
          <table className="crew-table uniformity-grid">
            <thead>
              <tr>
                <th style={{ width: '80px' }}>TRIG</th>
                <th>Auto-T/O</th>
                <th>Auto Land</th>
                <th>ATT</th>
                <th>HO/TO</th>
                <th>ISR</th>
                <th>LIDAR</th>
                <th>GS T/O</th>
                <th>GS Land</th>
                <th className="no-print" style={{ width: '50px' }}>Ação</th>
              </tr>
            </thead>
            <tbody>
              {crewUni.map((row, idx) => (
                <tr key={idx}>
                  <td>
                    <input 
                      type="text" 
                      value={row.trig} 
                      onChange={e => {
                        const next = [...crewUni];
                        next[idx].trig = e.target.value.toUpperCase();
                        setCrewUni(next);
                      }} 
                    />
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <input 
                      type="checkbox" 
                      checked={row.autoTo} 
                      onChange={e => {
                        const next = [...crewUni];
                        next[idx].autoTo = e.target.checked;
                        setCrewUni(next);
                      }} 
                    />
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <input 
                      type="checkbox" 
                      checked={row.autoLand} 
                      onChange={e => {
                        const next = [...crewUni];
                        next[idx].autoLand = e.target.checked;
                        setCrewUni(next);
                      }} 
                    />
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <input 
                      type="number" 
                      min="0"
                      value={row.att} 
                      onChange={e => {
                        const next = [...crewUni];
                        next[idx].att = e.target.value;
                        setCrewUni(next);
                      }} 
                      style={{ width: '50px', border: '1px solid #ccc', borderRadius: '3px', textAlign: 'center', fontWeight: 'bold' }}
                    />
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <input 
                      type="checkbox" 
                      checked={row.hoto} 
                      onChange={e => {
                        const next = [...crewUni];
                        next[idx].hoto = e.target.checked;
                        setCrewUni(next);
                      }} 
                    />
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <input 
                      type="checkbox" 
                      checked={row.isr} 
                      onChange={e => {
                        const next = [...crewUni];
                        next[idx].isr = e.target.checked;
                        setCrewUni(next);
                      }} 
                    />
                  </td>
                  <td style={{ textAlign: 'center' }}>
                    <input 
                      type="checkbox" 
                      checked={row.lidar} 
                      onChange={e => {
                        const next = [...crewUni];
                        next[idx].lidar = e.target.checked;
                        setCrewUni(next);
                      }} 
                    />
                  </td>
                  <td>
                    <input 
                      type="text" 
                      value={row.gsTo} 
                      onChange={e => {
                        const next = [...crewUni];
                        next[idx].gsTo = e.target.value;
                        setCrewUni(next);
                      }} 
                    />
                  </td>
                  <td>
                    <input 
                      type="text" 
                      value={row.gsLand} 
                      onChange={e => {
                        const next = [...crewUni];
                        next[idx].gsLand = e.target.value;
                        setCrewUni(next);
                      }} 
                    />
                  </td>
                  <td className="no-print">
                    <button onClick={() => removeCrewUniRow(idx)} style={{ color: 'red', border: 'none', background: 'none', cursor: 'pointer' }}>❌</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="no-print" onClick={addCrewUniRow} style={{ padding: '5px 10px', marginTop: '5px', cursor: 'pointer' }}>➕ Adicionar Uniformização</button>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', borderTop: '1px solid #ccc', paddingTop: '10px', position: 'absolute', bottom: '10mm', left: '10mm', right: '10mm' }}>
            <div></div>
            <div style={{ fontSize: '0.7em', opacity: 0.7 }}>MP 7/42</div>
          </div>
        </div>

        {/* PAGE 3 */}
        <div className="print-page page-3">
          <h3 className="section-title">Briefing Considerations</h3>
          <textarea 
            className="briefing-textarea"
            placeholder="Insira as considerações de Briefing..."
            value={briefings.considerations}
            onChange={e => setBriefings({...briefings, considerations: e.target.value})}
          />

          <h3 className="section-title" style={{ marginTop: '20px' }}>Debriefing Points</h3>
          <div className="debriefing-box">
            <div className="label">SAFETY</div>
            <textarea value={briefings.safety} onChange={e => setBriefings({...briefings, safety: e.target.value})} />
          </div>
          <div className="debriefing-box">
            <div className="label">T/O</div>
            <textarea value={briefings.to} onChange={e => setBriefings({...briefings, to: e.target.value})} />
          </div>
          <div className="debriefing-box">
            <div className="label">LAND</div>
            <textarea value={briefings.land} onChange={e => setBriefings({...briefings, land: e.target.value})} />
          </div>
          <div className="debriefing-box">
            <div className="label">MEAT</div>
            <textarea value={briefings.meat} onChange={e => setBriefings({...briefings, meat: e.target.value})} />
          </div>
          <div className="debriefing-box">
            <div className="label">OTHERS</div>
            <textarea value={briefings.others} onChange={e => setBriefings({...briefings, others: e.target.value})} />
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', borderTop: '1px solid #ccc', paddingTop: '10px', position: 'absolute', bottom: '10mm', left: '10mm', right: '10mm' }}>
            <div></div>
            <div style={{ fontSize: '0.7em', opacity: 0.7 }}>MP 8/42</div>
          </div>
        </div>

        {/* PAGE 4 */}
        <div className="print-page page-4">
          <div style={{ display: 'flex', gap: '15px' }}>
            {/* ORM MATRIX TABLE (OP261001) */}
            <div style={{ flex: '1.55' }}>
              <h3 style={{ margin: '0 0 6px 0', borderBottom: '2px solid black', fontSize: '1em' }}>
                OPERATIONAL RISK MANAGEMENT (OP261001)
              </h3>

              <table className="orm-grid-styled-table" style={{ fontSize: '0.74em', marginTop: '4px' }}>
                <thead>
                  <tr>
                    <th style={{ backgroundColor: '#ffffff', color: '#000', textAlign: 'center', fontWeight: 'bold' }}>Risk Levels</th>
                    <th style={{ backgroundColor: '#00b050', color: '#000', textAlign: 'center', width: '44px' }}>Low</th>
                    <th style={{ backgroundColor: '#ffff00', color: '#000', textAlign: 'center', width: '44px' }}>Med</th>
                    <th style={{ backgroundColor: '#ffc000', color: '#000', textAlign: 'center', width: '44px' }}>High</th>
                    <th style={{ backgroundColor: '#ff0000', color: '#000', textAlign: 'center', width: '62px' }}>Extreme</th>
                    <th style={{ backgroundColor: '#eceff1', color: '#000', textAlign: 'center', width: '48px' }}>Soma</th>
                  </tr>
                </thead>
                <tbody>
                  {ormMatrixCategories.map(cat => {
                    const catSubtotal = getCategorySubtotal(cat.id);
                    return (
                      <React.Fragment key={cat.id}>
                        <tr>
                          <td colSpan={5} style={{ backgroundColor: '#cfd8dc', color: '#000', fontWeight: 'bold', padding: '3px 6px' }}>
                            {cat.title}
                          </td>
                          <td className="center bold" style={{ backgroundColor: '#eceff1', color: '#000' }}>
                            {catSubtotal}
                          </td>
                        </tr>
                        {cat.rows.map(row => {
                          const sel = ormSelections[row.id];
                          const rowScore = getRowScore(row.id, row.low, row.med, row.high);
                          const isAuto = !!row.autoCalculated;
                          return (
                            <tr key={row.id}>
                              <td style={{ fontWeight: 'bold', padding: '3px 5px', lineHeight: 1.2 }}>{row.label}</td>
                              <td
                                className={`center bold ${row.low !== undefined && !isAuto ? 'clickable' : ''} ${sel === 'low' ? 'selected-cell' : ''}`}
                                style={{ pointerEvents: isAuto ? 'none' : 'auto', opacity: row.low === undefined ? 0.35 : 1 }}
                                onClick={() => row.low !== undefined && selectOrmTier(row.id, 'low', isAuto)}
                              >
                                {row.low !== undefined ? (sel === 'low' ? `✓ ${row.low}` : row.low) : ''}
                              </td>
                              <td
                                className={`center bold ${row.med !== undefined && !isAuto ? 'clickable' : ''} ${sel === 'med' ? 'selected-cell' : ''}`}
                                style={{ pointerEvents: isAuto ? 'none' : 'auto', opacity: row.med === undefined ? 0.35 : 1 }}
                                onClick={() => row.med !== undefined && selectOrmTier(row.id, 'med', isAuto)}
                              >
                                {row.med !== undefined ? (sel === 'med' ? `✓ ${row.med}` : row.med) : ''}
                              </td>
                              <td
                                className={`center bold ${row.high !== undefined && !isAuto ? 'clickable' : ''} ${sel === 'high' ? 'selected-cell' : ''}`}
                                style={{ pointerEvents: isAuto ? 'none' : 'auto', opacity: row.high === undefined ? 0.35 : 1 }}
                                onClick={() => row.high !== undefined && selectOrmTier(row.id, 'high', isAuto)}
                              >
                                {row.high !== undefined ? (sel === 'high' ? `✓ ${row.high}` : row.high) : ''}
                              </td>
                              <td
                                className={`center bold ${row.extreme && !isAuto ? 'clickable' : ''} ${sel === 'extreme' ? 'selected-cell' : ''}`}
                                style={{
                                  pointerEvents: isAuto ? 'none' : 'auto',
                                  opacity: !row.extreme ? 0.35 : 1,
                                  backgroundColor: sel === 'extreme' ? '#ffcdd2' : undefined,
                                  color: sel === 'extreme' ? '#b71c1c' : undefined,
                                  fontSize: '0.88em'
                                }}
                                onClick={() => row.extreme && selectOrmTier(row.id, 'extreme', isAuto)}
                              >
                                {row.extreme ? (sel === 'extreme' ? '✓ TGEN CA' : 'TGEN CA') : ''}
                              </td>
                              <td className="center bold" style={{ color: sel === 'extreme' ? '#c62828' : undefined }}>
                                {sel === 'extreme' ? 'EXT' : (rowScore > 0 ? rowScore : '')}
                              </td>
                            </tr>
                          );
                        })}
                      </React.Fragment>
                    );
                  })}
                  <tr style={{ backgroundColor: '#f5f5f5', fontWeight: 'bold' }}>
                    <td style={{ padding: '4px 6px' }}>MAX SUM Low = 40; Medium = 60; High = 100</td>
                    <td className="center">40</td>
                    <td className="center">60</td>
                    <td className="center">100</td>
                    <td className="center">TGEN CA</td>
                    <td className="center bold" style={{ fontSize: '1.15em', backgroundColor: approval.bg, color: approval.color }}>
                      {ormScore}
                    </td>
                  </tr>
                </tbody>
              </table>

              {/* SPECIAL FACTORS TABLE (OP261001) */}
              <table className="orm-grid-styled-table" style={{ fontSize: '0.72em', marginTop: '8px' }}>
                <thead>
                  <tr>
                    <th style={{ backgroundColor: '#eceff1', color: '#000', textAlign: 'center' }}>Special Factors</th>
                    <th style={{ backgroundColor: '#eceff1', color: '#000', textAlign: 'center', width: '68px' }}>COA</th>
                    <th style={{ backgroundColor: '#eceff1', color: '#000', textAlign: 'center', width: '68px' }}>DOA</th>
                    <th style={{ backgroundColor: '#eceff1', color: '#000', textAlign: 'center', width: '74px' }}>TGEN CA</th>
                  </tr>
                </thead>
                <tbody>
                  {specialFactorsConfig.map(sf => {
                    const sel = specialFactors[sf.id];
                    return (
                      <tr key={sf.id}>
                        <td style={{ padding: '3px 5px' }}>{sf.label}</td>
                        <td
                          className={`center bold ${sf.coa ? 'clickable' : ''} ${sel === 'coa' ? 'selected-cell' : ''}`}
                          style={{ backgroundColor: !sf.coa ? '#cfd8dc' : undefined }}
                          onClick={() => sf.coa && selectSpecialFactor(sf.id, 'coa')}
                        >
                          {sf.coa ? (sel === 'coa' ? `✓ ${sf.coa}` : sf.coa) : ''}
                        </td>
                        <td
                          className={`center bold ${sf.doa ? 'clickable' : ''} ${sel === 'doa' ? 'selected-cell' : ''}`}
                          style={{ backgroundColor: !sf.doa ? '#cfd8dc' : undefined }}
                          onClick={() => sf.doa && selectSpecialFactor(sf.id, 'doa')}
                        >
                          {sf.doa ? (sel === 'doa' ? `✓ ${sf.doa}` : sf.doa) : ''}
                        </td>
                        <td
                          className={`center bold ${sf.tgen ? 'clickable' : ''} ${sel === 'tgen' ? 'selected-cell' : ''}`}
                          style={{ backgroundColor: !sf.tgen ? '#cfd8dc' : undefined }}
                          onClick={() => sf.tgen && selectSpecialFactor(sf.id, 'tgen')}
                        >
                          {sf.tgen ? (sel === 'tgen' ? `✓ ${sf.tgen}` : sf.tgen) : ''}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '10px', fontSize: '0.8em' }}>
                <span style={{ color: '#d32f2f', fontWeight: 'bold' }}>Mission Folder - {general.folderNum || 'OP261001'}</span>
                <div style={{ borderBottom: '1px solid black', minWidth: '220px', textAlign: 'center' }}>
                  Responsible Entity Signature: <input type="text" placeholder="Assinatura" style={{ border: 'none', width: '110px', padding: 0, textAlign: 'center' }} value={general.ormSignature || ''} onChange={e => setGeneral({...general, ormSignature: e.target.value})} />
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN: CALCULATORS & APPROVAL AUTHORITY */}
            <div style={{ flex: '0.75', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div className="its-calculator-box" style={{ border: '1px solid var(--border-color)', padding: '10px', borderRadius: '4px', backgroundColor: 'var(--card-bg)' }}>
                <h4 style={{ margin: '0 0 8px 0', borderBottom: '1px solid var(--border-color)', paddingBottom: '3px', fontSize: '0.9em' }}>ITS Calculator (Stress Térmico)</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '0.82em' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '2px' }}>Temp (ºC):</label>
                    <input 
                      type="number" 
                      value={itsInput.temp} 
                      onChange={e => setItsInput({ ...itsInput, temp: e.target.value })} 
                      style={{ width: '100%', padding: '4px' }} 
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '2px' }}>Humid (%):</label>
                    <input 
                      type="number" 
                      value={itsInput.humidity} 
                      onChange={e => setItsInput({ ...itsInput, humidity: e.target.value })} 
                      style={{ width: '100%', padding: '4px' }} 
                    />
                  </div>
                </div>
                {itsResult.value !== null && (
                  <div style={{ marginTop: '6px', padding: '6px', borderRadius: '4px', backgroundColor: itsResult.zone === 'NORMAL' ? '#e8f5e9' : itsResult.zone === 'CAUTION' ? '#fffde7' : '#ffebee', border: '1px solid #ccc', textAlign: 'center', fontSize: '0.82em' }}>
                    <div style={{ fontWeight: 'bold' }}>ITS: {itsResult.value} — {itsResult.zone}</div>
                    <span style={{ fontSize: '0.8em', opacity: 0.85 }}>(Marcado na matriz ORM)</span>
                  </div>
                )}
              </div>

              {/* ITS REFERENCE RANGES */}
              <div style={{ border: '1px solid var(--border-color)', padding: '8px', borderRadius: '4px', backgroundColor: 'var(--card-bg)', fontSize: '0.73em' }}>
                <h4 style={{ margin: '0 0 4px 0' }}>ITS Zones (OP261001)</h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 4px', backgroundColor: '#e8f5e9', color: 'green', fontWeight: 'bold' }}>
                    <span>NORMAL (ITS &lt; 92)</span>
                    <span>Score 0</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 4px', backgroundColor: '#fffde7', color: '#e65100', fontWeight: 'bold' }}>
                    <span>CAUTION (92-100)</span>
                    <span>Low: 3 (C)</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', padding: '2px 4px', backgroundColor: '#ffebee', color: 'red', fontWeight: 'bold' }}>
                    <span>DANGER (&gt; 100)</span>
                    <span>High: 5 (D)</span>
                  </div>
                </div>
              </div>

              {/* CROSSWIND CALCULATOR */}
              <div className="xwind-calculator-box" style={{ border: '1px solid var(--border-color)', padding: '10px', borderRadius: '4px', backgroundColor: 'var(--card-bg)' }}>
                <h4 style={{ margin: '0 0 8px 0', borderBottom: '1px solid var(--border-color)', paddingBottom: '3px', fontSize: '0.9em' }}>Calculador de Crosswind</h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px', fontSize: '0.8em' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '2px' }}>Pista:</label>
                    <input 
                      type="text" 
                      placeholder="Ex: 35"
                      value={xwindInput.rwy} 
                      onChange={e => setXwindInput({ ...xwindInput, rwy: e.target.value })} 
                      style={{ width: '100%', padding: '4px' }} 
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '2px' }}>Dir Vento (º):</label>
                    <input 
                      type="number" 
                      placeholder="0-360"
                      value={xwindInput.windDir} 
                      onChange={e => setXwindInput({ ...xwindInput, windDir: e.target.value })} 
                      style={{ width: '100%', padding: '4px' }} 
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '2px' }}>Vento (kt):</label>
                    <input 
                      type="number" 
                      placeholder="Ex: 10"
                      value={xwindInput.windSpeed} 
                      onChange={e => setXwindInput({ ...xwindInput, windSpeed: e.target.value })} 
                      style={{ width: '100%', padding: '4px' }} 
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '2px' }}>Rajada (kt):</label>
                    <input 
                      type="number" 
                      placeholder="Ex: 15"
                      value={xwindInput.gust} 
                      onChange={e => setXwindInput({ ...xwindInput, gust: e.target.value })} 
                      style={{ width: '100%', padding: '4px' }} 
                    />
                  </div>
                </div>
                <div style={{ marginTop: '6px', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.78em' }}>
                  <input 
                    type="checkbox" 
                    id="halfGustCheckbox"
                    checked={xwindInput.halfGust} 
                    onChange={e => setXwindInput({ ...xwindInput, halfGust: e.target.checked })} 
                  />
                  <label htmlFor="halfGustCheckbox" style={{ cursor: 'pointer', userSelect: 'none' }}>Só 50% da rajada</label>
                </div>
                {xwindResult !== null && (
                  <div style={{ marginTop: '6px', padding: '6px', borderRadius: '4px', backgroundColor: xwindResult < 5 ? '#e8f5e9' : xwindResult < 7 ? '#fffde7' : xwindResult < 9 ? '#fff3e0' : '#ffebee', border: '1px solid #ccc', textAlign: 'center', fontSize: '0.8em' }}>
                    <div style={{ fontWeight: 'bold' }}>Crosswind: {xwindResult} kt</div>
                    <div style={{ fontWeight: 'bold', color: xwindResult < 5 ? 'green' : xwindResult < 9 ? '#e65100' : 'red' }}>
                      ORM: {xwindResult < 5 ? 'NORMAL' : xwindResult < 7 ? '≥ 5kt (Low 3)' : xwindResult < 9 ? '≥ 7kt (Med 4)' : xwindResult < 10 ? '≥ 9kt (High 5)' : '≥ 10kt (EXTREME)'}
                    </div>
                  </div>
                )}
              </div>

              {/* APPROVAL AUTHORITY TABLE (OP261001) */}
              <div style={{ border: '1px solid var(--border-color)', padding: '8px', borderRadius: '4px', backgroundColor: 'var(--card-bg)', fontSize: '0.76em' }}>
                <h4 style={{ margin: '0 0 6px 0', borderBottom: '1px solid var(--border-color)' }}>Approval Authority</h4>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9em' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#cfd8dc', color: '#000' }}>
                      <th style={{ padding: '4px', textAlign: 'center', backgroundColor: '#cfd8dc', color: '#000' }}>Level</th>
                      <th style={{ padding: '4px', textAlign: 'center', backgroundColor: '#cfd8dc', color: '#000' }}>Approval Authority</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ backgroundColor: approval.rank === 0 ? '#c8e6c9' : '#e8f5e9', color: '#2e7d32', fontWeight: approval.rank === 0 ? 'bold' : 'normal' }}>
                      <td style={{ padding: '4px', textAlign: 'center' }}>0-39</td>
                      <td style={{ padding: '4px' }}>PIC/FL/SOF</td>
                    </tr>
                    <tr style={{ backgroundColor: approval.rank === 1 ? '#fff59d' : '#fffde7', color: '#f57f17', fontWeight: approval.rank === 1 ? 'bold' : 'normal' }}>
                      <td style={{ padding: '4px', textAlign: 'center' }}>40-50</td>
                      <td style={{ padding: '4px' }}>Sqn Commander</td>
                    </tr>
                    <tr style={{ backgroundColor: approval.rank === 2 ? '#ffe0b2' : '#fff3e0', color: '#e65100', fontWeight: approval.rank === 2 ? 'bold' : 'normal' }}>
                      <td style={{ padding: '4px', textAlign: 'center' }}>51-60</td>
                      <td style={{ padding: '4px' }}>OG Commander</td>
                    </tr>
                    <tr style={{ backgroundColor: approval.rank === 3 ? '#ffccbc' : '#fbe9e7', color: '#d84315', fontWeight: approval.rank === 3 ? 'bold' : 'normal' }}>
                      <td style={{ padding: '4px', textAlign: 'center' }}>61-70</td>
                      <td style={{ padding: '4px' }}>AOC Chief (cCOA)</td>
                    </tr>
                    <tr style={{ backgroundColor: approval.rank === 4 ? '#ffcdd2' : '#ffebee', color: '#c62828', fontWeight: approval.rank === 4 ? 'bold' : 'normal' }}>
                      <td style={{ padding: '4px', textAlign: 'center' }}>71-85</td>
                      <td style={{ padding: '4px' }}>AOC Director (DOA)</td>
                    </tr>
                    <tr style={{ backgroundColor: approval.rank === 5 ? '#ef9a9a' : '#ffebee', color: '#b71c1c', fontWeight: approval.rank === 5 ? 'bold' : 'normal' }}>
                      <td style={{ padding: '4px', textAlign: 'center' }}>86-100 / Extreme</td>
                      <td style={{ padding: '4px' }}>Air Commander</td>
                    </tr>
                  </tbody>
                </table>
                <div style={{ marginTop: '8px', padding: '6px', borderRadius: '4px', textAlign: 'center', backgroundColor: approval.bg, color: approval.color, fontWeight: 'bold', border: `1px solid ${approval.color}` }}>
                  ATIVO: {approval.level} ({ormScore}{hasExtreme ? ' + EXT' : ''})
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 'auto', borderTop: '1px solid #ccc', paddingTop: '8px', position: 'absolute', bottom: '8mm', left: '10mm', right: '10mm' }}>
            <div style={{ fontSize: '0.7em', opacity: 0.7 }}>OP261001 – 12 de outubro de 2026 | OGS42N – Mission Folder</div>
            <div style={{ fontSize: '0.7em', opacity: 0.7 }}>MP 9/42</div>
          </div>
        </div>
      </div>
    </div>
  );
}
