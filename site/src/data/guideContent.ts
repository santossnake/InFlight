export type SectionId = 'ENDURANCE' | 'MISSION_PLANNING' | 'EMERGENCY_CHECKLIST' | 'NORMAL_PROCEDURES' | 'SENSOR_OPERATOR' | 'HANDOVER_TAKEOVER' | 'CRASH_RESPONSE' | 'MISSION_FOLDER' | 'COMUNICATIONS' | 'AR5_NOC' | 'BAROMETRIC_CALC';

export interface GuideItem {
  id: string;
  title: string;
  type: 'text' | 'checklist' | 'table' | 'image' | 'mixed' | 'ar5_noc_checklist' | 'ar5_noc_resume';
  content?: string | string[] | any;
}

export interface GuideSection {
  id: SectionId;
  label: string;
  title: string;
  items: GuideItem[];
}

export const guideData: GuideSection[] = [
  {
    id: 'EMERGENCY_CHECKLIST',
    label: 'EMERGENCY CHECKLIST',
    title: 'Emergency Checklist',
    items: [
      {
        id: 'ec-engine-far',
        title: '1. ENGINE FAILURE FAR FROM AERODROME',
        type: 'checklist',
        content: [
          '**1. FTH ................................. AWAY FROM POPULATED AREAS**',
          '**2. TIMEOUT ............................ X10**',
          '3. PROPELLER .......................... CHECK ROTATION (OS)',
          '--- If external pilot have handset range (~7NM) ---',
          '4. STABILIZE MODE ..................... ENGAGE',
          '5. THROTTLE ........................... IDLE (PRE)',
          '6. GUIDED OR MISSION .................. ENGAGE',
          '--- If external pilot do NOT have handset range ---',
          '7. RADIUS ............................. 200M',
          '8. CRASH SITE ......................... SEARCH (OS)',
          '9. IFF ................................ 7700'
        ]
      },
      {
        id: 'ec-engine-near',
        title: '2. ENGINE FAILURE NEAR THE AERODROME',
        type: 'checklist',
        content: [
          '**1. FTH ................................. INTO THE AIRFIELD**',
          '**2. TRANSITION .......................... EXECUTE**',
          'NOTE: If unable to glide to the RWY execute engine failure far from aerodrome.'
        ]
      },
      {
        id: 'ec-fire-board',
        title: '3. ON BOARD FIRE',
        type: 'checklist',
        content: [
          '**1. RTB ................................. INITIATE**',
          '**2. MAXIMUM SPEED ...................... SET**',
          'WARNING: LOSS OF CONTROL MAY HAPPEN. AVOID POPULATED AREAS.',
          '3. FIRE OR SMOKE ON AIRCRAFT ........... MONITOR (OS)',
          '4. IFF ................................. 7700',
          '5. TRANSITION .......................... EXECUTE',
          '6. KILL ENGINE (GROUND) ................ SET AND CONFIRM (MC)',
          '7. FIRE EXTINGUISHER .................. USE'
        ]
      },
      {
        id: 'ec-structural-no-c2',
        title: '4. STRUCTURAL PROBLEM WITHOUT C2',
        type: 'checklist',
        content: [
          '**1. TIMEOUT ............................ X10**',
          '**2. RADIUS ............................. 200M**',
          '3. CRASH SITE ......................... SEARCH (OS)',
          '4. IFF ................................. 7700',
          '5. KILL ENGINE ........................ SET AND CONFIRM (MC)'
        ]
      },
      {
        id: 'ec-structural-with-c2',
        title: '5. STRUCTURAL PROBLEM WITH C2',
        type: 'checklist',
        content: [
          '**1. RTB ................................. INITIATE**',
          '2. AIRCRAFT STRUCTURE .................. CHECK (OS)',
          '3. IFF ................................. 7700',
          'CAUTION: Unstable behavior is expected. Maintain speed. Avoid populated areas.'
        ]
      },
      {
        id: 'ec-energy-failure',
        title: '6. ONBOARD ENERGY FAILURE',
        type: 'checklist',
        content: [
          '**1. RTB ................................. INITIATE**',
          '**2. GIMBAL .............................. OFF**',
          '**3. MAXIMUM SPEED ...................... SET**',
          '4. IFF ................................. 7700',
          'WARNING: IF BACKUP BATTERY < 22V CONSIDER CONTROLLED CRASH.'
        ]
      },
      {
        id: 'ec-erratic',
        title: '7. ERRATIC BEHAVIOUR',
        type: 'checklist',
        content: [
          '**1. MODE ................................ REFRESH**',
          '**2. CHANNELS ............................ CHECK**',
          '3. EMERGENCY MISSION .................. CONFIRM ACTIVE',
          '4. RETURN TO PREVIOUS AREA ............ PERFORM',
          '--- If normal behavior is regained ---',
          '5. RTB ................................. INITIATE',
          '--- If normal behavior NOT regained ---',
          '6. RTL/EM .............................. ENGAGE',
          '7. ADSB ................................ MONITOR (OS)',
          '8. EXTERNAL PILOT ..................... OVERRIDE WHEN POSSIBLE'
        ]
      },
      {
        id: 'ec-gps-fail',
        title: '8. GPS FAILURE',
        type: 'checklist',
        content: [
          '**1. CIRCLE MODE ........................ ENGAGE**',
          '2. E/O & ADSB ......................... CORRELATE POS AND MONITOR (OS)',
          '3. ONBOARD COMPUTER .................. VERIFY GPS ALTITUDE (OS)',
          '4. IFF ................................. 7700',
          '--- Low GPS error (<2NM) ---',
          '5. RTB ................................. DEAD RECKONING WITH ADSB',
          '--- Medium GPS error (>2NM) ---',
          '6. RTB ................................. "NO GYRO" VECTORS WITH ATC'
        ]
      },
      {
        id: 'ec-baro',
        title: '9. BAROMETRIC ALTITUDE DEVIATION',
        type: 'checklist',
        content: [
          '**1. EMERGENCY MODE ..................... ENGAGE**',
          '**2. SP GUIDED NEW ALT ................... ENGAGE**',
          '3. AIRCRAFT QNH ........................ CHECK',
          '4. ADSB (GPS ALTITUDE) ................. MONITOR (OS)',
          '5. ALTITUDE ............................ SET (IAW EVALUATION)',
          '6. IFF ................................. 7700',
          '7. RTB ................................. INITIATE',
          'WARNING: AUTOLAND IS NOT PERMITTED.',
          'CAUTION: Avoid any populated area.',
          'CAUTION: Consider to perform a controlled crash if unable to perform RTB safely.'
        ]
      },
      {
        id: 'ec-link-loss',
        title: '10. LINK LOSS',
        type: 'checklist',
        content: [
          '1. ANTENNAS ........................... CHECK SIGNAL AND CONNECT',
          '--- If link not restored ---',
          '2. ADSB ............................... MONITOR AND CHECK FOR 7400 ACTIVATION (OS)',
          '3. ANTENNAS SERVER .................... CONFIRM STATUS (OS)',
          '4. DATA SWITCH ........................ CONFIRM STATUS',
          '5. ANTENNAS POE ....................... CONFIRM POWERED (OS)',
          '6. STC ................................ CONFIRM HIGH POWER AND AUTO',
          '--- If STC is pointing wrong direction ---',
          '7. STC MODE ........................... MAN',
          '8. STC AZIMUTH ........................ SET (CHECK ADSB)',
          '9. STC ELEVATION ...................... BETWEEN 1 AND 5º',
          '--- If link with STC is regained ---',
          '10. STC MODE .......................... AUTO',
          'CAUTION: If RTL or EM altitude are different from current A/C altitude CHT may exceed engine limits.',
          'NOTE: 1. A link loss is not immediate indication of a malfunction.',
          'NOTE: 2. The A/C position may induce a momentary loss of link.',
          'NOTE: 3. If unable to regain link, the A/C will perform EM or RTL after timeout is exceeded.',
          'NOTE: 4. If unable to regain control, when A/C in sight, the External Pilot shall perform override mode.'
        ]
      },
      {
        id: 'ec-cockpit-energy',
        title: '11. COCKPIT ENERGY FAILURE',
        type: 'checklist',
        content: [
          '**1. BACKUP GENERATOR ................... ON (OS)**',
          '**2. AVAILABLE POWER SOURCE ............. CONNECT (OS)**',
          'NOTE: RTB unless tactical situation dictates otherwise.'
        ]
      },
      { 
        id: 'ec-gcs-failure',
        title: '12. GCS FAILURE',
        type: 'checklist',
        content: [
          '--- Software Failure ---',
          '**1. COCKPIT SOFTWARE ................... ON**',
          '**2. SOFTWARE ........................... CONNECT**',
          '--- Computer Failure ---',
          '**3. KVM ................................ SWITCH TO BACKUP**',
          '**4. ETHERNET CABLE ..................... SWITCH TO BACKUP**',
          '--- After control regained ---',
          '5. LOITER MODE ........................ ENGAGE (IF REQUIRED)',
          '6. EMERGENCY MISSIONS ................. RE-SET AND ACTIVATE',
          '7. FLY HOME ALTITUDE .................. RE-SET',
          '8. TRANSPONDER ........................ VERIFY',
          '9. UPDATE PARAMETERS .................. ENGAGE',
          '10. GCS VALUES AND CONFIGURATIONS ...... VERIFY',
          '    • Safety Altitudes',
          '    • Throttle Min',
          '    • Cruise Speed',
          '    • Timeout',
          '    • QNH',
          '    • mBar offset',
          '    • Mission Alt Offset',
          '    • Radius',
          '    • Alt Guided',
          '    • Initial Home Altitude',
          'NOTE: RTB if unable to recover GCS redundancy or tactical situation dictates otherwise.'
        ]
      },
      {
        id: 'ec-fire-smoke',
        title: '13. FIRE, SMOKE OR FUMES IN COCKPIT',
        type: 'checklist',
        content: [
          '**1. RTL/EM ............................. ENGAGE**',
          '**2. POWER SUPPLY ....................... OFF**',
          '**3. EMERGENCY ALARM/DISCHARGE .......... ACTIVATE**',
          '4. COCKPIT ............................ EVACUATE (IF NECESSARY)',
          'WARNING: DO NOT VENTILATE COCKPIT UNLESS REQUIRED FOR SURVIVABILITY.'
        ]
      },
      {
        id: 'ec-comms-fail',
        title: '14. COMMS FAILURE (EXT/INT PILOT)',
        type: 'checklist',
        content: [
          '--- On final or below 400ft AGL ---',
          '**1. EXTERNAL PILOT ..................... LAND APPROVED**',
          '2. COMMS .............................. RE-ESTABLISH (OS)',
          '--- Above 400ft AGL or go-around ---',
          '**3. FTH ................................. EXECUTE**',
          '4. COMMS .............................. RE-ESTABLISH (OS)'
        ]
      },
      {
        id: 'ec-ext-pilot-lost',
        title: '15. EXTERNAL PILOT LOST CONTROL',
        type: 'checklist',
        content: [
          '**1. FTH ................................. EXECUTE**',
          '2. HANDSET ............................ STATUS (PRE)',
          '3. POWER CONTROL BOX .................. POWERED (PRE)',
          '4. COMMUNICATION BOX .................. CONNECTED (PRE)',
          '5. CABLES ............................. STATUS (PRE)',
          '--- If control not regained ---',
          '6. COMMUNICATION BOX .................. RECONFIGURE AND TEST (PRE)',
          '7. EXTERNAL BACKUP SETUP .............. USE (PRE)',
          '--- If unsuccessful ---',
          '8. AUTOLAND ........................... PERFORM (IF POSSIBLE)'
        ]
      },
      {
        id: 'ec-limitations',
        title: 'AIRCRAFT LIMITATIONS',
        type: 'table',
        content: {
          headers: ['Parameter', 'Value'],
          rows: [
            [{text: 'AIRSPEED LIMITATIONS', colSpan: 2, bg: '#0056b3', color: 'white', bold: true}],
            ['Vne (Never Exceed)', '76 Kts'],
            ['Vmin', '42 Kts'],
            ['Vcruise', '51 - 57 Kts'],
            ['Vstall', '39.5 Kts'],
            [{text: 'OPERATIONAL LIMITS', colSpan: 2, bg: '#0056b3', color: 'white', bold: true}],
            ['MTOW', '40 Kg'],
            ['MIN RUNWAY SIZE', '300x10 m'],
            ['MAX CEILING', '10100 ft'],
            ['HEAD WIND', '20 Kts'],
            ['CROSS WIND', '10 Kts'],
            ['IAT', '5 to 40 Cº'],
            ['HUMIDITY', '≤ 98%'],
            ['RAIN', '0,9 mm/h'],
            ['GPS', '≥ 10'],
            ['HDOP', '≤ 1'],
            ['VISIBILITY', '600 m'],
            [{text: 'EVENTS FOR MANDATORY INSPECTION', colSpan: 2, bg: '#d32f2f', color: 'white', bold: true}],
            [{text: '• EXPOSURE TO HAIL OR ICE\n• EXPOSURE TO A LIGHTNING STORM\n• EXPOSURE TO HEAVY DUST OR SAND\n• BIRD STRIKE\n• PROPELLER STRIKE\n• FOREIGN OBJECT DAMAGE\n• HARD LANDING\n• EXCEEDING OPERATIONAL LIMITS', colSpan: 2}]
          ]
        }
      },
      {
        id: 'ec-engine-limits',
        title: 'ENGINE LIMITATIONS',
        type: 'table',
        content: {
          rows: [
            [{text: 'ENGINE LIMITATIONS', bg: '#0056b3', color: 'white', bold: true, center: true, colSpan: 6}],
            ['RPM IDLE (GND)', {text: '<1800', bg: '#ff4d4d', center: true}, {text: '1800 - 3500', bg: '#4ade80', center: true, colSpan: 3}, {text: '>3500', bg: '#ff4d4d', center: true}],
            ['RPM WOT (GND)', {text: '<5800', bg: '#ff4d4d', center: true}, {text: '5800 - 6700', bg: '#4ade80', center: true, colSpan: 3}, {text: '>6700', bg: '#ff4d4d', center: true}],
            ['WOT TIME LIMITATION', {text: '• GROUND - LESS THAN 5 SECONDS (IF CHT IS LESS THAN 115ºC)\n• AIR - TWO MINUTES', colSpan: 5}],
            ['RPM', {text: '<1800', bg: '#ff4d4d', center: true}, {text: '1800 - 2750', bg: '#facc15', center: true}, {text: '2750 - 6750', bg: '#4ade80', center: true}, {text: '6750 - 7700', bg: '#facc15', center: true}, {text: '>7700', bg: '#ff4d4d', center: true}],
            ['CHT (Cº)', {text: '<70', bg: '#ff4d4d', center: true}, {text: '70 - 80', bg: '#facc15', center: true}, {text: '80 - 120', bg: '#4ade80', center: true}, {text: '120 - 130', bg: '#facc15', center: true}, {text: '>130', bg: '#ff4d4d', center: true}]
          ]
        }
      },
      {
        id: 'ec-electrical',
        title: 'ELECTRICAL SYSTEM',
        type: 'table',
        content: {
          rows: [
            [{text: 'ELECTRICAL SYSTEM', bg: '#0056b3', color: 'white', bold: true, center: true, colSpan: 6}],
            ['MAIN (V)', {text: '<21.6', bg: '#ff4d4d', center: true}, {text: '21.6 - 23.5', bg: '#facc15', center: true}, {text: '23.5 - 25.1', bg: '#4ade80', center: true}, {text: '25.1 - 26', bg: '#facc15', center: true}, {text: '>26', bg: '#ff4d4d', center: true}],
            ['EMERGENCY (V)', {text: '<21.6', bg: '#ff4d4d', center: true}, {text: '21.6 - 22.2', bg: '#facc15', center: true}, {text: '22.2 - 25.1', bg: '#4ade80', center: true}, {text: '25.1 - 26', bg: '#facc15', center: true}, {text: '>26', bg: '#ff4d4d', center: true}],
            ['EFI (V)', {text: '<10', bg: '#ff4d4d', center: true}, {text: '10 - 10.4', bg: '#facc15', center: true}, {text: '10.4 - 13.4', bg: '#4ade80', center: true}, {text: '13.4 - 14', bg: '#facc15', center: true}, {text: '>14', bg: '#ff4d4d', center: true}],
            ['EXT (V)', {text: '<22.2', bg: '#ff4d4d', center: true}, {text: '22.2 - 23', bg: '#facc15', center: true}, {text: '23 - 24.5', bg: '#4ade80', center: true}, {text: '24.5 - 26', bg: '#facc15', center: true}, {text: '>26', bg: '#ff4d4d', center: true}],
            ['PAYLOAD (V)', {text: '<21.6', bg: '#ff4d4d', center: true}, {text: '21.6 - 22.2', bg: '#facc15', center: true}, {text: '22.2 - 25.1', bg: '#4ade80', center: true}, {text: '25.1 - 26', bg: '#facc15', center: true}, {text: '>26', bg: '#ff4d4d', center: true}],
            ['COMMS (V)', {text: '<27.7', bg: '#ff4d4d', center: true}, {text: '27.7 - 28.3', bg: '#4ade80', center: true, colSpan: 3}, {text: '>28.3', bg: '#ff4d4d', center: true}]
          ]
        }
      }
    ]
  },
  {
    id: 'NORMAL_PROCEDURES',
    label: 'NORMAL PROCEDURES',
    title: 'Normal Procedures Checklist',
    items: [
      { 
        id: 'mobile-gcs-1', 
        title: 'MOBILE GCS SETUP (1/3) - Power', 
        type: 'checklist', 
        content: [
          '1. FIRE EXTINGUISHER ................. ON POSITION',
          '2. PS BACKUP ......................... ON',
          '3. PS MAIN ........................... ON',
          '4. GCS SOCKET TO PS MAIN ............. CONNECT',
          '5. PS MAIN AC BUTTON ................. ON',
          '6. GENERATOR ......................... TEST',
          '7. GEN TO SYSTEM (BLUE SOCKET) ....... CONNECT (AS REQUIRED)',
          '--- If grid energy is available ---',
          '8. GRID TO SYSTEM .................... CONNECT',
          '9. UPS ............................... ON',
          '10. EMERGENCY CIRCUIT BREAKER ........ CONFIRM ON',
          '11. SWITCH 1 ......................... ON',
          '12. SWITCH 2 ......................... ON'
        ] 
      },
      { 
        id: 'mobile-gcs-2', 
        title: 'MOBILE GCS SETUP (2/3) - External', 
        type: 'checklist', 
        content: [
          '1. STC ANTENNA (POINTING NORTH) ...... IN POSITION',
          '2. STC CABLES ........................ CONNECT',
          '3. TRIDENT ANTENNAS .................. IN POSITION',
          '4. TRIDENT CABLES .................... CONNECT',
          '5. WEATHER STATION (VANE NORTH) ...... IN POSITION & ON',
          '6. REAR MAST SWITCH (STC) ............ UP',
          '7. FRONT MAST SWITCH (TRIDENT) ....... UP',
          '8. STC SWITCH ........................ ON',
          '9. OMNIAMP SWITCH .................... ON',
          '10. OMNI SWITCH ...................... ON',
          '11. RADIO SWITCH ..................... ON',
          '12. WEATHER STATION (USB) ............ PRESS "DONE"'
        ] 
      },
      { 
        id: 'mobile-gcs-3', 
        title: 'MOBILE GCS SETUP (3/3) - Internal', 
        type: 'checklist', 
        content: [
          '1. MAIN, BACKUP GCS & PAYLOAD PC ..... ON',
          '2. EXTERNAL DISK TO PAYLOAD PC ....... CONNECT (AS REQUIRED)',
          '3. COMMS 2 ........................... CHECK (PRI / PRE)',
          '4. COMMS 1 HUB ....................... ON & IN POSITION',
          '5. SOUND ............................. TEST',
          '6. INTERNET .......................... TEST',
          '7. PC SERVER ......................... ON',
          '--- If PC Server is a virtual machine ---',
          'Wait until OS Computer is On, then open VMWare software and start Virtual PC Server.',
          '8. GRAFANA SCRIPT (PC SERVER) ........ CHECK ON',
          '9. AIRCRAFT SSID SCRIPT (PC SERVER) ... SELECT',
          '10. STC CONTROL CONFIG.TXT ........... SET (ON Server - Pos & Alt)',
          '    • TRACKER CONTROL ................ CLOSE',
          '    • DESIGNATED STC FOLDER .......... OPEN (Ex: "STC_CONTROL_1")',
          '    • "CONNECTIONS" FILE ............. EDIT (COORDINATES & ALTITUDE)',
          '    • "STC_CONTROL" FILE ............. OPEN',
          '11. STC CONTROL (PC SERVER) .......... SELECT & ON',
          '12. UAVISION ANTENAS CONTROL ......... ON (PC SERVER)'
        ] 
      },
      { 
        id: 'portable-gcs-1', 
        title: 'PORTABLE GCS SETUP (1/3) - Power', 
        type: 'checklist', 
        content: [
          '1. FIRE EXTINGUISHER ................. ON POSITION',
          '2. EMERGENCY POWER GENERATOR ......... FUELLED / TEST (OS)',
          '3. GRID ENERGY ....................... TEST (OS)',
          '4. UPS ............................... ON',
          '5. GENERATOR/PS 1 .................... TEST',
          '--- If grid energy is unavailable ---',
          '6. GENERATOR/PS 2 .................... ON'
        ] 
      },
      { 
        id: 'portable-gcs-2', 
        title: 'PORTABLE GCS SETUP (2/3) - Network', 
        type: 'checklist', 
        content: [
          '1. STC ANTENNA (POINTING NORTH) ...... IN POSITION',
          '2. STC CABLES ........................ CONNECT',
          '3. OMNI/OMNI AMP ANTENNA ............. IN POSITION',
          '4. OMNI/OMNI AMP CABLES .............. CONNECT',
          '5. WEATHER STATION (VANE NORTH) ...... IN POSITION & ON',
          '6. WEATHER STATION (USB) ............ PRESS "DONE"'
        ] 
      },
      { 
        id: 'portable-gcs-3', 
        title: 'PORTABLE GCS SETUP (3/3) - Computer', 
        type: 'checklist', 
        content: [
          '1. MAIN, BACKUP GCS & PAYLOAD PC ..... ON',
          '2. EXTERNAL DISK TO PAYLOAD PC ....... CONNECT (AS REQUIRED)',
          '3. COMMS 2 ........................... CHECK (PRI / PRE)',
          '4. COMMS 1 HUB ....................... ON & IN POSITION',
          '5. SOUND ............................. TEST',
          '6. INTERNET .......................... TEST',
          '7. PC SERVER ......................... ON',
          '--- If PC Server is a virtual machine ---',
          'Wait until OS Computer is On, then open VMWare software and start Virtual PC Server.',
          '8. GRAFANA SCRIPT (PC SERVER) ........ CHECK ON',
          '9. AIRCRAFT SSID SCRIPT (PC SERVER) ... SELECT',
          '10. STC CONTROL CONFIG.TXT ........... SET',
          '11. STC CONTROL (PC SERVER) .......... SELECT & ON',
          '12. UAVISION ANTENAS CONTROL ......... ON (PC SERVER)'
        ] 
      },
      { 
        id: 'cockpit-gcs', 
        title: 'COCKPIT GCS SETUP', 
        type: 'checklist', 
        content: [
          '1. FIRE EXTINGUISHER ................. ON POSITION',
          '2. EMERGENCY POWER GENERATOR ......... FUELLED / TEST (OS)',
          '3. GRID ENERGY ....................... TEST (OS)',
          '4. MAIN, BACKUP GCS & PAYLOAD PC ..... ON (PRI / OS)',
          '5. EXTERNAL DISK TO PAYLOAD PC ....... CONNECT (AS REQUIRED)',
          '6. COMMS 2 ........................... CHECK (PRI / PRE)',
          '7. COMMS 1 HUB ....................... ON & IN POSITION (OS)',
          '8. SOUND ............................. TEST',
          '9. INTERNET .......................... TEST',
          '10. PC SERVER ........................ ON (OS)',
          '11. GRAFANA SCRIPT (PC SERVER) ....... CHECK ON (OS)',
          '12. AIRCRAFT SSID SCRIPT (PC SERVER) .. SELECT (OS)',
          '13. STC CONTROL (PC SERVER) .......... SELECT & ON (OS)',
          '14. UAVISION ANTENAS CONTROL ......... ON (OS)'
        ] 
      },
      { 
        id: 'backup-gcs-config', 
        title: 'BACKUP GCS MISSION CONFIGURATION', 
        type: 'checklist', 
        content: [
          '1. KVM SWITCH ........................ SET TO BACKUP',
          '2. ETHERNET CABLE .................... SET TO BACKUP',
          '3. MC CHECKS (A/C, SQK, ANT) ......... SELECT',
          '4. ANTENNA ........................... CONNECT OMNI',
          '5. SOFTWARE .......................... CONNECT',
          '6. GREEN LIGHT ....................... CONFIRM STEADY',
          '7. HOME POINT ........................ SET',
          '8. SHOW AREAS ........................ SET',
          '9. TRANSPONDER SQUAWK CODES .......... CHECK',
          '10. CALLSIGN ......................... SET',
          '11. FLY HOME (CRUISE SETTINGS) ....... SET',
          '12. ALT GUIDED (CRUISE SETTINGS) ...... SET',
          '13. SAFETY ALTITUDES (CRUISE) ........ SET'
        ] 
      },
      { 
        id: 'main-gcs-config-1', 
        title: 'MAIN GCS MISSION CONFIGURATION (1/2)', 
        type: 'checklist', 
        content: [
          '1. KVM SWITCH ........................ SET TO MAIN',
          '2. ETHERNET CABLE .................... CONNECT MAIN',
          '3. MONITORS SCRIPT / ADJUST .......... AS REQUIRED',
          '4. MC CHECKS (AIRCRAFT, SQUAWK AND ANTENNAS) ... SELECT',
          '5. SOFTWARE .......................... CONNECT',
          '6. GREEN LIGHT ....................... CONFIRM STEADY',
          '7. STC’s ............................. SET HIGH POWER',
          '8. ANTENNA ........................... CONNECT TO BEST AVAILABLE',
          '9. NAV LIGHTS ........................ ON',
          '10. HOME POINT ....................... SET',
          '11. SHOW AREAS ....................... SET',
          '12. TRANSPONDER SQUAWK CODES ......... CHECK',
          '13. CALLSIGN ......................... SET',
          '14. CONFIGURATION VALUES ............. SET',
          '    • Speed',
          '    • Timeout',
          '    • Mission Offset',
          '    • Radius',
          '    • Alt Guided',
          '    • Fly home',
          '15. IAT .............................. REGISTER (MC)',
          '16. FUEL QUANTITY .................... REGISTER (MC)',
          '17. INITIAL HOME ALT. ................ REGISTER (MC)',
          '18. SAFETY ALTITUDES ................. SET',
          '19. PSU VALUES (23-25 V) ............. CHECK',
          '20. GPS SATS ......................... >10',
          '21. GPS HDOP ......................... <1'
        ] 
      },
      { 
        id: 'main-gcs-config-2', 
        title: 'MAIN GCS MISSION CONFIGURATION (2/2)', 
        type: 'checklist', 
        content: [
          '1. RESTART MISSION ................... ON',
          '2. RWY FOR DEPARTURE (ATC/PRE) ....... REQUEST',
          '3. GIMBAL INITIAL CHECKS ............. PERFORM (OS)',
          '4. MISSIONS .......................... UPLOAD (PRI / MC)',
          '5. EMERGENCY MISSIONS ................ UPLOAD (PRI / MC)',
          '6. ON-BOARD PC CHECKS ................ EXECUTE (OS)',
          '   • Emergency missions UPLOADED',
          '   • Emergency mission Active',
          '   • Callsign / Squawk / Lat/Long',
          '   • Link lost squawk - 7400',
          '   • Link lost time - 120 000'
        ] 
      },
      { 
        id: 'before-start', 
        title: 'BEFORE START', 
        type: 'mixed', 
        content: {
          checklist: [
            '1. VOICE COMMS 1 ..................... CHECK (PRI / PRE)',
            '2. NAV LIGHTS ........................ CONFIRM (PRE)',
            '3. EXTER SETUP .................... CONFIRM (PRE)',
            '4. HANDSET ........................... ON (PRE)',
            '5. GREEN BOX CHANNEL ................. CONFIRM CHANNEL (PRE)',
            '6. 433MHZ ............................ ON / TEST (PRE)',
            '7. 868MHZ ............................ ON (PRE)',
            '8. SERVO & BRAKE TEST ................ REQUEST AND CONFIRM CH (PRI/PRE)',
            '9. STABILIZE AP CONTROL .............. TEST (PRI / PRE)',
            '10. PITOT COVER ON ................... CONFIRM (PRE)',
            '11. AIR SPEED CALIBRATION (<5 kt) .... PERFORM',
            '12. PITOT COVER ...................... REMOVE (PRE)',
            '13. IAS (>40 kt) ..................... TEST (PRI / PRE)',
            '14. ARM .............................. CONFIRM (MC), SET (PRI) & TEST (PRE)',
            '15. QNH .............................. SET (PRI) & REGISTER (MC)',
            '16. mBAR OFFSET ...................... SET (PRI) & REGISTER (MC)'
          ],
          table: {
            headers: ['Alt Rel (ft)', '60', '30', '15', '6', '3', '-3', '-6', '-15', '-30', '-60'],
            rows: [
              ['mBar offset', '-2.0', '-1.0', '-0.5', '-0.2', '-0.1', '0.1', '0.2', '0.5', '1.0', '2.0']
            ]
          }
        } 
      },
      { 
        id: 'engine-start', 
        title: 'ENGINE START', 
        type: 'checklist', 
        content: [
          '1. ELETRO OPTICAL & IR CAMERA CHK .... CONFIRM (OS)',
          '2. ENGINE SWITCH ..................... ON (PRI / MC)',
          '3. STARTER TRIGGER SWITCH ............ CONFIRM CLOCKWISE (PRE)',
          '4. STARTUP CLEARANCE (MC / ATC) ...... REQUEST',
          '5. ENGINE START ...................... PERFORM (PRE)',
          '6. CLOCK ............................. START (PRI) & REGISTER (MC)',
          '7. DEPARTURE BRIEFING (NPC 17/26) .... PERFORM'
        ] 
      },
      {
        id: 'departure-briefing',
        title: 'DEPARTURE BRIEFING',
        type: 'text',
        content: `**If Manual T/Off:**
• Descolagem manual na pista ___. PRE reporta "brakes off" e "airborn". PRI reporta "full throttle". OS vai reportando a IAS até indicação do PRE.
• Após T/O, volta pela dir/esq, transição em ___ a ___ pés, saída por ___ a ___ pés.

**Sem comunicações:** Antes dos 40kts, PRE aborta. Após 40kts, vai para o ar. OS reestabelece COMMS.
**PRE sem comandos:** Antes dos 40kts, PRE pede ”KILL ENGINE, KILL ENGINE, KILL ENGINE”. Após 40kts, à voz do PRE de “SEM COMANDOS, SEM COMANDOS, SEM COMANDOS”, farei FTH para a frente da aeronave.
**Outras anomalias:** Antes dos 40kts, à voz de “ABORT, ABORT, ABORT”, PRE faz idle e aplica travões. Preparo-me para cortar motor à voz do PRE de “KILL ENGINE, KILL ENGINE, KILL ENGINE”. Depois dos 40kts, se emergência de motor ou fogo, o PRE aterra na pista remanescente ou faz teardrop e aterra na pista contraria. Caso seja outra emergência, avalia-se no ar.

**If Auto T/Off:**
• Descolagem automática na pista ___, subida até ___ pés, volta pela dir/esq , saída por ___ a ___ pés. Farei o countdown 3 2 1 e “mission”. PRI reporta “full throttle”, OS vai reportando a IAS até indicação do PRE. PRE “brakes off” e “airborn”.
**Fogo, falha de motor ou potência (<5800 RPM):** À voz de “ABORT, ABORT, ABORT”, faço stabilize, o PRE controla a aeronave.`
      },
      { 
        id: 'engine-test', 
        title: 'ENGINE TEST', 
        type: 'checklist', 
        content: [
          'CAUTION: 1. Do not perform Engine Test below 80º or above 115º CHT.',
          'CAUTION: 2. Do not perform more than three (3) WOT tests.',
          'CAUTION: 3. WOT test should not take more than five (5) seconds.',
          '1. ENGINE TEST ....................... PERFORM (PRE) & REGISTER (MC)',
          '   • Ideal WOT: 5800-6200 RPM',
          '   • GEN: >34V',
          '   • Recommended idle: 2200-2600 RPM',
          '2. MIN THRT SETTING .................. ADJUST (PRI) & REGISTER (MC)',
          'NOTE: Get ATC/MC clearance for LINEUP / BACKTRACK'
        ] 
      },
      { 
        id: 'before-takeoff', 
        title: 'BEFORE TAKE OFF', 
        type: 'mixed', 
        content: {
          checklist: [
            '1. GPU ............................... DISCONNECT (PRE)',
            '2. LINE UP ........................... PERFORM (PRE)',
            '3. AREA CLEAR ........................ CONFIRM (PRE)',
            '4. AMP RF ............................ ON',
            '5. TRANSPONDER ....................... ON',
            '6. DEPARTURE CHECKS .................. PERFORM',
            '   • GPS / HDOP',
            '   • MODE',
            '   • HEADING (PFD vs Gimbal)',
            '   • ENGINE',
            '   • TIMEOUT',
            '   • ALT GUIDED',
            '   • PSU',
            '   • ANTENNAS',
            '   • MISSIONS',
            '   • TRANSPONDER',
            '   • AMP RF',
            '   • EMERGENCY RECOVERY SYSTEM',
            '7. T/OFF MISSION (IF AUTO T/OFF) ..... UPLOAD & CONFIRM (MC)',
            '8. DEPARTURE CLEARANCE (ATC / MC) .... REQUEST',
            '--- If Automatic T/Off ---',
            '9. BRAKES ............................ ON (PRE)'
          ],
          table: {
            title: 'T/OFF MISSION',
            headers: ['ID', 'TYPE', 'ALT TYPE', 'ALT / OTHERS', 'POSITION', 'DIST'],
            rows: [
              ['1', 'T/OFF', 'Relative to home', '200ft / 10°', 'HP', '-'],
              ['2', 'Normal', 'AMSL', 'HP Alt + 600ft', 'RWY HDG', '1NM']
            ]
          }
        } 
      },
      { 
        id: 'after-takeoff', 
        title: 'AFTER TAKE OFF', 
        type: 'checklist', 
        content: [
          '1. FLIGHT PARAMETERS ................. MONITOR',
          '2. ENGINE PARAMETERS ................. MONITOR',
          '3. ALT GUIDED ........................ AS REQUIRED',
          '4. FLY HOME .......................... AS REQUIRED',
          '5. TIMEOUT ........................... AS REQUIRED',
          '6. PMU ............................... MONITOR',
          '7. IFF (ADSB) ........................ CONFIRM',
          '8. PS3 CHECKLIST ..................... AS REQUIRED (OS)',
          '9. STREAMING CHECKLIST ............... AS REQUIRED (OS)',
          '10. EXTERNAL SET UP .................. AS REQUIRED',
          '11. COMMS ............................ AS REQUIRED'
        ] 
      },
      { 
        id: 'enroute', 
        title: 'ENROUTE', 
        type: 'checklist', 
        content: [
          '1. FLIGHT PARAMETERS ................. MONITOR',
          '2. ENGINE PARAMETERS ................. MONITOR',
          '3. FUEL QTY .......................... MONITOR (PRI) & REGISTER (MC)',
          '4. TIMEOUT ........................... AS REQUIRED',
          '5. QNH ............................... AS REQUIRED',
          '6. ALT GUIDED ........................ AS REQUIRED',
          '7. FLY HOME .......................... AS REQUIRED',
          '8. PMU ............................... MONITOR',
          '9. ANTENNAS .......................... AS REQUIRED',
          '10. EMERGENCY MISSIONS ............... AS REQUIRED',
          '11. RESTART MISSION .................. AS REQUIRED',
          '12. SAFETY/MIN ALT ................... AS REQUIRED',
          '13. GPS .............................. MONITOR'
        ] 
      },
      { 
        id: 'approach', 
        title: 'APPROACH', 
        type: 'checklist', 
        content: [
          '1. RWY FOR LANDING ................... REQUEST (PRE / ATC)',
          '2. QNH ............................... CONFIRM (MC) & SET (PRI)',
          '3. APP MISSION ....................... AS REQUIRED (PRI / MC)',
          '4. TIMEOUT ........................... AS REQUIRED',
          '5. RADIUS ............................ <= 300',
          '6. RESTART MISSION .................. ON',
          '7. COMMS 1 ........................... CHECK (PRI / PRE)',
          '8. EXTERNAL SETUP .................... CONFIRM (PRE)',
          '9. CHT ............................... MONITOR',
          '10. ALT GUIDED ....................... AS REQUIRED',
          '11. FLY HOME ......................... AS REQUIRED',
          '12. ANTENNAS ......................... MANAGE',
          '13. EMERGENCY MISSIONS ............... DISABLE',
          '14. SAFETY/MIN ALT ................... OFF',
          '15. BRAKES TEST ...................... REQUEST AND CONFIRM CH (PRI/PRE)',
          '16. ARRIVAL BRIEFING (NPC 23/26) ..... PERFORM'
        ] 
      },
      {
        id: 'arrival-briefing',
        title: 'ARRIVAL BRIEFING',
        type: 'text',
        content: `**If Manual Landing:**
• A aproximação será feita por ___ a ___ ft. Aterragem manual na pista ___, transição ___ a ___ ft.
• OS reportará IAS e “pista”. PRE reportará “touchdown” e “safe on the ground”.

**PRE sem comandos:** Antes da aterragem, à voz do PRE de “SEM COMANDOS, SEM COMANDOS, SEM COMANDOS” farei FTH para a frente da aeronave. Após aterragem à voz do PRE de ”KILL ENGINE, KILL ENGINE, KILL ENGINE” farei kill engine.
**Falha de comunicações:** Na base, final ou abaixo dos 400ft AGL, o PRE prossegue com a aterragem ou aborta. Acima dos 400ft AGL farei FTH para a frente da aeronave. OS reestabelecerá as comunicações.
• Vento de ___ º / ___ kts.

**If Automatic Landing:**
• A aproximação será feita por ___ a ___ ft. Aterragem automatica na pista ___.
• OS reportará IAS e “pista”. PRE reportará “touchdown” e “safe on the ground”, após isso farei a transição para stabilized.

**PRE sem comandos:** Antes da aterragem, à voz do PRE de “SEM COMANDOS, SEM COMANDOS, SEM COMANDOS” e farei ABORT LAND. Após aterragem à voz do PRE de KILL ENGINE, KILL ENGINE, KILL ENGINE” farei kill engine.
**Falha de comunicações:** Farei ABORT LAND. OS reestabece as comunicações.
• Vento de ___ º / ___ kts.`
      },
      { 
        id: 'before-manual-landing', 
        title: 'BEFORE MANUAL LANDING', 
        type: 'checklist', 
        content: [
          '1. APP MISSION ....................... EXECUTE',
          '2. ALT GUIDED ........................ AS REQUIRED',
          '3. LANDING CLEARANCE (ATC / MC) ...... REQUEST',
          '4. TRANSITION ........................ INFORM AND EXECUTE (PRI / PRE)'
        ] 
      },
      { 
        id: 'before-auto-landing', 
        title: 'BEFORE AUTOMATIC LANDING', 
        type: 'mixed', 
        content: {
          checklist: [
            '1. LIDAR ............................. UPLOAD & EXECUTE (PRI / MC)',
            '2. LIDAR & REL Alt (HP) .............. REGISTER (MC)',
            '3. mBAR OFF SET ...................... ADJUST',
            '4. ABORT LAND ........................ ENABLE',
            '5. FLARE ANGLE (7-8) ................. ADJUST',
            '6. PRE FLARE ......................... OFF',
            '7. AHL ............................... 600ft',
            '8. ALT GUIDED ........................ AS REQUIRED',
            '9. THROTTLE .......................... CONFIRM IDLE (PRE)',
            '10. BRAKES ........................... CONFIRM OFF (PRE)',
            '11. LAND MISSION ..................... UPLOAD & EXECUTE (PRI / MC)'
          ],
          tables: [
            {
              title: 'LIDAR SETUP',
              headers: ['ID', 'TYPE', 'ALT TYPE', 'ALT / OTHERS', 'POSITION', 'DIST'],
              rows: [
                ['1', 'Normal', 'Relative to home', '>50 ft', 'CENTER LINE', '600m before HP'],
                ['2', 'Normal', 'Relative to home', '>50 ft', 'CENTER LINE', '600m after HP']
              ]
            },
            {
              title: 'mBAR OFFSET',
              headers: ['Δ Lidar (ft)', '-15', '-12', '-9', '-6', '-3', '3', '6', '9', '12', '15'],
              rows: [
                ['Ajuste (mBar)', '-0.5', '-0.4', '-0.3', '-0.2', '-0.1', '0.1', '0.2', '0.3', '0.4', '0.5']
              ]
            },
            {
              title: 'LAND MISSION',
              headers: ['ID', 'TYPE', 'ALT TYPE', 'ALT / OTHERS', 'POSITION', 'DIST'],
              rows: [
                ['1', 'Normal', 'AMSL', 'HP Alt + 450ft', 'Base', '750m before final'],
                ['2', 'Normal', 'AMSL', 'HP Alt + 350ft', 'Final', '2000m before HP'],
                ['3', 'Normal', 'Relative to home', '100 ft', 'CENTER LINE', '650m before HP'],
                ['4', 'Normal', 'Relative to home', '100 ft', 'CENTER LINE', '600m before HP'],
                ['5', 'Land', 'Relative to home', '0 ft', 'CENTER LINE', '-']
              ]
            }
          ]
        } 
      },
      { 
        id: 'after-land', 
        title: 'AFTER LAND', 
        type: 'checklist', 
        content: [
          '1. KILL ENGINE ....................... ON REQUEST',
          '2. CLOCK ............................. STOP',
          '3. LANDING TIME ...................... REGISTER (MC)',
          '4. DISARM ............................ CONFIRM (MC) & SET (PRI)',
          '5. TRANSPONDER ....................... OFF',
          '6. GIMBAL ............................ OFF',
          '7. AMP RF ............................ OFF & INFORM',
          '8. FUEL .............................. REGISTER (MC)',
          '9. ANTENNAS .......................... DISCONNECT',
          '10. STC’s ............................. SET LOW POWER',
          '11. UAV .............................. OFF (PRE)',
          '12. EXTERNAL SETUP ................... OFF (PRE)',
          '13. GCS VIDEO FILE ................... AS REQUIRED',
          '14. GCS / GIMBAL / AC LOGBOOKS ....... REGISTER'
        ] 
      }
    ]
  },
  {
    id: 'SENSOR_OPERATOR',
    label: 'SENSOR OPERATOR',
    title: 'Sensor Operator Normal Procedures',
    items: [
      { 
        id: 'gimbal-checks', 
        title: 'GIMBAL INITIAL CHECKS', 
        type: 'checklist', 
        content: [
          '1. GIMBAL ............................ ON',
          '2. UAVISION CAM VIEWER ............... OPEN',
          '3. IP ................................ REFRESH & CONNECT',
          '4. GIMBAL CONTROLS ................... CHECK',
          '   • Right/Left Movement',
          '   • Up/Down Movement',
          '   • Zoom In & Out',
          '5. GIMBAL OFF ........................ AS REQUIRED',
          'NOTE: The gimbal should be switched off if the ETD is planned to be more than 10 minutes from the current time, or if the IAT exceeds 25°C.'
        ] 
      },
      { 
        id: 'onboard-pc', 
        title: 'ONBOARD PC CHECKS', 
        type: 'checklist', 
        content: [
          '1. VNC VIEWER ........................ OPEN',
          '2. ON-BOARD PC ....................... CHECK VALUES (OS)',
          '   • Emergency missions UPLOADED',
          '   • Emergency mission Active',
          '   • Callsign',
          '   • Squawk',
          '   • Lat / Long',
          '   • Link lost squawk - 7400',
          '   • Link lost time - 120 000',
          '3. VNC VIEWER ........................ CLOSE'
        ] 
      },
      { 
        id: 'eo-ir-camera', 
        title: 'ELECTRO OPTICAL & IR CAMERA', 
        type: 'checklist', 
        content: [
          '1. UAVISION CAMVIEWER ................ IP REFRESH & CONNECT',
          '2. FILE LOCATION ..................... MANAGE',
          '3. PHOTO / VIDEO FILE NAME ........... AS REQUIRED (AAMMMDD_...)',
          '4. PHOTO FOLDER ...................... CREATE & SELECT',
          '5. VIDEO FOLDER ...................... CREATE & SELECT',
          '--- Electro Optical ---',
          '6. SCREEN SIZE ....................... 1920x1080',
          '7. NAT RESOLUTION .................... AS REQUIRED',
          '8. FIT RESOLUTION .................... PERFORM',
          '9. ADVANCED BIT RATE ................. AS REQUIRED',
          '10. FILTERS .......................... AS REQUIRED',
          '--- IR Camera ---',
          '11. SCREEN SIZE ...................... 640x480',
          '12. NAT RESOLUTION ................... 640x480',
          'NOTE: 1. Video parameters may change. 2. Calibrate filter as needed.'
        ] 
      },
      { 
        id: 'streaming-ps3', 
        title: 'STREAMING & PS3', 
        type: 'checklist', 
        content: [
          '--- STREAMING ---',
          '1. OBS SOFTWARE ...................... OPEN',
          '2. IMAGE ............................. CHECK',
          '3. STREAMING ......................... AS REQUIRED',
          '4. RECEPTION ......................... CHECK',
          '--- PS3 ---',
          '1. LOG IN ............................ PERFORM',
          '2. ATD ............................... INFORM',
          '3. STREAMING ON ...................... INFORM',
          '4. ON STATION ........................ INFORM',
          '5. CHAT COMS ......................... MANAGE',
          '6. OFF STATION ....................... INFORM',
          '7. STREAMING OFF ..................... INFORM',
          '8. CHAT COMS ......................... CLOSE',
          '    • Callsign',
          '    • ATD',
          '    • ATA',
          '    • ON STATION',
          '    • OFF STATION',
          'EXAMPLE: KNIGT74 ATD 1200Z, ATA 1220Z, ATE 00H20, PRT006, 01ATR',
          '9. LOG OFF ........................... PERFORM'
        ] 
      },
      {
        id: 'controller-config',
        title: 'STANDART CONTROLLER CONFIGURATIONS',
        type: 'table',
        content: {
          headers: ['Input', 'Action'],
          rows: [
            ['Button 1 (A)', 'Clear target'],
            ['Button 2 (B)', 'Record vídeo'],
            ['Button 3 (X)', 'Stow'],
            ['Button 4 (Y)', 'Look to front'],
            ['Button 5', 'Filter selector'],
            ['Button 6 (R1)', 'Snapshot'],
            ['Button 7 (L1)', 'Mark target'],
            ['Axes 1 (L3)', 'Cam pitch'],
            ['Axes 2 (L3)', 'Cam yaw'],
            ['Axes 5 (R3)', 'Zoom']
          ]
        }
      }
    ]
  },
  {
    id: 'ENDURANCE',
    label: 'ENDURANCE',
    title: 'Calculadora de Endurance & Fuel',
    items: [
      {
        id: 'endurance-calc',
        title: 'ENDURANCE CALCULATOR',
        type: 'mixed',
        content: {
          text: 'Esta secção permite calcular a autonomia, o alcance (range) e o fuel restante ao chegar ao destino.'
        }
      }
    ]
  },
  {
    id: 'MISSION_FOLDER',
    label: 'MISSION FOLDER',
    title: 'Mission Folder & ORM Matrix',
    items: [
      { id: 'mf-page1', title: '1. GENERAL INFO & ENDURANCE', type: 'text', content: '' },
      { id: 'mf-page2', title: '2. CREW SHIFTS & QUALS', type: 'text', content: '' },
      { id: 'mf-page3', title: '3. BRIEFING & DEBRIEFING', type: 'text', content: '' },
      { id: 'mf-page4', title: '4. ORM RISK MATRIX', type: 'text', content: '' }
    ]
  },
  {
    id: 'MISSION_PLANNING',
    label: 'MISSION PLANNING',
    title: 'Mission Planning',
    items: [
      {
        id: 'mp-briefing-guide',
        title: 'BRIEFING GUIDE',
        type: 'image',
        content: ['/assets/briefing-guide-1.png', '/assets/briefing-guide-2.png']
      },
      {
        id: 'mp-mission-folder',
        title: 'MISSION FOLDER',
        type: 'image',
        content: [
          '/assets/mission-folder-1.png',
          '/assets/mission-folder-2.png',
          '/assets/mission-folder-3.png',
          '/assets/mission-folder-4.png'
        ]
      },
      {
        id: 'mp-wind-chart',
        title: 'WIND CHART',
        type: 'image',
        content: ['/assets/wind-chart.png']
      },
      {
        id: 'mp-config-icao',
        title: 'AIRCRAFT FLEET (CONFIG & ICAO CODES)',
        type: 'table',
        content: {
          headers: ['TAIL Nº', 'CONFIG.', 'ICAO CODE', 'AC NAME', 'BATTERY', 'FUEL TANK'],
          rows: [
            ['PRT001', 'Horizon', '497CD->0', 'ABRANTES01', '1H', '16L'],
            ['PRT002', 'Legacy', '497CD->1', 'BEJA02', '2H', '16L'],
            ['PRT003', 'Legacy', '497CD->2', 'COIMBRA03', '2H', '16L'],
            ['PRT004', 'Legacy', '497CD->3', 'DIVOR04', '2H', '16L'],
            ['PRT005', 'Legacy', '497CD->4', 'ESPINHO05', '2H', '16L'],
            ['PRT006', 'Legacy', '497CD->5', 'FARO06', '2H', '16L'],
            ['PRT007', 'Legacy', '497CD->6', 'GAIA07', '1H', '16L'],
            ['PRT008', 'Legacy', '497CD->7', 'HORTA08', '1H', '16L'],
            ['PRT009', 'Legacy', '497CD->8', 'ILHAVO09', '1H', '16L'],
            ['PRT010', 'Legacy', '497CD->9', 'JUROMENHA10', '1H', '16L'],
            ['PRT011', 'Legacy', '497CD->A', 'LAJES11', '1H', '16L'],
            ['PRT012', 'Horizon', '497CD->B', 'MACHICO12', '1H', '16L']
          ]
        }
      },
      {
        id: 'mp-callsign-cnl',
        title: 'CALLSIGN & CANCELLATION',
        type: 'mixed',
        content: {
          tables: [
            {
              title: 'CALLSIGN (DIVDIR MISSIONS)',
              headers: ['SITE', 'CALLSIGN', 'IFF', 'OBS'],
              rows: [
                ['LPOT', 'SHADW72', '5672', 'DAY FLIGHT'],
                ['LPBJ', 'SPOOK74', '5674', 'DAY FLIGHT'],
                ['LPMI', 'KNIGT76', '5676', 'DAY FLIGHT'],
                ['LPOT', 'SHADW73', '5673', 'NIGHT FLIGHT'],
                ['LPBJ', 'SPOOK75', '5675', 'NIGHT FLIGHT'],
                ['LPMI', 'KNIGT77', '5677', 'NIGHT FLIGHT'],
                [{text: 'NOTE: Valid for DIVDIR missions until the end of 2026.', colSpan: 4, center: true, italic: true}]
              ]
            },
            {
              title: 'CALLSIGN (OPER / INST / TRAINING)',
              headers: ['TYPE', 'CALLSIGN', 'IFF', 'OBS'],
              rows: [
                ['OPER FAP', 'SWORD**', '56**', 'DAY AND NIGHT FLIGHT'],
                ['OPER EXT', 'KNIGT**', '56**', 'DAY AND NIGHT FLIGHT'],
                ['INST; TRM; TRQ; TRU', 'CROW**', '56**', 'DAY AND NIGHT FLIGHT']
              ]
            },
            {
              title: 'CANCELLATION CODES (CNL)',
              rows: [
                ['CNL 11', 'AIRCRAFT UNAVAILABILITY'],
                ['CNL 12', 'MISSION EQUIPMENT / SENSOR UNAVAILABILITY'],
                ['CNL 13', 'WEAPON SYSTEM UNAVAILABILITY'],
                ['CNL 20', 'CREW UNAVAILABILITY'],
                ['CNL 31', 'WEATHER CONDITIONS – DEPARTURE AIRFIELD'],
                ['CNL 32', 'WEATHER CONDITIONS – ARRIVAL AIRFIELD'],
                ['CNL 33', 'WEATHER CONDITIONS – EN ROUTE'],
                ['CNL 34', 'WEATHER CONDITIONS – AREA OF OPERATIONS'],
                ['CNL 35', 'WEATHER CONDITIONS – TARGET'],
                ['CNL 40', 'BY THE MISSION BENEFICIARY'],
                ['CNL 51', 'OPERATIONAL REASONS – DEPARTURE AIRFIELD'],
                ['CNL 52', 'OPERATIONAL REASONS – TACTICAL COORDINATION'],
                ['CNL 53', 'OPERATIONAL REASONS – AIRSPACE RESTRICTIONS'],
                ['CNL 55', 'OPERATIONAL REASONS – OTHER'],
                ['CNL 60', 'LACK OF OVERFLIGHT AND/OR LANDING CLEARANCE']
              ]
            }
          ]
        }
      },
      {
        id: 'mp-airtasks',
        title: 'AIRTASK',
        type: 'table',
        content: {
          headers: ['Code', 'Description'],
          rows: [
            [{text: 'MISSION TYPE', colSpan: 2, bg: '#eee', bold: true}],
            ['00U / 80U / 90U', 'Training / Maintenance / Instruction at Home Base'],
            ['00A / 80A / 90A', 'Training / Maintenance / Instruction Away from Home Base'],
            ['40A', 'GND Operations'],
            ['45A', 'SEA Operations'],
            [{text: 'COURSES OF ACTION', colSpan: 2, bg: '#eee', bold: true}],
            ['AQUAL', 'Aircraft Qualification'],
            ['INST', 'Instruction'],
            ['ISR', 'Intelligence Surveillance & Reconnaissance'],
            ['MNT', 'Maintenance'],
            ['AMOV', 'Air Movement'],
            ['ADEM', 'Air Demostration'],
            [{text: 'COURSE OF ACTION TYPE', colSpan: 2, bg: '#eee', bold: true}],
            ['INST', 'Instruction'],
            ['OPER', 'Operational'],
            ['TRM', 'Qualification Maintenance Training'],
            ['TRQ', 'Qualification Training'],
            ['TRU', 'Standardization Training'],
            [{text: 'MISSION DESIGNATORS', colSpan: 2, bg: '#eee', bold: true}],
            ['00', 'Test or Training'],
            ['20', 'Fighter'],
            ['25', 'Fighter (Maritime)'],
            ['30', 'Attack'],
            ['35', 'Attack (Maritime)'],
            ['40', 'Reconnaissance'],
            ['45', 'Reconnaissance (Maritime)'],
            ['50', 'Transport'],
            ['55', 'Transport (Maritime)'],
            ['60', 'Combat Support SAR'],
            ['65', 'Combat Support SAR (Maritime)'],
            ['70', 'Training'],
            ['75', 'Training (Maritime)'],
            ['80', 'Maintenance'],
            ['90', 'Instruction']
          ]
        }
      },
      {
        id: 'mp-flight-plan',
        title: 'FLIGHT PLAN',
        type: 'mixed',
        content: {
          image: '/assets/flight-plan.png',
          checklist: [
            '--- SUBMISSION & AREAS ACTIVATION ---',
            'E-mail to LPPPARO@NAV.PT example:',
            '',
            '(FPL-SPRTN40-IM',
            '-1ZZZZ/L-GV/E',
            '-LPMI1000',
            '-N0051A050 DCT ZOPS DCT',
            '-LPOT0700',
            '-DOF/251203 REG/PRT004 CODE/497CD3 TYP/OGS42N PER/A',
            'STS/STATE OPR/PRT AIR FORCE NAV/GPS ADS B',
            'RMK/SSR3040 00A4658 UNMANNED AIRCRAFT RTE DCT',
            'N DCT N9 DCT N4 DCT N9 DCT N DCT',
            '-E/0900 P/TBN R/UE',
            '-A/GREY)',
            '915555555',
            '',
            '• Whenever there is activity in the R73 area (N, C or S), send an email on the day before to the Airspace Management Sector: CA.SECGEA@EMFA.GOV.PT',
            '• If there is an immediate need to activate the area, this may be tactically coordinated with EITA.'
          ]
        }
      },
      {
        id: 'mp-restricted-danger',
        title: 'RESTRICTED & DANGER AREAS',
        type: 'image',
        content: ['/assets/restricted-danger-1.png', '/assets/restricted-danger-2.png']
      },
      {
        id: 'mp-op-areas-pt',
        title: 'OPERATIONAL AREAS - PT',
        type: 'image',
        content: ['/assets/op-area-pt.png']
      },
      {
        id: 'mp-mef-north',
        title: 'OPERATIONAL AREAS - NORTH PT',
        type: 'mixed',
        content: {
          image: '/assets/op-area-north.png',
          table: {
            headers: ['AREAS', 'MEF (MSL)'],
            rows: [
              ['N', '4000\''],
              ['N1', '3100\''],
              ['N2', '4700\''],
              ['N3', '4700\''],
              ['N4', '5100\''],
              ['N5', '3200\''],
              ['N6', '4800\''],
              ['N7', '4800\''],
              ['N8', '4700\''],
              ['N9', '4200\''],
              ['N10', '4000\''],
              ['N11', '3600\''],
              ['N12', '4600\''],
              ['N13', '3500\''],
              ['N14', '3400\''],
              ['N15', '3100\''],
              ['N16', '4700\''],
              ['N17', '4100\''],
              ['N18', '2700\''],
              ['N19', '3800\''],
              [{text: 'NOTE: Transition Altitude 5000FT AMSL.', colSpan: 2, center: true, italic: true}]
            ]
          }
        }
      },
      {
        id: 'mp-mef-center',
        title: 'OPERATIONAL AREAS - CENTER PT',
        type: 'mixed',
        content: {
          image: '/assets/op-area-center.png',
          table: {
            headers: ['AREAS', 'MEF (MSL)'],
            rows: [
              ['C', '4000\''],
              ['C1', '3800\''],
              ['C2', '3800\''],
              ['C3', '5300\''],
              ['C4', '500\''],
              ['C5', '4000\''],
              ['C6', '4600\''],
              ['C7', '6600\''],
              ['C8', '3500\''],
              ['C9', '3800\''],
              ['C10', '3600\''],
              ['C11', '2300\''],
              ['C12', '1600\''],
              ['C13', '2400\''],
              ['C14', '2000\''],
              ['C15', '2300\''],
              ['C16', '1000\''],
              ['C17', '2400\''],
              ['C18', '2200\''],
              ['C19', '3400\''],
              ['C20', '500\''],
              ['C21', '600\''],
              ['C22', '3400\''],
              ['C23', '800\''],
              ['C24', '1500\''],
              [{text: 'R73 AREAS', colSpan: 2, bg: '#eee', bold: true, center: true}],
              ['R73CN', '2200\''],
              ['R73CC', '1300\''],
              ['R73CS', '1800\''],
              [{text: 'NOTE: Transition Altitude 4000FT AMSL.', colSpan: 2, center: true, italic: true}]
            ]
          }
        }
      },
      {
        id: 'mp-mef-south',
        title: 'OPERATIONAL AREAS - SOUTH PT',
        type: 'mixed',
        content: {
          image: '/assets/op-area-south.png',
          table: {
            headers: ['AREAS', 'MEF (MSL)'],
            rows: [
              ['S', '3000\''],
              ['S1', '1500\''],
              ['S2', '2200\''],
              ['S3', '1400\''],
              ['S4', '1700\''],
              ['S5', '-'],
              ['S6', '-'],
              ['S7', '1000\''],
              ['S8', '1100\''],
              ['S9', '600\''],
              ['S10', '-'],
              ['S11', '300\''],
              ['S12', '1300\''],
              ['S13', '1300\''],
              ['S14', '-'],
              ['S15', '400\''],
              ['S16', '1400\''],
              ['S17', '1600\''],
              ['S18', '-'],
              ['S19', '-'],
              ['S20', '1200\''],
              ['S21', '-'],
              ['S22', '-'],
              ['S23', '200\''],
              ['S24', '-'],
              ['S25', '-'],
              ['S26', '200\''],
              ['S27', '-'],
              ['S28', '-'],
              ['S29', '-'],
              ['S30', '-'],
              [{text: 'NOTE: Transition Altitude 4000FT AMSL.', colSpan: 2, center: true, italic: true}]
            ]
          }
        }
      },
      {
        id: 'mp-working-areas',
        title: 'WORKING AREAS - LPBJ',
        type: 'mixed',
        content: {
          image: '/assets/work-aerea-lpbj.png',
          table: {
            headers: ['AREAS', 'MEF (MSL)'],
            rows: [
              ['B1', '1000\''],
              ['B2', '1200\''],
              ['B3', '1200\''],
              ['B4', '1300\''],
              ['B5', '800\''],
              ['B6', '1300\''],
              ['B7', '1400\''],
              ['B8', '1000\''],
              ['B9', '1000\''],
              ['B10', '800\''],
              ['B11', '800\''],
              ['B12', '1400\''],
              ['B13', '1400\''],
              ['B14', '1000\''],
              ['B15', '800\''],
              ['B16', '1800\''],
              ['B17', '700\''],
              ['B18', '700\''],
              ['B19', '900\''],
              ['B20', '1000\''],
              ['B21', '1300\''],
              ['B22', '800\''],
              ['B23', '1600\''],
              ['B24', '1100\''],
              ['B25', '600\''],
              [{text: 'NOTE: Transition Altitude 4000FT AMSL.', colSpan: 2, center: true, italic: true}]
            ]
          }
        }
      },
      {
        id: 'mp-airspace',
        title: 'AIRSPACE - CLASS G',
        type: 'table',
        content: {
          headers: ['Provision', 'IFR', 'VFR'],
          rows: [
            ['Separation provided', 'Not provided', 'Not provided'],
            ['Service provided', 'Flight Information Service', 'Flight Information Service'],
            ['VMC Minima', 'Not applicable', 
              'At and Above FL100:\n• 8 KM visibility\n• 1500M horizontal and 300M vertical distance from cloud.\n\n' +
              'Below FL100 to 3000FT AMSL or 1000FT above terrain, whichever is the higher:\n• 5 KM visibility\n• 1500M horizontal and 300M vertical distance from cloud.\n\n' +
              'At and below 3000FT AMSL or 1000FT above terrain whichever is higher:\n• 5KM clear of cloud and in sight * of ground or water.'
            ],
            ['Speed limitation **', '250KT IAS below 3050M (10000FT) AMSL', '250KT IAS below 3050M (10000FT) AMSL'],
            ['Radio Communication', 'Continuous two-way', 
              'Within Lisboa FIR: Not required, except in ATZ and RMZ/TMZ in Lisboa FIR.\n\n' +
              'Within Santa Maria Oceanic FIR: Required.'
            ],
            ['ATC Clearance', 'Not required', 'Not required'],
            [{text: '* Helicopters at or below 3000 FT AMSL and clear of cloud and in sight of the surface may operate at a speed which, having regard to the visibility, is reasonable.\n' +
                    '** When the height of transition altitude is lower than 3050 M (10000 FT) AMSL, FL100 should be used in lieu of 10000 FT.\n\n' +
                    'Class G Airspace comprises: All Airspace not covered by classes A, C and D within the Lisboa FIR and Santa Maria Oceanic FIR.', colSpan: 3, italic: true}]
          ]
        }
      },
      {
        id: 'mp-sar-signals',
        title: 'TRANSITION ALTITUDES & SAR SIGNALS',
        type: 'mixed',
        content: {
          table: {
            title: 'TRANSITION ALTITUDES & TRANSITION LEVEL (QNH)',
            headers: ['Location', 'TA (FT)', '<942.2', '942.2-959.4', '959.5-977.1', '977.2-995.0', '995.1-1013.2', '1013.3-1031.6', '1031.7-1050.3', '>1050.3'],
            rows: [
              ['Cascais / Faro / Lisboa / Porto / Beja / Évora AD', '4000', '75', '70', '65', '60', '55', '50', '45', '40'],
              ['Madeira / Porto Santo AD', '5000', '85', '80', '75', '70', '65', '60', '55', '50'],
              ['Vila Real / Bragança AD', '8000', '115', '110', '105', '100', '95', '90', '85', '80']
            ]
          },
          image: '/assets/sar-signals.png'
        }
      },
      {
        id: 'mp-antenna-coverage',
        title: 'STC RANGE – 43NM',
        type: 'image',
        content: ['/assets/antenas-coverage.png']
      },
      {
        id: 'mp-aerodrome-charts',
        title: 'AERODROME CHARTS',
        type: 'image',
        content: [
          '/assets/lpot.png',
          '/assets/lpmi.png',
          '/assets/lpbj.jpg'
        ]
      },
      {
        id: 'mp-contacts',
        title: 'CONTACTS',
        type: 'table',
        content: {
          headers: ['LOCAL', 'POSITION', 'INT / EXT', 'OUTLOOK'],
          rows: [
            [{text: 'LPOT', colSpan: 1, bold: true}, 'MC', '590 481 / 912 573 229', 'e991.ao.adj@emfa.gov.pt'],
            ['', 'OPS', '590 457 / 912 741 326', ''],
            ['', 'COCKPIT', '502 981', ''],
            ['', 'CCSD', '502 033 / 263 740 147', '-'],
            [{text: 'LPMI', colSpan: 1, bold: true}, 'MC', '590 465 / 912 741 812', 'e991.ao.adj@emfa.gov.pt'],
            ['', 'OPS', '590 424 / 912 741 864', ''],
            ['', 'COCKPIT', '509 555 / 217 716 106', ''],
            ['', 'GNR', '278 201 000', '-'],
            ['', 'Diretor AD', '932 657 050', 'dir.aerodromo.lpmi@gmail.com'],
            [{text: 'LPBJ', colSpan: 1, bold: true}, 'MC', '590 455 / 912 741 767', 'e991.ao.adj@emfa.gov.pt'],
            ['', 'OPS', '590 458 / 912 741 842', ''],
            ['', 'COCKPIT', '550 554', ''],
            ['', 'CCSD', '550 092 / 284 314 692', '-'],
            [{text: 'OUTROS', colSpan: 1, bold: true}, 'EITA', '509 335 / 217 716 175', '-'],
            ['', 'OPS CA', '529 305 / 217 708 205', '-'],
            ['', 'CMDT GO21', '590 066 / 915 064 366', 'cfmtfa.go.cmdt@emfa.gov.pt'],
            ['', 'CMDT E991', '590 920 / 913 874 429', 'e991.cmdt@emfa.gov.pt'],
            ['', 'OFOPS E991', '590 874 / 919 425 747', 'e991.esqlhao@emfa.gov.pt'],
            ['', 'OPS E991', '502 986 / 263 740 135', 'e991.spo@emfa.gov.pt']
          ]
        }
      },
      {
        id: 'mp-detach-general',
        title: 'GENERAL DETACHMENTS CHECKLIST',
        type: 'checklist',
        content: [
          '1. Pedir NOTAM(s) (caso necessário) com 10 dias úteis de antecedência',
          '2. Pedir “tasking” da missão',
          '3. Solicitar à EMA Aeronaves para a missão',
          '4. Solicitar à EMA GCS Móvel/Portátil (caso necessário)',
          '5. Solicitar à EMA 1 kit de PRE completo',
          '6. Pedir Guias de Marcha',
          '7. Enviar e-mail para dat.spmissoes@emfa.gov.pt com o ficheiro "ANEXO PADM.xlsx" preenchido com as datas, local e dados dos militares (Em CC ldsimoes@emfa.gov.pt), para reservar as dormidas dos militares',
          '8. Fazer reserva no restaurante (verificar se existe contrato ativo). Caso não exista, solicitar restaurante da mesma forma descrita no ponto 7',
          '9. Solicitar à Logística um kit de transmissões para destacamento: 1 Telemóvel MC; 1 Kit “comms 1”; 3 Rádios “comms 2”; 1 Rádio aeronáutico',
          '10. Solicitar à Logística o kit noturno (caso necessário)',
          '11. Solicitar à Logística viatura(s) para a operação',
          '12. Verificar níveis de óleo, água, adblue e combustível da(s) viatura(s)',
          '13. Verificar boletim das viaturas',
          '14. Confirmar cartão Galp frota na(s) viatura(s)',
          '15. Pedir atrelado e matrícula (caso necessário)'
        ]
      },
      {
        id: 'mp-detach-lpbj',
        title: 'DETACHMENTS CHECKLIST - LPBJ',
        type: 'checklist',
        content: [
          '1. Coordinate air operations with Beja OPS',
          '2. Request NOTAM(s), if required, 10 working days in advance',
          '3. Request mission tasking',
          '4. Request aircraft from EMA for the mission',
          '5. Request Mobile/Portable GCS from EMA, if required',
          '6. Request one complete PRE kit from EMA',
          '7. Request movement orders',
          '8. Book accommodation',
          '9. Arrange meals',
          '10. Request a detachment communications Kit from Logistics: 1 MC mobile phone; 1 “Comms 1” Kit; 3 “Comms 2” radios; 1 aviation radio',
          '11. Request the night operations Kit from Logistics, if required',
          '12. Request vehicle(s) from Logistics for the operation',
          '13. Check the oil, coolant, AdBlue and fuel levels of the vehicle(s)',
          '14. Check the vehicle(s) logbook(s)',
          '15. Confirm the Galp fleet card(s) in the vehicle(s)',
          '16. Request a trailer and registration plate, if required'
        ]
      },
      {
        id: 'mp-detach-lpmi',
        title: 'DETACHMENTS CHECKLIST - LPMI',
        type: 'checklist',
        content: [
          '1. Request NOTAM(s), if required, 10 working days in advance',
          '2. Request mission tasking',
          '3. Request aircraft from EMA for the mission',
          '4. Request Mobile/Portable GCS from EMA, if required',
          '5. Request one complete PRE kit from EMA',
          '6. Request movement orders',
          '7. Send an email to dat.spmissoes@emfa.gov.pt with the completed "ANEXO PADM.xlsx" file, including the date, location and military personnel details (CC: ldsimoes@emfa.gov.pt), to arrange accommodation for military personnel (Preferred: Hotel D. Dinis, due to garage availability)',
          '8. Make a restaurant reservation (965 003 843). If NO contract is in place, request a restaurant following the procedure described in point 7',
          '9. Request the cockpit key from Logistics',
          '10. Request high-visibility vests from Logistics',
          '11. Request a detachment communications Kit from Logistics: 1 MC mobile phone; 1 “Comms 1” Kit; 3 “Comms 2” radios; 1 aviation radio',
          '12. Request the night operations Kit from Logistics, if required',
          '13. Request vehicle(s) from Logistics for the operation',
          '14. Check the oil, coolant, AdBlue and fuel levels of the vehicle(s)',
          '15. Check the vehicle(s) logbook(s)',
          '16. Confirm the Galp fleet card(s) in the vehicle(s)',
          '17. Request a trailer and registration plate, if required',
          '18. Contact the Director of Mirandela aerodrome (Sr. João Vinhais – 932657050) whenever entering or leaving the aerodrome, so that he can activate or deactivate the alarm',
          '19. Contact CA (CCSD) (509434) before entering and after leaving the aerodrome',
          '20. For all matters concerning the hangar, contact the President of the Mirandela Aeroclub (Sr. Edgar Vieira - 914170664)',
          '21. Use the “SALTO” app to unlock doors at the aerodrome'
        ]
      },
      {
        id: 'mp-night-flight',
        title: 'NIGHT FLIGHT SETUP',
        type: 'mixed',
        content: {
          image: '/assets/nf-lights.png',
          table: {
            headers: ['Posição', 'Localização', 'Finalidade'],
            rows: [
              ['Tripé 1', '10m antes da posição do PRE', 'Iluminação de zona de toque'],
              ['Tripé 2', '25m antes da posição do PRE', 'Iluminação de aproximação'],
              ['Tripé 3', '50m antes da posição do PRE', 'Iluminação de aproximação inicial'],
              ['Tripé 4', '10m depois da posição do PRE', 'Iluminação de zona de travagem'],
              [{text: 'As luzes devem ser colocadas de 25 em 25m nos limites laterais da pista, até aos 100m.', colSpan: 3, italic: true, center: true}]
            ]
          }
        }
      },
      {
        id: 'mp-emergency-day',
        title: 'EMERGENCY OF THE DAY',
        type: 'table',
        content: {
          headers: ['DAY', 'MONTH (1,3,5,7,9,11)', 'DAY', 'MONTH (2,4,6,8,10,12)'],
          rows: [
            ['1', 'ENGINE FAILURE FAR FROM AERODROME', '1', 'FIRE, SMOKE OR FUMES IN THE COCKPIT'],
            ['2', 'ENGINE FAILURE NEAR THE AERODROME', '2', 'COMMS FAILURE BETWEEN EXTERNAL AND INTERNAL PILOT'],
            ['3', 'ON BOARD FIRE', '3', 'EXTERNAL PILOT LOST CONTROL'],
            ['4', 'STRUCTURAL PROBLEM (WITHOUT C2)', '4', 'AIRSPEED LIMITATIONS'],
            ['5', 'STRUCTURAL PROBLEM (WITH C2)', '5', 'OPERATIONAL LIMITS'],
            ['6', 'ONBOARD GENERATOR FAILURE', '6', 'EVENTS FOR MANDATORY INSPECTION'],
            ['7', 'ERRATIC BEHAVIOUR', '7', 'ENGINE LIMITATIONS'],
            ['8', 'GPS FAILURE', '8', 'ENGINE FAILURE FAR FROM AERODROME'],
            ['9', 'BAROMETRIC ALTITUDE DEVIATION', '9', 'ENGINE FAILURE NEAR THE AERODROME'],
            ['10', 'LINK LOSS', '10', 'ON BOARD FIRE'],
            ['11', 'COCKPIT ENERGY FAILURE', '11', 'STRUCTURAL PROBLEM (WITHOUT C2)'],
            ['12', 'GCS FAILURE', '12', 'STRUCTURAL PROBLEM (WITH C2)'],
            ['13', 'FIRE, SMOKE OR FUMES IN THE COCKPIT', '13', 'ONBOARD GENERATOR FAILURE'],
            ['14', 'COMMS FAILURE BETWEEN EXTERNAL AND INTERNAL PILOT', '14', 'ERRATIC BEHAVIOUR'],
            ['15', 'EXTERNAL PILOT LOST CONTROL', '15', 'GPS FAILURE'],
            ['16', 'AIRSPEED LIMITATIONS', '16', 'BAROMETRIC ALTITUDE DEVIATION'],
            ['17', 'OPERATIONAL LIMITS', '17', 'LINK LOSS'],
            ['18', 'EVENTS FOR MANDATORY INSPECTION', '18', 'COCKPIT ENERGY FAILURE'],
            ['19', 'ENGINE LIMITATIONS', '19', 'GCS FAILURE'],
            ['20', 'ENGINE FAILURE FAR FROM AERODROME', '20', 'FIRE, SMOKE OR FUMES IN THE COCKPIT'],
            ['21', 'ENGINE FAILURE NEAR THE AERODROME', '21', 'COMMS FAILURE BETWEEN EXTERNAL AND INTERNAL PILOT'],
            ['22', 'ON BOARD FIRE', '22', 'EXTERNAL PILOT LOST CONTROL'],
            ['23', 'STRUCTURAL PROBLEM (WITHOUT C2)', '23', 'AIRSPEED LIMITATIONS'],
            ['24', 'STRUCTURAL PROBLEM (WITH C2)', '24', 'OPERATIONAL LIMITS'],
            ['25', 'ONBOARD GENERATOR FAILURE', '25', 'EVENTS FOR MANDATORY INSPECTION'],
            ['26', 'ERRATIC BEHAVIOUR', '26', 'ENGINE LIMITATIONS'],
            ['27', 'GPS FAILURE', '27', 'ENGINE FAILURE FAR FROM AERODROME'],
            ['28', 'BAROMETRIC ALTITUDE DEVIATION', '28', 'ENGINE FAILURE NEAR THE AERODROME'],
            ['29', 'LINK LOSS', '29', 'ON BOARD FIRE'],
            ['30', 'COCKPIT ENERGY FAILURE', '30', 'STRUCTURAL PROBLEM (WITHOUT C2)'],
            ['31', 'GCS FAILURE', '31', 'STRUCTURAL PROBLEM (WITH C2)']
          ]
        }
      },
      {
        id: 'mp-mmel',
        title: 'MASTER MINIMUM EQUIPMENT LIST (MMEL)',
        type: 'checklist',
        content: [
          '1. UAV',
          '2. Cockpit (Main GCS, Backup GCS, EO station, Server station, VHF radio, Internet Switch, Internet Router, UPS, Emergency Generator, Fire Extinguisher)',
          '2. Mobile Cockpit (Main GCS, Backup GCS, EO station, Server station, VHF radio, Internet Switch, Internet Router, UPS, Main Power Station, Backup Power Station, Emergency Generator, Fire Extinguisher)',
          '2. Portable Cockpit (Main GCS, Backup GCS, EO station, Server station, VHF radio, Internet Switch, Internet Router, UPS, Emergency Generator, Fire Extinguisher)',
          '3. EO Sensor (Gimbal) / Gimbal Dummy',
          '4. AIS',
          '5. PRE Kit (2x PRE Controllers, 2x Power supply boxes, 2x Communications boxes, Cabling, Power Station, Emergency Generator, Starter, Fire Extinguisher, First Aid Kit, High-visibility vest)',
          '6. STC Antenna',
          '7. Omni Antenna / Omni Amp',
          '8. Weather Station',
          '9. Runway Lighting (Tactical runway lighting Kit)'
        ]
      },
      {
        id: 'mp-mel',
        title: 'MINIMUM EQUIPMENT LIST (MEL)',
        type: 'table',
        content: {
          headers: ['FLIGHT', 'TRQ', 'ISR', 'HO / TO'],
          rows: [
            ['UAV', 'X', 'X', 'X'],
            ['COCKPIT / MOBILE COCKPIT / PORTABLE COCKPIT', 'X', 'X', 'X2'],
            ['EO SENSOR (GIMBAL)', 'X (Gimbal or Dummy)', 'X', 'X'],
            ['GIMBAL DUMMY', 'X (Gimbal or Dummy)', '', ''],
            ['PRE KIT', 'X', 'X', 'X'],
            ['STC', 'X', 'X', 'X2'],
            ['OMNI / OMNI AMP', 'X', 'X', 'X2'],
            ['WEATHER STATION', 'X', 'X', 'X']
          ]
        }
      },
      {
        id: 'mp-system-status',
        title: 'SYSTEM STATUS INDICATORS',
        type: 'mixed',
        content: {
          image: '/assets/status-systems.png',
          table: {
            headers: ['#', 'System Component'],
            rows: [
              ['1', 'ONBOARD PC'],
              ['2', 'EXTERNAL TO SERIAL CONVERTER 1'],
              ['3', 'EXTERNAL TO SERIAL CONVERTER 2'],
              ['4', 'ONBOARD ROUTER'],
              ['5', 'STORM COMM COMMUNICATION BOARD'],
              ['6', 'ANTENNA OMNI'],
              ['7', 'OMNI AMP'],
              ['8', 'STORM COMM'],
              ['9', 'EMERGENCY RECOVERY'],
              ['10', 'NOT IN USE 11'],
              ['11', 'ADSB'],
              ['12', 'TRANSPONDER COMMUNICATION'],
              ['13', 'LINK TO PC SERVER'],
              ['14', 'LINK TO STORM COMM COMMUNICATOR'],
              ['15', 'LINK TO STORM COMM COMMUNICATOR'],
              ['16', 'LINK TO LINK CONTROLLER'],
              ['17', 'NOT IN USE'],
              ['18', 'NOT IN USE']
            ]
          }
        }
      },
      {
        id: 'mp-gcs-internals',
        title: 'GCS INTERNAL COMPONENTS',
        type: 'image',
        content: ['/assets/gcs-internal-components.png']
      }
    ]
  },
  {
    id: 'HANDOVER_TAKEOVER',
    label: 'HANDOVER / TAKEOVER',
    title: 'Handover / Takeover Checklist',
    items: [
      {
        id: 'hoto-coord',
        title: 'COORDINATION BEFORE FLIGHT',
        type: 'checklist',
        content: [
          'HANDOVER/TAKEOVER POSITION',
          'EMERGENCY MISSIONS',
          'AREA FILES',
          'HOME POINT'
        ]
      },
      {
        id: 'hoto-handover',
        title: 'HANDOVER GCS',
        type: 'checklist',
        content: [
          '1. GCS CONFIGS FOR HANDOVER ........... CHECK',
          '2. READY TO TRANSMIT FLIGHT DATA ...... CONFIRM'
        ]
      },
      {
        id: 'hoto-takeover',
        title: 'TAKEOVER GCS',
        type: 'checklist',
        content: [
          '1. GCS SITE SETUP ..................... PREFORM',
          '2. ADSB & PS3 ......................... MONITOR',
          '3. COCKPIT SOFTWARE ................... RUN',
          '4. COMMS MECHANICAL CONTROL (STC) ..... SET HIGH POWER',
          '5. STC AUTO MODE ...................... OFF',
          '6. POINT STC TO HANDOVER AZIMUTE ...... PREFORM',
          '7. STC AUTO MODE ...................... ON',
          '8. SOFTWARE CONNECT ................... ENGAGE',
          '9. SAFETY & MIN ALTITUDE .............. ACTIVATE',
          '10. READY TO RECEIVE FLIGHT DATA ...... CONFIRM'
        ]
      },
      {
        id: 'hoto-voice',
        title: 'VOICE COORDINATION BETWEEN COCKPITS',
        type: 'checklist',
        content: [
          '1. TIMERS ............................. SINCHRONIZE',
          '2. FLIGHT DATA ........................ SHARE AND REGISTER',
          '--- COCKPITS READY FOR HO/TO ............... CONFIRM ---',
          '3. HANDOVER COCKPIT ................... DISCONNECT FROM UAV',
          '4. HANDOVER COCKPIT ................... INFORM "COMMUNICATION LOST"',
          '5. TAKEOVER COCKPIT ................... CONNECT ANTENA TO UAV',
          '6. TAKEOVER COCKPIT ................... CONFIRM CONNETED TO UAV',
          '7. TAKEOVER COCKPIT ................... UPDATE PARAMETERS',
          '8. TAKEOVER COCKPIT ................... APPLY FLIGHT DATA',
          '9. TAKEOVER COCKPIT ................... SET HOME POINT @ "PRE" POSITION',
          '10. TAKEOVER COCKPIT .................. EMERGENCY MISSION AS REQUIRED',
          '11. TAKEOVER COCKPIT .................. DOWNLOAD NORMAL MISSION AS REQUIRED',
          '--- HANDOVER / TAKEOVER CONFIRMED ---',
          '• HANDOVER / TAKEOVER TIME ............ REGISTER',
          '• ADSB & ANTENNA SIGNAL ............... MONITOR',
          '• FLIGHT PLAN/REPORT & FILL LOGS ...... COMPLETE'
        ]
      },
      {
        id: 'hoto-data',
        title: 'FLIGHT DATA (HO/TO)',
        type: 'table',
        content: {
          headers: ['Parameter', 'HO', 'TO'],
          rows: [
            ['SQUAWK CODES & LOST LINK 7400', '', ''],
            ['SAFETY ALT\'S', '', ''],
            ['THROTTLE MIN', '', ''],
            ['CRUISE SPEED', '', ''],
            ['TIMEOUT 120s', '', ''],
            ['QNH', '', ''],
            ['mBar OFFSET', '', ''],
            ['MISSION ALT OFFSET', '', ''],
            ['RADIUS', '', ''],
            ['ALT GUIDED', '', ''],
            ['FLY HOME ALT AMSL', '', ''],
            ['INITIAL HOME ALT', '', ''],
            ['FUEL QUANTITY & AUTONOMY FOR MISSION', '', ''],
            ['HANDOVER / TAKEOVER TIME', '', '']
          ]
        }
      }
    ]
  },
  {
    id: 'CRASH_RESPONSE',
    label: 'CRASH RESPONSE',
    title: 'Crash Response Plans',
    items: [
      {
        id: 'crp-controlled',
        title: 'AERODROMO MILITAR CONTROLADO',
        type: 'checklist',
        content: [
          'NOTE: Manter a calma. Passar a informação de uma maneira Curta, Clara e Concisa.',
          '1. Informar a TWR por rádio (que por sua vez aciona o SPA): O quê? Quando? Onde? Outros elementos julgados úteis.\n   Ex: "Crash do SPOOK02 contra uma carrinha na interseção do TWY H com o TWY F, há cerca de 1 minuto atrás."',
          '2. Informar OFOPS / CMDT ESQ.;',
          '3. Informar OPS CA;',
          '4. Informar EITA;',
          '5. Informar CRC;',
          '6. Informar MIP, se for missão no âmbito do interesse público;',
          '7. Deslocação até ao local com EMA, coordenada com chefe de socorro;',
          '8. Preservar o local do incidente (EPR:EMA);',
          '9. Informar GPA CFMTFA;',
          '10. Efetua o reporte através do preenchimento da Divulgação Inicial de Ocorrência (DIVOC), no Sistema Integrado de Prevenção de Acidentes (SIPA). E relatório da Autoridade Aeronáutica Nacional (AAN).'
        ]
      },
      {
        id: 'crp-uncontrolled',
        title: 'AERODROMO MILITAR NÃO CONTROLADO',
        type: 'checklist',
        content: [
          'NOTE: Manter a calma. Passar a informação de uma maneira Curta, Clara e Concisa. (R73C)',
          '1. Informar o CCSD, que irá informar a GNR se queda fora do aeródromo e acionar outros meios externos se necessário: O quê? Quando? Onde? Outros elementos julgados úteis.\n   Ex: "Crash do SPRTN67, na localidade X, a Este do aeródromo perto de uma área de painéis solares, nas coordenadas LAT XXX e LON XXX, há cerca de 5 min, a prosseguir para o local (se dentro do aeródromo) / para o ponto de encontro (se fora do aeródromo)".',
          '2. Informar OFOPS / CMDT ESQ.;',
          '3. Informar OPS CA;',
          '4. Informar EITA;',
          '5. Informar CRC;',
          '6. Informar MIP, se for missão no âmbito do interesse público;',
          '7. Coordenar canal rádio a utilizar na busca (1 rádio por viatura);',
          '8. Deslocação até ao local com EMA, seguindo CCSD;',
          '9. Preservar o local do incidente (EPR:EMA);',
          '10. Informar GPA CFMTFA;',
          '11. Efetua o reporte através do preenchimento da Divulgação Inicial de Ocorrência (DIVOC), no Sistema Integrado de Prevenção de Acidentes (SIPA). E relatório da Autoridade Aeronáutica Nacional (AAN).'
        ]
      },
      {
        id: 'crp-civil',
        title: 'PROXIMIDADES DE AERODROMO CIVIL ou LONGE DE AERODROMO',
        type: 'checklist',
        content: [
          'NOTE: Manter a calma. Passar a informação de uma maneira Curta, Clara e Concisa.',
          '1. Se ocorrência fora do aeródromo em que estamos a operar, informar as Forças Segurança do Local do Crash: O quê? Quando? Onde? (utilizar última coordenada que aparece na GCS) Outros elementos julgados úteis.\n   Ex: "Fala o TEN XX, da FAP. Estávamos a operar um drone no aeródromo de Mirandela e ele caiu perto da localidade X, nas coordenadas LAT XXX e LON XXX, há cerca de 10 minutos. O drone pesa cerca de 40 kg e levava X Litros de gasolina."',
          '2. Informar frequência local;',
          '3. Informar OFOPS / CMDT ESQ.;',
          '4. Informar OPS CA;',
          '5. Informar EITA;',
          '6. Informar CRC;',
          '7. Informar MIP, se for missão no âmbito do interesse público;',
          '8. Deslocação até ao local com EMA, coordenada, se aplicável, com chefe de socorro;',
          '9. Preservar o local do incidente (EPR:EMA);',
          '10. Informar GPA CFMTFA;',
          '11. Efetua o reporte através do preenchimento da Divulgação Inicial de Ocorrência (DIVOC), no Sistema Integrado de Prevenção de Acidentes (SIPA). E relatório da Autoridade Aeronáutica Nacional (AAN).'
        ]
      },
      {
        id: 'crp-contacts',
        title: 'LISTA DE CONTACTOS (CRP)',
        type: 'table',
        content: {
          headers: ['Entidade', 'Contactos'],
          rows: [
            ['CMDT ESQ.', '502 991 / 590 920'],
            ['OFOPS', '502 985 / 590 874'],
            ['OPS CA', '529 305'],
            ['MIP (Missões de Interesse Público)', '529 048 / 529 047 / 529 069'],
            ['EITA (Esquadrilha Independente de Tráfego Aéreo)', '509 335 / 590 710'],
            ['CRC (Centro de Relato e Controlo)', '529 052'],
            ['GPA (Gabinete de Prevenção de Acidentes)', '502 015 / 502 016'],
            ['CCSD (LPOT)', '502 033 / 502 112 / 263 740 147'],
            ['Mecânico de Linha', '910 708 456']
          ]
        }
      }
    ]
  },
  {
    id: 'COMUNICATIONS',
    label: 'COMUNICATIONS',
    title: 'Comunications Script & Info',
    items: [
      {
        id: 'c-tables',
        title: 'COMMUNICATIONS TABLES (C 3/16 - C 5/16)',
        type: 'image',
        content: [
          '/assets/comms-table-page3.png',
          '/assets/comms-table-page4.png',
          '/assets/comms-table-page5.png'
        ]
      },
      {
        id: 'c-aerodrome-info',
        title: 'COMMS – AERODROME INFORMATION',
        type: 'text',
        content: `**Ota GND, TITAN01**, Request aerodrome information.

**TITAN01, Ota GND**, RWY in use 35, WIND 330/15, temperature 19 degrees, QNH 1014, no traffic reported.

**Ota GND, TITAN01**, RWY in use 35, WIND 330/15, QNH 1014, no traffic reported.`
      },
      {
        id: 'c-start-up',
        title: 'COMMS – START UP',
        type: 'text',
        content: `Antes de iniciar qualquer movimento com a aeronave devemos pedir para iniciar motores:
• **Start up approved**
• **Start up at (time)**
• **Start up at own discretion**
• **Standby for Start up**

--- **Aeródromo Não Controlado** ---
**All stations**, TITAN01 starting up APRON A.

--- **Aeródromo Controlado** ---
**Ota GND, TITAN01**, APRON A, request start up.
**TITAN01, Ota GND**, start up approved.
**Start up approved**, TITAN01.`
      },
      {
        id: 'c-taxi',
        title: 'COMMS – TAXI',
        type: 'text',
        content: `Opções de Pedido:
• Request taxi
• Request detailed taxi instructions
• Request backtrack

Respostas/Ações Comuns:
• Giving way to...
• Expediting
• Slowing down
• Holding position
• Holding short

--- **Aeródromo Não Controlado** ---
**All stations**, TITAN01 taxiing to holding point F RWY 35 via B.

--- **Aeródromo Controlado** ---
**Ota GND, TITAN01**, Apron A, request taxi RWY 35.
**TITAN01, Ota GND**, Taxi to holding point F RWY 35 via B, H and F.
**Ota GND, TITAN01**, Taxi to holding point F RWY 35 via B, H and F.`
      },
      {
        id: 'c-clearance',
        title: 'COMMS – CLEARANCE',
        type: 'text',
        content: `Pedidos e Autorizações:
• Request ATC clearance
• Request ATC clearance with request
• (name of unit) **CLEARS** (aircraft call sign)
• (aircraft call sign) **CLEARED TO**

**FROM** (location) **TO** (location), followed as necessary by:
• **DIRECT**
• **VIA** (route and/or significant points)
• **VIA FLIGHT PLANNED ROUTE**

--- **Aeródromo Não Controlado** ---
**All stations**, TITAN01 taking off RWY 35, after departure climbing to 1500 feet before turning right inbound EP.

--- **Aeródromo Controlado** ---
**Ota GND, TITAN01**, Request ATC Clearance.
**TITAN01**, CLEARED TO WORK AREA, VIA EP, 2000’, SQUAWK 5501, Ota APP 135.750.

--- **Lx Control Example** ---
**Lx CONTROL**, CLEARS TITAN01, FROM LPOT TO LPMR VIA FPR, FL050, SQUAWK 5501, Lx APP 119.4.
**Lx CONTROL**, CLEARS TITAN01, FROM LPOT TO LPMR VIA FPR, FL050, SQUAWK 5501, Lx APP 119.4, TITAN01.`
      },
      {
        id: 'c-departure',
        title: 'COMMS – DEPARTURE',
        type: 'text',
        content: `Frases de Partida / Respostas:
• Report when ready for departure
• Are you ready for departure
• Are you ready for immediate departure
• Ready for departure
• Take off immediately or vacate runway (instruções)
• Take off immediately or hold short of runway

--- **Instruções Após Descolagem** ---
• After departure turn (right/left or climb)
• Right (or left) turn approved
• Continue runway heading (instruções)
• Track extended centre line (instruções)
• Climb straight ahead (instruções)

--- **Abortar Descolagem** ---
• Hold position, cancel take-off I say again cancel take off ("why")
• **Holding**
• Stop immediately (repeat callsign) stop immediately
• **Stopping**

--- **Exemplo de Comunicação de Partida** ---
**Ota GND, TITAN01**, when ready for departure contact Ota TWR on 118.415.
**TITAN01, Ota GND**, wilco, when ready for departure contact Ota TWR on 118.415.

**TITAN01**, line up RWY 35.
**Ota TWR**, lining up RWY 35, TITAN01.

**Ota TWR, TITAN01**, ready for departure.
**Ota GND, TITAN01**, holding short RWY 35.

**TITAN01**, wind 330/15, Clear for take-off, RWY 35.
---
**TITAN01**, after departure climb straight ahead until 1500 feet before turning right, RWY 35, cleared for take-off.
**Ota TWR**, Clear for take-off RWY 35, TITAN01.
---
**TITAN01**, cancel take-off I SAY AGAIN cancel take-off due to unknown vehicle on RWY.
**Holding**, TITAN01.
---
**TITAN01**, Ota TWR, Stop immediately TITAN01 stop immediately.
**Stopping**, TITAN01.`
      },
      {
        id: 'c-enroute',
        title: 'COMMS – ENROUTE',
        type: 'text',
        content: `--- **Subir, Descer & Reportes Ops Normais** ---
• Climb / Descend
• Avoid area
• Report Normal Operations (every 30 minutes)

--- **Alteração de Altitude** ---
• Maintain (altitude/nível) until passing (ponto/hora)
• Maintain (altitude/nível) until further advised
• Maintain block (altitude/nível) to (altitude/nível)
• Request traffic information (traffic is...) or (no reported traffic)
• Stop climbing (or descending) at (altitude/nível)
• Continue climb (or descent) until passing (altitude/nível)
• Expedite climb (or descent) until passing (altitude/nível)

--- **Exemplos de Comunicação** ---
**Ota TWR**, EP 2000 feet.
**TITAN01**, turn right inbound eco point 2000 feet, report EP.

**TITAN01**, fly inbound working area, climb 3000 feet, contact Lisboa Information 123.755.
**TITAN01**, fly inbound working area, climb 3000 feet, contact Ota APP 132.705.

**Fly inbound working area, climb 3000 feet, contact Lisboa Information 123.755**, TITAN01.
**Fly inbound working area, climb 3000 feet, contact Ota APP 132.705**, TITAN01.`
      },
      {
        id: 'c-approach',
        title: 'COMMS – APPROACH',
        type: 'text',
        content: `--- **Aeródromo Não Controlado** ---
**All stations**, TITAN01 2NM north the field 2000 feet joining short right downwind RWY 35 for full stop landing.

--- **Aeródromo Controlado** ---
**Ota APP, TITAN01**, starting RTB.
**TITAN01, Ota APP**, wilco, maintain 3000 feet inbound Ota airfield, I will coordinate with Ota TWR.
**Maintain 3000 feet inbound Ota airfield**, TITAN01.

**TITAN01**, descend 2000 feet inbound EP, contact Ota TWR 118.415.
**Descend 2000 feet inbound EP, contact Ota TWR 118.415**, TITAN01.`
      },
      {
        id: 'c-landing-circuit',
        title: 'COMMS – LANDING & CIRCUIT POSITIONS',
        type: 'text',
        content: `--- **Comandos e Instruções Visuais** ---
• Circle the aerodrome
• Orbit (right or left)
• Make another orbit / circuit
• Hold visual over (posição/localidade)
• Join/Report (posição no circuito) (pista em uso) (vento) (QNH) (informação de tráfego)
• Make straight-in approach (pista em uso) (vento) (QNH) (informação de tráfego)

--- **Posições no Circuito / Aproximação** ---
• Make short approach
• Make long approach (or Extend downwind)
• Report base leg (or Final)
• Continue approach (prepare for possible go around)
• Go around (going around)

--- **Operações SSR (Squawk)** ---
• Squawk Ident (operate the special identification feature i.e. press the ident button)
• Squawk Standby (switch to standby)
• Squawk Mayday (select emergency code 7700)

--- **Exemplos de Comunicação** ---
**Ota TWR, TITAN01**, 2000 feet 1NM north of EP for full stop landing.
**TITAN01, Ota TWR**, Number One, join right downwind RWY 35, wind 210/10, QNH 1013.
**Number One, join right downwind RWY 35, QNH 1013**, TITAN01.

**TITAN01, Ota TWR**, make one orbit by the right, traffic is UAV joining left base leg RWY 35, same altitude.
**All stations**, TITAN01 RWY 35 vacated.
**TITAN01**, wind 330/15, Clear to land RWY 35.

**TITAN01, Ota TWR**, Go Around.
**Ota TWR, TITAN01**, Going Around.

**TITAN02, Ota TWR**, Number Two, Extend right downwind, traffic OGS42 on final RWY 35.
**TITAN01, Ota TWR**, Report Base Leg / Final.
**Ota TWR, TITAN01**, FINAL RWY 35.`
      },
      {
        id: 'c-emergency',
        title: 'COMMS – EMERGENCY',
        type: 'text',
        content: `--- **Declarar Emergência** ---
• **Mayday Mayday Mayday** (Distress / Emergência)
• **Pan-Pan Pan-Pan Pan-Pan** (Urgency / Urgência)
• Declare Emergency
• Request mother language (se necessário)

--- **Códigos Transponder** ---
• **7700** – Emergência (Mayday)
• **7600** – Falha de Rádio (Comms Failure)
• **7500** – Interferência Ilícita (Hijack)

--- **Informação de Emergência (Estrutura do Reporte)** ---
1. Name of the station addressed (se tempo e circunstâncias permitirem)
2. Callsign of the aircraft
3. The nature of the distress condition (tipo de emergência ou urgência)
4. Intentions
5. Present position, level (altitude/nível) and heading
6. Persons on board (POB) and fuel available

--- **Terminar Emergência** ---
• **Traffic Distress ended**

--- **Exemplo de Transmissão de Emergência** ---
**MAYDAY MAYDAY MAYDAY, Ota TWR, TITAN01**, engine on fire making forced landing 20 miles south of the field, passing 2000 feet, heading 360.

**TITAN01, Ota TWR**, roger MAYDAY, wind at Ota 350 degrees 10 knots, QNH 1012.`
      }
    ]
  },

  {
    id: 'AR5_NOC',
    label: 'AR5 NOC',
    title: 'AR5 Normal Operations Checklist',
    items: [
      {
        id: 'ar5-noc-resume',
        title: '0. FLIGHT RESUME',
        type: 'ar5_noc_resume',
        content: {}
      },
      {
        id: 'ar5-noc-pre-flight',
        title: '1. PRE-FLIGHT',
        type: 'ar5_noc_checklist',
        content: [
          { num: '0', item: "Daily Briefing / I’M SAFE", action: "Conducting the Daily Briefing and the I'M SAFE Procedure", redRisk: false },
          { num: '1', item: "UAS GEO ZONES (ANAC)", action: "Consult to check that there are no conflict areas https://dnt.anac.pt/mapa.html\nCopy.Json file name:", redRisk: true },
          { num: '2', item: "ProCiv (Civil Protection)", action: "Consult to check that there are no emergency response efforts ongoing inside flight areas", redRisk: true },
          { num: '3', item: "Consult NOTAM", action: "Consult active NOTAM’s from NAV.pt", redRisk: true },
          { num: '4', item: "Contact LISBOAMIL to request the activation of flight areas", action: "Active flight areas", redRisk: false },
          { num: '5', item: "When activating Areas or Corridors request the assignment of a specific transponder code", action: "Assigned transponder code", redRisk: true },
          { num: '6', item: "Pre-Delivery Inspection", action: "Complete\nObservations:", redRisk: true },
          { num: '7', item: "Remote ID", action: "Switch ON. Check that everything is OK.", redRisk: true },
          { num: '8', item: "Data Link & Tracker", action: "ON", redRisk: true },
          { num: '9', item: "Browser", action: "Check local radio settings", redRisk: true },
          { num: '10', item: "VPN", action: "ON", redRisk: true },
          { num: '11', item: "AWS Remote Desktop", action: "Start all (telemetry and OBC)", redRisk: true },
          { num: '12', item: "Coms Check", action: "OK", redRisk: true },
          { num: '13', item: "EPU and Wheel Chocks", action: "Check EPU ON and Chocks fitted", redRisk: true },
          { num: '14a', item: "Technician Handover: Aircraft OK", action: "Aircraft OK", redRisk: true },
          { num: '14b', item: "Technician Handover: Fuel Quantity", action: "Ask MT & Log (L)", redRisk: true },
          { num: '14c', item: "Technician Handover: Take Off Weight", action: "Ask MT & Log (Kg)", redRisk: true },
          { num: '15a', item: "SPC Checklist: Complete", action: "Complete", redRisk: true },
          { num: '15b', item: "SPC Checklist: Configuration Check", action: "Correct Model, Trims, Screen locked, battery voltage (V)", redRisk: true },
          { num: '16a', item: "Aircraft Level: Pitch", action: "+- 5 degrees pitch", redRisk: true },
          { num: '16b', item: "Aircraft Level: Roll", action: "+-5 degrees roll", redRisk: true },
          { num: '17', item: "Pitot Cover", action: "Fitted", redRisk: true },
          { num: '18', item: "Aircraft ON", action: "Critical & Non-Critical", redRisk: true },
          { num: '19', item: "System Initializing", action: "Wait 30 seconds", redRisk: false },
          { num: '20', item: "Initialization", action: "Complete", redRisk: true },
          { num: '21', item: "Flight GCS", action: "Show config editor / load / start selected", redRisk: true },
          { num: '22', item: "Mode", action: "Manual", redRisk: true },
          { num: '23', item: "SPC Ignition Test", action: "Turn OFF and back ON, Check OFF in GCS", redRisk: true },
          { num: '24', item: "Ignition", action: "Ignition ON", redRisk: true },
          { num: '25', item: "Throttle %", action: "<10%", redRisk: false },
          { num: '26a', item: "Accelerometer: Acc X", action: "AR5imu1 Acc X and AR5imu2 Acc X (-100:100, max dif. 50)", redRisk: true },
          { num: '26b', item: "Accelerometer: Acc Y", action: "AR5imu1 Acc Y and AR5imu2 Acc Y (-100:100, max dif. 50)", redRisk: true },
          { num: '26c', item: "Accelerometer: Acc Z", action: "AR5imu1 Acc Z and AR5imu2 Acc Z (-1080:-880)", redRisk: true },
          { num: '27a', item: "Gyro: Gyro X", action: "AR5imu1 Gyro X and AR5imu2 Gyro X (-100:100)", redRisk: true },
          { num: '27b', item: "Gyro: Gyro Y", action: "AR5imu1 Gyro Y and AR5imu2 Gyro Y (-100:100)", redRisk: true },
          { num: '27c', item: "Gyro: Gyro Z", action: "AR5imu1 Gyro Z and AR5imu2 Gyro Z (-100:100)", redRisk: true },
          { num: '28a', item: "Battery Voltage: GPU Critical", action: "GPU Critical battery voltage > 24500 V (V)", redRisk: true },
          { num: '28b', item: "Battery Voltage: GPU Non-Critical", action: "GPU NON critical battery voltage > 24500 V (V)", redRisk: true },
          { num: '29', item: "GPS1 (EMI check)", action: "Hdop<1, 3DFix & sat>14", redRisk: true },
          { num: '30', item: "GPS2 (EMI check)", action: "Hdop<1, 3DFix & sat>14", redRisk: true },
          { num: '31', item: "SPC Range Check", action: "Clear to perform range check", redRisk: true },
          { num: '32', item: "Throttle Failsafe", action: "Check autopilot messages", redRisk: true },
          { num: '33a', item: "Magnetometer: Mag X", action: "Run graph AR5imu1 Mag X and AR5imu2 Mag X and check coherent", redRisk: true },
          { num: '33b', item: "Magnetometer: Mag Y", action: "Run graph AR5imu1 Mag Y and AR5imu2 Mag Y and check coherent", redRisk: true },
          { num: '33c', item: "Magnetometer: Mag Z", action: "Run graph AR5imu1 Mag Z and AR5imu2 Mag Z and check coherent", redRisk: true },
          { num: '34a', item: "SPC: Confirm RC OFF", action: "Confirm RC OFF and ON accordingly", redRisk: true },
          { num: '34b', item: "SPC: Confirm screen locked", action: "Confirm screen locked", redRisk: true },
          { num: '35', item: "Satcom Service", action: "ON", redRisk: true },
          { num: '36', item: "RLOS (EMI check)", action: "OK (100%) & RSSI>-15", redRisk: true },
          { num: '37', item: "RLOS-B", action: "OK (100%)", redRisk: true },
          { num: '38', item: "4G", action: "OK (100%)", redRisk: true },
          { num: '39', item: "RSSI Graph", action: "Check ok", redRisk: true },
          { num: '40', item: "SATCOM IRU + Router", action: "ON", redRisk: true },
          { num: '41', item: "Payload", action: "Payload ON", redRisk: true },
          { num: '42', item: "ATLAS", action: "Start mission exporter stream and create mission on ATLAS", redRisk: true },
          { num: '43', item: "Radar", action: "ON & Standby mode", redRisk: true },
          { num: '44', item: "SATCOM-B", action: "100%", redRisk: true },
          { num: '45', item: "Remaining fuel (sensor)", action: "Check and Log value (L)", redRisk: true },
          { num: '46', item: "Initial fuel level", action: "Input & Log value (L)", redRisk: true },
          { num: '47', item: "Parameters", action: "Refresh", redRisk: true },
          { num: '48', item: "GROUND_STEER_ALT", action: "VALUE 5", redRisk: true },
          { num: '49', item: "ALT_HOLD_RTL", action: "VALUE -1", redRisk: true },
          { num: '50', item: "TRIM_ARSPD_CM", action: "VALUE: 2700 <150kg / 2800 >150kg / 2900 >165kg", redRisk: false },
          { num: '51', item: "ARSPD_PRIMARY", action: "VALUE 0", redRisk: true },
          { num: '52', item: "Airspeed", action: "0<VALUE<10", redRisk: true },
          { num: '53', item: "Barometer", action: "Value= (mBar)", redRisk: true },
          { num: '54', item: "Lidar distance", action: "Start graph, Check value>0 and within ] 0 : 3 ]", redRisk: false },
          { num: '55', item: "Mode FBWA", action: "Change", redRisk: true },
          { num: '56', item: "Roll Left", action: "Check Left Aileron Down / Right Aileron Up / Lidar Increase / Instruments", redRisk: true },
          { num: '57', item: "Pitch Up", action: "Check Elevators Down / Instruments", redRisk: true },
          { num: '58', item: "Roll Right", action: "Check Left Aileron Up/ Right Aileron Down/ Lidar Increase / Instruments", redRisk: true },
          { num: '59', item: "Pitot", action: "Remove cover", redRisk: true },
          { num: '60', item: "Airspeed 1 Test (EMI check)", action: "Elevator Up / Airspeed1 alive", redRisk: true },
          { num: '61', item: "Airspeed 2 Test (EMI check)", action: "Airspeed2 alive", redRisk: true },
          { num: '62', item: "Airspeed 3 Test (EMI check)", action: "Airspeed3 alive", redRisk: true },
          { num: '63', item: "Mode Manual", action: "Change", redRisk: true },
          { num: '64', item: "Weather Conditions", action: "Check and fill “engine start” column of hourly log table", redRisk: true },
          { num: '65', item: "Maximum take-off headwind", action: "Check limits, Register value >>", redRisk: false },
          { num: '66', item: "Maximum take-off crosswind", action: "Check limits, Register value >>", redRisk: false },
          { num: '67', item: "Runway", action: "Check runway for departure", redRisk: true },
          { num: '68', item: "Load Areas", action: "Load NOTAM & Operational Areas", redRisk: true },
          { num: '69a', item: "Routes: Mission Loaded", action: "Mission Loaded", redRisk: true },
          { num: '69b', item: "Routes: Prepare Take-off Set", action: "Prepare Take-off Set", redRisk: true },
          { num: '69c', item: "Routes: Loiter radius min 250m", action: "Loiter radius min 250m", redRisk: true },
          { num: '69d', item: "Routes: CW or CCW", action: "CW or CCW", redRisk: true },
          { num: '69e', item: "Routes: WP radius 100", action: "WP radius 100", redRisk: true },
          { num: '69f', item: "Routes: Prepare Landing Set", action: "Prepare Landing Set", redRisk: true },
          { num: '69g', item: "Routes: LANDING Waypoint Set", action: "LANDING Waypoint Set", redRisk: true },
          { num: '69h', item: "Routes: Check loaded Rally points", action: "Check loaded Rally points", redRisk: true },
          { num: '70', item: "Navigation Lights", action: "ON", redRisk: true },
          { num: '71', item: "Strobe lights", action: "ON", redRisk: true },
          { num: '72', item: "Landing Lights", action: "ON & OFF", redRisk: true },
          { num: '73', item: "Transponder", action: "ON & Standby mode", redRisk: true },
          { num: '74', item: "Request Startup", action: "Permission Granted", redRisk: true },
          { num: '75', item: "EPU", action: "Remove EPU / Close Hatch", redRisk: true },
          { num: '76', item: "Throttle", action: "Idle", redRisk: true },
          { num: '77', item: "Ignition", action: "ON", redRisk: true },
          { num: '78', item: "Brakes", action: "ON", redRisk: true },
          { num: '79', item: "Startup #1 & #2", action: "Time: __:__", redRisk: true },
          { num: '80', item: "Engine Warm Up", action: "Approx. 2000RPM", redRisk: true },
          { num: '81', item: "Engine Status", action: "Check Engine Sensors Alive and Plausible", redRisk: true },
          { num: '82', item: "Engine Temperature", action: "Check >=100°C #1 & #2", redRisk: false },
          { num: '83a', item: "Ignition tests: CDI 1 OFF", action: "CDI 1 OFF Check TPS increase, 3000rpm", redRisk: true },
          { num: '83b', item: "Ignition tests: CDI 1 ON", action: "CDI 1 ON Check TPS decrease, 3000rpm", redRisk: true },
          { num: '83c', item: "Ignition tests: CDI 3 OFF", action: "CDI 3 OFF Check TPS increase, 3000rpm", redRisk: true },
          { num: '83d', item: "Ignition tests: CDI 3 ON", action: "CDI 3 ON Check TPS decrease, 3000rpm", redRisk: true },
          { num: '83e', item: "Ignition tests: CDI 2 OFF", action: "CDI 2 OFF Check TPS increase, 3000rpm", redRisk: true },
          { num: '83f', item: "Ignition tests: CDI 2 ON", action: "CDI 2 ON Check TPS decrease, 3000rpm", redRisk: true },
          { num: '83g', item: "Ignition tests: CDI 4 OFF", action: "CDI 4 OFF Check TPS increase, 3000rpm", redRisk: true },
          { num: '83h', item: "Ignition tests: CDI 4 ON", action: "CDI 4 ON Check TPS decrease, 3000rpm", redRisk: true },
          { num: '84a', item: "Engine Max RPM Test: RPM #1", action: "(check>5200RPM) Max RPM #1", redRisk: true },
          { num: '84b', item: "Engine Max RPM Test: RPM #2", action: "(check>5200RPM) Max RPM #2", redRisk: true },
          { num: '85', item: "Battery Status", action: "Check Generator & voltage > 27V", redRisk: true },
          { num: '86', item: "Payload Checklist", action: "Complete\nObservations:", redRisk: true },
          { num: '87', item: "Request Taxi", action: "Permission Granted", redRisk: true },
          { num: '88', item: "Wheel Chocks", action: "Removed", redRisk: true },
          { num: '89', item: "Taxi", action: "Clear Taxi", redRisk: true },
          { num: '90', item: "Check Controls", action: "Manual and FBWA", redRisk: true },
          { num: '91', item: "Check Brakes", action: "Manual and FBWA", redRisk: true },
          { num: '92', item: "Check Steering", action: "Manual and FBWA", redRisk: true },
          { num: '93', item: "Tracker", action: "Tracking Aircraft Correctly", redRisk: true },
          { num: '94', item: "Stop on Runway", action: "Set Home Altitude & Set Home Position", redRisk: true },
          { num: '95', item: "Route", action: "Check route altitudes and write to aircraft", redRisk: true },
          { num: '96', item: "GCS Warnings", action: "Waypoint ON, Mode ON, Comms ON, Motor Set ON 1000rpm", redRisk: true },
          { num: '97', item: "General Status", action: "Check", redRisk: true },
          { num: '98', item: "Transponder", action: "ON & Mode ACS", redRisk: true },
          { num: '99', item: "Crew", action: "Clear", redRisk: true },
          { num: '100', item: "Commander", action: "Clear", redRisk: true },
          { num: '101', item: "Request Take-off", action: "Permission Granted", redRisk: true },
          { num: '102', item: "Time info panel", action: "Start Mission", redRisk: true },
          { num: '103', item: "Engines", action: "Clear Engines", redRisk: true },
          { num: '104', item: "Take-off", action: "Time: __:__", redRisk: true },
          { num: '105', item: "Take-off Complete", action: "General Status OK", redRisk: true },
          { num: '106', item: "Transit Corridor Payload SURVEY", action: "Use GIMBAL optical sensor to search for gatherings of people, along the transit corridor. Record and store the footage", redRisk: false },
          { num: '107', item: "Change THR_MIN", action: "Change THR_MIN to 30%", redRisk: true },
          { num: '108', item: "SATCOM & Radar On", action: "Radar, Satcom VMBR + ACU", redRisk: true },
          { num: '109', item: "Browser", action: "Check Satcom (IP 192.168.0.1)", redRisk: true },
          { num: '110', item: "GCS Warnings", action: "Battery Set ON 24V, Set Altitude Warning ON (min:200ft)", redRisk: true },
          { num: '111', item: "Ground Steer", action: "Set GROUND_STEER_ALT = 0", redRisk: true },
          { num: '112', item: "SPC", action: "Off", redRisk: true },
          { num: '113', item: "Rally points", action: "Set Rally points", redRisk: true }
        ]
      },
      {
        id: 'ar5-noc-hourly',
        title: '2. FLIGHT CHECKS (HOURLY)',
        type: 'ar5_noc_hourly',
        content: {}
      },
      {
        id: 'ar5-noc-pre-landing',
        title: '3. PRE-LANDING',
        type: 'ar5_noc_checklist',
        content: [
          { num: '1', item: "ProCiv (Civil Protection)", action: "Consult to check that there are no emergency response efforts ongoing inside flight areas", redRisk: true },
          { num: '2', item: "Check loiter direction", action: "(CW or CCW)", redRisk: true },
          { num: '3', item: "SATCOM OFF", action: "Satcom VMBR + ACU", redRisk: true },
          { num: '4', item: "Change THR_MIN", action: "Change THR_MIN to 0%", redRisk: true },
          { num: '5', item: "Ground Steer", action: "Set GROUND_STEER_ALT = 5", redRisk: true },
          { num: '6', item: "TRIM_ARSPD_CM", action: "Check value and landing weight", redRisk: true },
          { num: '7', item: "Radar", action: "STDBY", redRisk: true },
          { num: '8', item: "Coms Check", action: "OK", redRisk: true },
          { num: '9', item: "Aircraft", action: "In Sight", redRisk: true },
          { num: '10', item: "SPC Checklist", action: "OK & ON", redRisk: true },
          { num: '11', item: "Brakes", action: "OFF", redRisk: true },
          { num: '12', item: "Lights", action: "ON", redRisk: true },
          { num: '13', item: "Gimbal", action: "Check landing gear & protect", redRisk: true },
          { num: '14', item: "Clearance", action: "Permission to land", redRisk: true },
          { num: '15', item: "GCS Warnings", action: "Set Altitude Warning OFF", redRisk: true },
          { num: '16', item: "Landing", action: "Time: __:__", redRisk: true },
          { num: '17', item: "Vacate", action: "Runway vacated", redRisk: true },
          { num: '18', item: "Strobes", action: "OFF", redRisk: true },
          { num: '19', item: "Request taxi", action: "Permission granted", redRisk: true },
          { num: '20', item: "Satcom service", action: "OFF", redRisk: true },
          { num: '21', item: "Transponder", action: "Set Standby then switch OFF", redRisk: true },
          { num: '22', item: "Engine Off", action: "Time: __:__", redRisk: true }
        ]
      },
      {
        id: 'ar5-noc-post-flight',
        title: '4. POST-FLIGHT',
        type: 'ar5_noc_checklist',
        content: [
          { num: '23', item: "Remaining fuel (sensor)", action: "GCS front panel (L)", redRisk: true },
          { num: '24', item: "Remaining fuel (integrated)", action: "Platform status (L)", redRisk: true },
          { num: '25', item: "EPU", action: "Connected", redRisk: true },
          { num: '26', item: "Battery status", action: "Check external and <27V", redRisk: true },
          { num: '27', item: "Lights", action: "Nav and land OFF", redRisk: true },
          { num: '28', item: "Post Flight Walk-around", action: "Begin", redRisk: true },
          { num: '29', item: "Time info panel", action: "Stop Mission", redRisk: true },
          { num: '30a', item: "Deactivate areas and return transponder code: Areas", action: "Areas deactivated", redRisk: true },
          { num: '30b', item: "Deactivate areas and return transponder code: Code", action: "Transponder code returned", redRisk: true },
          { num: '31', item: "Video REC", action: "Stop", redRisk: true },
          { num: '32', item: "ATLAS", action: "Download Report", redRisk: true },
          { num: '33', item: "Radar", action: "ON", redRisk: true },
          { num: '34', item: "Download Data", action: "Gimbal & Radar", redRisk: true },
          { num: '35', item: "Comms Manager", action: "Shutdown", redRisk: true },
          { num: '36', item: "Post Flight Walk-around", action: "Complete", redRisk: true },
          { num: '37', item: "Remote ID", action: "OFF", redRisk: true },
          { num: '38', item: "Aircraft OFF", action: "Critical & Non-Critical", redRisk: true }
        ]
      }
    ]
  },

  {
    id: 'BAROMETRIC_CALC',
    label: 'BAROMETRIC CALC',
    title: 'Calculador de Altitude Barométrica',
    items: [
      {
        id: 'baro-calc',
        title: 'BAROMETRIC CALCULATOR',
        type: 'mixed',
        content: {
          text: 'Esta secção permite calcular a altitude GPS a voar com base nas leituras barométricas e QNH pretendido.'
        }
      }
    ]
  }
];
