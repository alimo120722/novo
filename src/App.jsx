import React, { useState, useEffect, useRef } from 'react';

// LED Component
const LED = ({ color, size = 'small', status = 'none' }) => {
  const [currentColor, setCurrentColor] = useState(color);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    if (size === 'big') {
      if (status === 'emergency') {
        let toggle = false;
        intervalRef.current = setInterval(() => {
          setCurrentColor(toggle ? '#eb1313' : '#5c2828');
          toggle = !toggle;
        }, 250);
      } else if (status === 'blinking') {
        let toggle = false;
        intervalRef.current = setInterval(() => {
          setCurrentColor(toggle ? '#3fe01b' : '#5c2828');
          toggle = !toggle;
        }, 250);
      } else {
        if (status === 'warning') setCurrentColor('#eb1313');
        else if (status === 'caution') setCurrentColor('#ebe72a');
        else if (status === 'ok') setCurrentColor('#3fe01b');
        else if (status === 'always-on') setCurrentColor('#eb1313');
        else setCurrentColor('#5c2828');
      }
    } else {
      setCurrentColor(color);
    }

    return () => intervalRef.current && clearInterval(intervalRef.current);
  }, [status, size, color]);

  const diameter = size === 'big' ? 16 : 10;

  return (
    <div style={{ width: diameter + 4, height: diameter + 4, display: 'flex', justifyContent: 'center', alignItems: 'center', margin: '4px 0' }}>
      <div
        style={{
          width: diameter,
          height: diameter,
          borderRadius: '50%',
          backgroundColor: currentColor,
          border: '1.5px solid #000',
          boxShadow: `0 0 ${size === 'big' ? '8px' : '4px'} ${currentColor}`,
        }}
      />
    </div>
  );
};

// English + Urdu menu
const MENU_ITEMS = [
  { key: 'aidCount', en: 'How Many Need Aid', ur: 'مدد کی ضرورت والے افراد' },
  { key: 'floodLevel', en: 'Level of Flooding', ur: 'سیلاب کی شدت' },
  { key: 'accessDetails', en: 'Access Details', ur: 'راستے کی حالت' },
  { key: 'injuryLevel', en: 'Injury Level', ur: 'چوٹ کی سطح' },
];

// Flood Level Options
const FLOOD_LEVEL_OPTIONS = [
  { key: 'low', en: 'Low (0–1 ft)', ur: 'پاؤں تک' },
  { key: 'medium', en: 'Medium (1–3 ft)', ur: 'گھٹنوں تک / کمر تک' },
  { key: 'severe', en: 'Severe (3+ ft)', ur: 'سینہ تک / اس سے زیادہ' },
];

// Access Details Options
const ACCESS_OPTIONS = [
  { key: 'blockedRoute', en: 'Blocked Route', ur: 'راستہ بند (ملبہ / عمارتیں / درخت)' },
  { key: 'fastCurrents', en: 'Fast Currents', ur: 'تیز بہاؤ' },
  { key: 'shallowWater', en: 'Shallow Water', ur: 'کم گہرا پانی' },
  { key: 'submergedObstacles', en: 'Submerged Obstacles', ur: 'ڈوبی ہوئی رکاوٹیں' },
  { key: 'electricalHazards', en: 'Electrical Hazards', ur: 'بجلی کا خطرہ' },
  { key: 'narrowPassage', en: 'Narrow Passage', ur: 'تنگ راستہ / کشتی نہیں چل سکتی' },
  { key: 'heavyVegetation', en: 'Heavy Vegetation', ur: 'گھنی گھاس یا جھاڑیاں' },
  { key: 'noIssue', en: 'None — No Issue', ur: 'کوئی مسئلہ نہیں' },
];

// Injury Level Options
const INJURY_LEVEL_OPTIONS = [
  { key: 'none', en: 'No Injury', ur: 'زخمی نہیں' },
  { key: 'minor', en: 'Minor Injury', ur: 'ہلکی چوٹ' },
  { key: 'serious', en: 'Serious Injury', ur: 'سنگین چوٹ' },
  { key: 'critical', en: 'Critical Injury', ur: 'نازک حالت' },
  { key: 'medical', en: 'Medical Condition', ur: 'طبی مسئلہ' },
];

// LCD screen component
const LCD = ({
  systemOn,
  mode,
  selectedIndex,
  aidCount,
  floodLevel,
  accessSelections,
  injuryLevel,
  reportOutput,
  transmitting,
  completionStatus,
  allComplete,
  onSubmit,
}) => {
  return (
    <div style={{ flex: 1, position: 'relative' }}>
      <div
        style={{
          backgroundColor: '#67a155',
          borderRadius: '4px',
          padding: '8px',
          border: '3px solid #3a5f2e',
          minHeight: '140px',
          boxShadow: 'inset 0 2px 8px rgba(0,0,0,0.3), 0 2px 8px rgba(0,0,0,0.3)',
          position: 'relative',
        }}
      >
        {systemOn && (
          <>
            {/* MAIN MENU */}
            {mode === 'menu' && (
              <>
                <div style={{ fontFamily: 'Courier, monospace', fontSize: '12px', fontWeight: '700', color: '#1a2717', textAlign: 'center', marginBottom: '6px' }}>
                  Confirm Details / تفصیلات کی تصدیق کریں
                </div>
                {MENU_ITEMS.map((item, index) => (
                  <div
                    key={item.key}
                    style={{
                      padding: '3px 4px',
                      margin: '1px 0',
                      backgroundColor: index === selectedIndex ? '#151a14' : 'transparent',
                      borderRadius: '2px',
                    }}
                  >
                    <div style={{ fontFamily: 'Courier, monospace', fontSize: '11px', color: index === selectedIndex ? '#67a155' : '#151a14' }}>
                      {index === selectedIndex ? '► ' : '  '} {item.en} {completionStatus[item.key] ? '✓' : ''}
                    </div>
                    <div style={{ fontFamily: 'Courier, monospace', fontSize: '10px', color: index === selectedIndex ? '#c9f7b8' : '#244020', marginLeft: '16px' }}>
                      {item.ur}
                    </div>
                  </div>
                ))}
              </>
            )}

            {/* AID COUNT SCREEN */}
            {mode === 'aidCount' && (
              <>
                <div style={{ fontFamily: 'Courier, monospace', fontSize: '14px', fontWeight: '700', color: '#151a14', marginBottom: '6px' }}>
                  How Many Need Aid
                </div>
                <div style={{ fontFamily: 'Courier, monospace', fontSize: '12px', color: '#244020', marginBottom: '8px' }}>
                  مدد کی ضرورت والے افراد
                </div>
                <div style={{ fontFamily: 'Courier, monospace', fontSize: '24px', fontWeight: '700', color: '#151a14', marginBottom: '10px' }}>
                  {aidCount.toString().padStart(3, '0')}
                </div>
                <div style={{ fontFamily: 'Courier, monospace', fontSize: '10px', color: '#151a14' }}>
                  ▲ / ▼ change, ● send, ✖ cancel
                </div>
              </>
            )}

            {/* FLOOD LEVEL SCREEN */}
            {mode === 'floodLevel' && (
              <>
                <div style={{ fontFamily: 'Courier, monospace', fontSize: '14px', fontWeight: '700', color: '#151a14', marginBottom: '6px' }}>
                  Level of Flooding / سیلاب کی شدت
                </div>
                {FLOOD_LEVEL_OPTIONS.map((opt, index) => (
                  <div
                    key={opt.key}
                    style={{
                      padding: '3px 4px',
                      margin: '1px 0',
                      backgroundColor: index === selectedIndex ? '#151a14' : 'transparent',
                      borderRadius: '2px',
                    }}
                  >
                    <div style={{ fontFamily: 'Courier, monospace', fontSize: '11px', color: index === selectedIndex ? '#67a155' : '#151a14' }}>
                      {index === selectedIndex ? '► ' : '  '} {opt.en}
                    </div>
                    <div style={{ fontFamily: 'Courier, monospace', fontSize: '10px', color: index === selectedIndex ? '#c9f7b8' : '#244020', marginLeft: '16px' }}>
                      {opt.ur}
                    </div>
                  </div>
                ))}
              </>
            )}

            {/* ACCESS DETAILS SCREEN */}
            {mode === 'accessDetails' && (
              <>
                <div style={{ fontFamily: 'Courier, monospace', fontSize: '12px', fontWeight: '700', color: '#1a2717', marginBottom: '4px' }}>
                  Access Details / راستے کی حالت
                </div>
                <div style={{ maxHeight: '110px', overflowY: 'auto' }}>
                  {ACCESS_OPTIONS.map((opt, index) => {
                    const focused = index === selectedIndex;
                    const selected = accessSelections[opt.key];
                    return (
                      <div key={opt.key} style={{ padding: '2px 4px', marginBottom: '1px', backgroundColor: focused ? '#151a14' : 'transparent' }}>
                        <div style={{ fontFamily: 'Courier, monospace', fontSize: '10px', color: focused ? '#67a155' : '#151a14' }}>
                          {focused ? '► ' : '  '}
                          [{selected ? 'X' : ' '}] {opt.en}
                        </div>
                        <div style={{ fontFamily: 'Courier, monospace', fontSize: '9px', color: focused ? '#c9f7b8' : '#244020', marginLeft: '16px' }}>
                          {opt.ur}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}

            {/* INJURY LEVEL SCREEN */}
            {mode === 'injuryLevel' && (
              <>
                <div style={{ fontFamily: 'Courier, monospace', fontSize: '14px', fontWeight: '700', color: '#151a14', marginBottom: '6px' }}>
                  Injury Level / چوٹ کی سطح
                </div>
                {INJURY_LEVEL_OPTIONS.map((opt, index) => (
                  <div
                    key={opt.key}
                    style={{
                      padding: '3px 4px',
                      margin: '1px 0',
                      backgroundColor: index === selectedIndex ? '#151a14' : 'transparent',
                      borderRadius: '2px',
                    }}
                  >
                    <div style={{ fontFamily: 'Courier, monospace', fontSize: '11px', color: index === selectedIndex ? '#67a155' : '#151a14' }}>
                      {index === selectedIndex ? '► ' : '  '} {opt.en}
                    </div>
                    <div style={{ fontFamily: 'Courier, monospace', fontSize: '10px', color: index === selectedIndex ? '#c9f7b8' : '#244020', marginLeft: '16px' }}>
                      {opt.ur}
                    </div>
                  </div>
                ))}
              </>
            )}

            {/* SUBMIT CONFIRMATION */}
            {mode === 'submitConfirm' && (
              <div style={{ textAlign: 'center', marginTop: '20px' }}>
                <div style={{ fontFamily: 'Courier, monospace', fontSize: '14px', fontWeight: '700', color: '#1a2717', marginBottom: '10px' }}>
                  Submit Report?
                </div>
                <div style={{ fontFamily: 'Courier, monospace', fontSize: '12px', color: '#244020', marginBottom: '12px' }}>
                  رپورٹ جمع کریں؟
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                  <div style={{ fontFamily: 'Courier, monospace', fontSize: '11px', color: '#151a14', padding: '4px 8px', backgroundColor: '#507f45', borderRadius: '3px' }}>
                    YES / ہاں
                  </div>
                  <div style={{ fontFamily: 'Courier, monospace', fontSize: '11px', color: '#151a14', padding: '4px 8px', backgroundColor: '#507f45', borderRadius: '3px' }}>
                    NO / نہیں
                  </div>
                </div>
              </div>
            )}

            {/* OUTPUT SUMMARY */}
            {mode === 'output' && reportOutput && (
              <div style={{ maxHeight: '150px', overflowY: 'auto' }}>
                <div style={{ fontFamily: 'Courier, monospace', fontSize: '11px', fontWeight: '700', color: '#1a2717', textAlign: 'center', marginBottom: '6px' }}>
                  Report Summary / رپورٹ کا خلاصہ
                </div>
                <div style={{ backgroundColor: '#507f45', padding: '6px', borderRadius: '3px', marginBottom: '6px' }}>
                  <div style={{ fontFamily: 'Courier, monospace', fontSize: '9px', color: '#151a14', marginBottom: '2px' }}>
                    Aid Needed: {reportOutput.aidCount}
                  </div>
                  <div style={{ fontFamily: 'Courier, monospace', fontSize: '9px', color: '#151a14', marginBottom: '2px' }}>
                    Flood Level: {reportOutput.floodLevel}
                  </div>
                  <div style={{ fontFamily: 'Courier, monospace', fontSize: '9px', color: '#151a14', marginBottom: '2px' }}>
                    Access Issues: {reportOutput.accessCount}
                  </div>
                  <div style={{ fontFamily: 'Courier, monospace', fontSize: '9px', color: '#151a14', marginBottom: '2px' }}>
                    Injury Level: {reportOutput.injuryLevel}
                  </div>
                </div>
                <div style={{ fontFamily: 'Courier, monospace', fontSize: '9px', color: '#1a2717', textAlign: 'center' }}>
                  ● to continue / جاری رکھنے کے لیے ●
                </div>
              </div>
            )}

            {/* SUBMIT BUTTON - INSIDE LCD */}
            {mode === 'menu' && (
              <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #3a5f2e' }}>
                <button
                  disabled={!allComplete}
                  onClick={onSubmit}
                  style={{
                    width: '100%',
                    height: '32px',
                    backgroundColor: allComplete ? '#3fe01b' : '#5c5c5c',
                    borderRadius: '4px',
                    border: '2px solid #1a2717',
                    fontSize: '12px',
                    fontWeight: 'bold',
                    color: '#1a2717',
                    cursor: allComplete ? 'pointer' : 'not-allowed',
                    boxShadow: allComplete ? '0 2px 4px rgba(0,0,0,0.3), inset 0 1px 2px rgba(255,255,255,0.2)' : 'none',
                    opacity: allComplete ? 1 : 0.5,
                    fontFamily: 'Courier, monospace',
                  }}
                >
                  Submit Report / رپورٹ جمع کریں
                </button>
              </div>
            )}

            {/* TRANSMITTING BADGE */}
            {transmitting && (
              <div style={{ position: 'absolute', right: '6px', bottom: '4px', fontFamily: 'Courier, monospace', fontSize: '9px', color: '#1a2717' }}>
                SENDING / بھیج رہا ہے
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

// Horizontal Toggle
const HorizontalToggle = ({ isOn, onToggle }) => (
  <div
    onClick={onToggle}
    style={{
      width: '42px',
      height: '20px',
      backgroundColor: isOn ? '#4a7c59' : '#666',
      borderRadius: '10px',
      border: '2px solid #1a1a1a',
      cursor: 'pointer',
      position: 'relative',
      boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.4), 0 1px 3px rgba(0,0,0,0.3)',
      transition: 'background-color 0.2s',
    }}
  >
    <div
      style={{
        position: 'absolute',
        width: '14px',
        height: '14px',
        backgroundColor: '#fff',
        borderRadius: '50%',
        border: '1.5px solid #000',
        left: isOn ? '22px' : '2px',
        top: '1px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.5)',
        transition: 'left 0.2s',
      }}
    />
  </div>
);

// Button
const ControlButton = ({ label, onPress, disabled }) => (
  <button
    disabled={disabled}
    onClick={disabled ? null : onPress}
    style={{
      width: '70px',
      height: '40px',
      backgroundColor: disabled ? '#444' : '#666',
      borderRadius: '8px',
      border: '2px solid #333',
      fontSize: '18px',
      color: '#fff',
      fontWeight: 'bold',
      cursor: disabled ? 'not-allowed' : 'pointer',
      boxShadow: disabled ? 'none' : '0 3px 6px rgba(0,0,0,0.4), inset 0 1px 2px rgba(255,255,255,0.2)',
      opacity: disabled ? 0.5 : 1,
    }}
  >
    {label}
  </button>
);

export default function App() {
  const [systemOn, setSystemOn] = useState(false);
  const [mode, setMode] = useState('menu');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [aidCount, setAidCount] = useState(0);
  const [floodLevel, setFloodLevel] = useState(null);
  const [accessSelections, setAccessSelections] = useState({
    blockedRoute: false,
    fastCurrents: false,
    shallowWater: false,
    submergedObstacles: false,
    electricalHazards: false,
    narrowPassage: false,
    heavyVegetation: false,
    noIssue: false,
  });
  const [injuryLevel, setInjuryLevel] = useState(null);

  const [reportOutput, setReportOutput] = useState(null);
  const [transmitting, setTransmitting] = useState(false);

  // LED States
  const [floodWarningLed, setFloodWarningLed] = useState('always-on');
  const [floodReportSentLed, setFloodReportSentLed] = useState('none');
  const [floodReportReceivedLed, setFloodReportReceivedLed] = useState('none');
  const [helpArrivingLed, setHelpArrivingLed] = useState('none');

  const transmitIntervalRef = useRef(null);

  const completionStatus = {
    aidCount: aidCount > 0,
    floodLevel: floodLevel !== null,
    accessDetails: Object.values(accessSelections).some(v => v),
    injuryLevel: injuryLevel !== null,
  };

  const allComplete = Object.values(completionStatus).every(v => v);

  const handleToggle = () => {
    if (!systemOn) {
      setSystemOn(true);
      return;
    }
    setSystemOn(false);
    setMode('menu');
    setSelectedIndex(0);
    setAidCount(0);
    setFloodLevel(null);
    setAccessSelections({
      blockedRoute: false,
      fastCurrents: false,
      shallowWater: false,
      submergedObstacles: false,
      electricalHazards: false,
      narrowPassage: false,
      heavyVegetation: false,
      noIssue: false,
    });
    setInjuryLevel(null);
    setReportOutput(null);
    setFloodReportSentLed('none');
    setFloodReportReceivedLed('none');
    setHelpArrivingLed('none');
  };

  const handleSeekUp = () => {
    if (!systemOn) return;

    if (mode === 'menu') setSelectedIndex((i) => Math.max(0, i - 1));
    if (mode === 'floodLevel') setSelectedIndex((i) => Math.max(0, i - 1));
    if (mode === 'accessDetails') setSelectedIndex((i) => Math.max(0, i - 1));
    if (mode === 'injuryLevel') setSelectedIndex((i) => Math.max(0, i - 1));
    if (mode === 'aidCount') setAidCount((n) => Math.max(0, n - 1));
  };

  const handleSeekDown = () => {
    if (!systemOn) return;

    if (mode === 'menu') setSelectedIndex((i) => Math.min(MENU_ITEMS.length - 1, i + 1));
    if (mode === 'floodLevel') setSelectedIndex((i) => Math.min(FLOOD_LEVEL_OPTIONS.length - 1, i + 1));
    if (mode === 'accessDetails') setSelectedIndex((i) => Math.min(ACCESS_OPTIONS.length - 1, i + 1));
    if (mode === 'injuryLevel') setSelectedIndex((i) => Math.min(INJURY_LEVEL_OPTIONS.length - 1, i + 1));
    if (mode === 'aidCount') setAidCount((n) => n + 1);
  };

  const handleConfirm = () => {
    if (!systemOn) return;

    // MAIN MENU
    if (mode === 'menu') {
      const item = MENU_ITEMS[selectedIndex];
      if (item.key === 'aidCount') {
        setMode('aidCount');
      } else if (item.key === 'floodLevel') {
        setMode('floodLevel');
        setSelectedIndex(0);
      } else if (item.key === 'accessDetails') {
        setMode('accessDetails');
        setSelectedIndex(0);
      } else if (item.key === 'injuryLevel') {
        setMode('injuryLevel');
        setSelectedIndex(0);
      }
      return;
    }

    // AID COUNT
    if (mode === 'aidCount') {
      if (aidCount > 0) {
        setMode('menu');
        setSelectedIndex(0);
      }
      return;
    }

    // FLOOD LEVEL
    if (mode === 'floodLevel') {
      const opt = FLOOD_LEVEL_OPTIONS[selectedIndex];
      setFloodLevel(opt.key);
      setMode('menu');
      setSelectedIndex(1);
      return;
    }

    // ACCESS DETAILS
    if (mode === 'accessDetails') {
      const opt = ACCESS_OPTIONS[selectedIndex];
      setAccessSelections((prev) => ({
        ...prev,
        [opt.key]: !prev[opt.key],
      }));
      return;
    }

    // INJURY LEVEL
    if (mode === 'injuryLevel') {
      const opt = INJURY_LEVEL_OPTIONS[selectedIndex];
      setInjuryLevel(opt.key);
      setMode('menu');
      setSelectedIndex(3);
      return;
    }

    // OUTPUT
    if (mode === 'output') {
      setMode('menu');
      setSelectedIndex(0);
      return;
    }

    // SUBMIT CONFIRM
    if (mode === 'submitConfirm') {
      setMode('output');
      setTransmitting(true);

      // Start LED sequence
      setFloodReportSentLed('ok');

      setTimeout(() => {
        setFloodReportReceivedLed('ok');
      }, 3000);

      setTimeout(() => {
        setHelpArrivingLed('blinking');
      }, 5000);

      const report = {
        aidCount,
        floodLevel: FLOOD_LEVEL_OPTIONS.find(o => o.key === floodLevel)?.en || 'N/A',
        accessCount: Object.values(accessSelections).filter(v => v).length,
        injuryLevel: INJURY_LEVEL_OPTIONS.find(o => o.key === injuryLevel)?.en || 'N/A',
      };
      setReportOutput(report);

      setTimeout(() => {
        setTransmitting(false);
      }, 6000);
    }
  };

  const handleCancel = () => {
    if (!systemOn) return;

    if (mode === 'aidCount') {
      setMode('menu');
      setSelectedIndex(0);
    } else if (mode === 'floodLevel') {
      setMode('menu');
      setSelectedIndex(1);
    } else if (mode === 'accessDetails') {
      setMode('menu');
      setSelectedIndex(2);
    } else if (mode === 'injuryLevel') {
      setMode('menu');
      setSelectedIndex(3);
    } else if (mode === 'output') {
      setMode('menu');
      setSelectedIndex(0);
    }
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#2a2a2a', display: 'flex', justifyContent: 'center', alignItems: 'center', padding: '20px' }}>
      <div style={{ width: '90%', maxWidth: '340px', backgroundColor: '#4a4a4a', borderRadius: '20px', padding: '18px 16px', border: '3px solid #333', boxShadow: '0 8px 30px rgba(0,0,0,0.5)' }}>
        
        {/* TOP SECTION - TOGGLE LEFT + LOGO CENTERED */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
          <div style={{ flex: 1, display: 'flex', justifyContent: 'flex-start' }}>
            <HorizontalToggle isOn={systemOn} onToggle={handleToggle} />
          </div>
          <div style={{
            fontFamily: 'Courier, monospace',
            fontSize: '20px',
            fontWeight: '900',
            color: '#d4d4d4',
            letterSpacing: '2px',
            textShadow: '1px 1px 2px rgba(0,0,0,0.5)',
            textAlign: 'center',
            flex: 1,
          }}>
            پاک مدد
          </div>
          <div style={{ flex: 1 }}></div>
        </div>

        {/* LCD SECTION */}
        <div style={{ marginBottom: '20px' }}>
          <LCD
            systemOn={systemOn}
            mode={mode}
            selectedIndex={selectedIndex}
            aidCount={aidCount}
            floodLevel={floodLevel}
            accessSelections={accessSelections}
            injuryLevel={injuryLevel}
            reportOutput={reportOutput}
            transmitting={transmitting}
            completionStatus={completionStatus}
            allComplete={allComplete}
            onSubmit={() => setMode('submitConfirm')}
          />
        </div>

        {/* NAVIGATION BUTTONS */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '20px' }}>
          <ControlButton label="▲" onPress={handleSeekUp} disabled={!systemOn} />
          <ControlButton label="●" onPress={() => {
            if (mode === 'menu' && allComplete && selectedIndex === -1) {
              setMode('submitConfirm');
            } else {
              handleConfirm();
            }
          }} disabled={!systemOn} />
          <ControlButton label="✖" onPress={handleCancel} disabled={!systemOn} />
          <ControlButton label="▼" onPress={handleSeekDown} disabled={!systemOn} />
        </div>



        {/* BOTTOM LEDs - TWO COLUMNS */}
        <div style={{ backgroundColor: '#3a3a3a', padding: '14px', borderRadius: '8px', border: '2px solid #2a2a2a' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            
            {/* LEFT COLUMN */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* Flood Warning */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <LED color="#eb1313" size="big" status={floodWarningLed} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'Courier, monospace', fontSize: '10px', color: '#ddd' }}>
                    Flood Warning
                  </div>
                  <div style={{ fontFamily: 'Courier, monospace', fontSize: '9px', color: '#999' }}>
                    سیلاب کی وارننگ
                  </div>
                </div>
              </div>

              {/* Flood Report Sent */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <LED color="#3fe01b" size="big" status={floodReportSentLed} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'Courier, monospace', fontSize: '10px', color: '#ddd' }}>
                    Flood Report Sent
                  </div>
                  <div style={{ fontFamily: 'Courier, monospace', fontSize: '9px', color: '#999' }}>
                    سیلاب رپورٹ بھیج دی گئی
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT COLUMN */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
              {/* Flood Report Received */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <LED color="#3fe01b" size="big" status={floodReportReceivedLed} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'Courier, monospace', fontSize: '10px', color: '#ddd' }}>
                    Flood Report Received
                  </div>
                  <div style={{ fontFamily: 'Courier, monospace', fontSize: '9px', color: '#999' }}>
                    رپورٹ موصول ہوگئی
                  </div>
                </div>
              </div>

              {/* Help Arriving */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <LED color="#3fe01b" size="big" status={helpArrivingLed} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: 'Courier, monospace', fontSize: '10px', color: '#ddd' }}>
                    Help Arriving
                  </div>
                  <div style={{ fontFamily: 'Courier, monospace', fontSize: '9px', color: '#999' }}>
                    مدد راستے پر ہے
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}