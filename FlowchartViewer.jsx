import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FlowchartViewer = () => {
  const [selectedFlow, setSelectedFlow] = useState('splash');
  const [expandedAll, setExpandedAll] = useState(false);

  const flows = {
    splash: {
      title: 'Main Splash Flow',
      svg: `<svg viewBox="0 0 800 900" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
          </marker>
        </defs>
        <rect x="320" y="20" width="160" height="60" rx="30" fill="#3b82f6" stroke="#2563eb" stroke-width="2"/>
        <text x="400" y="55" text-anchor="middle" fill="white" font-size="16" font-weight="bold">App Start</text>
        <path d="M 400 100 L 480 150 L 400 200 L 320 150 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="400" y="155" text-anchor="middle" font-size="14" font-weight="bold">Is First Visit?</text>
        <line x1="400" y1="80" x2="400" y2="100" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead)"/>
        <rect x="520" y="230" width="180" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="610" y="255" text-anchor="middle" fill="white" font-size="14">Show Splash</text>
        <text x="610" y="275" text-anchor="middle" fill="white" font-size="14">Animation</text>
        <line x1="480" y1="150" x2="610" y2="230" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead)"/>
        <text x="540" y="180" fill="#ef4444" font-size="12" font-weight="bold">No</text>
        <rect x="100" y="230" width="180" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="190" y="255" text-anchor="middle" fill="white" font-size="14">Show BeeIntro</text>
        <text x="190" y="275" text-anchor="middle" fill="white" font-size="14">Video</text>
        <line x1="320" y1="150" x2="190" y2="230" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead)"/>
        <text x="240" y="180" fill="#ef4444" font-size="12" font-weight="bold">Yes</text>
        <path d="M 610 320 L 690 370 L 610 420 L 530 370 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="610" y="365" text-anchor="middle" font-size="13">Animation</text>
        <text x="610" y="380" text-anchor="middle" font-size="13">Complete?</text>
        <line x1="610" y1="290" x2="610" y2="320" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead)"/>
        <path d="M 690 370 Q 750 370 750 260 Q 750 230 700 230" stroke="#3b82f6" stroke-width="2" fill="none" marker-end="url(#arrowhead)"/>
        <text x="730" y="300" fill="#ef4444" font-size="12" font-weight="bold">No</text>
        <path d="M 610 480 L 690 530 L 610 580 L 530 530 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="610" y="525" text-anchor="middle" font-size="13">Settings</text>
        <text x="610" y="540" text-anchor="middle" font-size="13">Loaded?</text>
        <line x1="610" y1="420" x2="610" y2="480" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead)"/>
        <text x="630" y="450" fill="#10b981" font-size="12" font-weight="bold">Yes</text>
        <rect x="520" y="620" width="180" height="60" rx="5" fill="#8b5cf6" stroke="#7c3aed" stroke-width="2"/>
        <text x="610" y="645" text-anchor="middle" fill="white" font-size="13">Wait Timer Loop</text>
        <text x="610" y="665" text-anchor="middle" fill="white" font-size="13">300ms</text>
        <line x1="610" y1="580" x2="610" y2="620" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead)"/>
        <text x="630" y="605" fill="#ef4444" font-size="12" font-weight="bold">No</text>
        <path d="M 520 650 Q 480 650 480 530 Q 480 530 530 530" stroke="#3b82f6" stroke-width="2" fill="none" marker-end="url(#arrowhead)"/>
        <rect x="100" y="320" width="180" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="190" y="345" text-anchor="middle" fill="white" font-size="14">User Clicks</text>
        <text x="190" y="365" text-anchor="middle" fill="white" font-size="14">Continue</text>
        <line x1="190" y1="290" x2="190" y2="320" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead)"/>
        <rect x="100" y="410" width="180" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="190" y="435" text-anchor="middle" fill="white" font-size="13">Mark First Visit</text>
        <text x="190" y="455" text-anchor="middle" fill="white" font-size="13">Complete</text>
        <line x1="190" y1="380" x2="190" y2="410" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead)"/>
        <path d="M 190 520 L 270 570 L 190 620 L 110 570 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="190" y="565" text-anchor="middle" font-size="13">Settings</text>
        <text x="190" y="580" text-anchor="middle" font-size="13">Loaded?</text>
        <line x1="190" y1="470" x2="190" y2="520" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead)"/>
        <rect x="100" y="660" width="180" height="60" rx="5" fill="#8b5cf6" stroke="#7c3aed" stroke-width="2"/>
        <text x="190" y="685" text-anchor="middle" fill="white" font-size="13">Wait Timer Loop</text>
        <text x="190" y="705" text-anchor="middle" fill="white" font-size="13">200ms</text>
        <line x1="190" y1="620" x2="190" y2="660" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead)"/>
        <text x="210" y="645" fill="#ef4444" font-size="12" font-weight="bold">No</text>
        <path d="M 100 690 Q 60 690 60 570 Q 60 570 110 570" stroke="#3b82f6" stroke-width="2" fill="none" marker-end="url(#arrowhead)"/>
        <rect x="320" y="740" width="160" height="60" rx="5" fill="#ef4444" stroke="#dc2626" stroke-width="2"/>
        <text x="400" y="775" text-anchor="middle" fill="white" font-size="15" font-weight="bold">appInitialize</text>
        <line x1="270" y1="570" x2="400" y2="740" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead)"/>
        <text x="320" y="650" fill="#10b981" font-size="12" font-weight="bold">Yes</text>
        <line x1="530" y1="530" x2="400" y2="740" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead)"/>
        <text x="470" y="650" fill="#10b981" font-size="12" font-weight="bold">Yes</text>
        <rect x="320" y="830" width="160" height="50" rx="25" fill="#6b7280" stroke="#4b5563" stroke-width="2"/>
        <text x="400" y="860" text-anchor="middle" fill="white" font-size="16" font-weight="bold">End</text>
        <line x1="400" y1="800" x2="400" y2="830" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead)"/>
      </svg>`
    },
    appInit: {
      title: 'appInitialize() Flow',
      svg: `<svg viewBox="0 0 1000 1400" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrowhead-appInit" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
          </marker>
        </defs>
        <rect x="420" y="20" width="160" height="60" rx="30" fill="#3b82f6" stroke="#2563eb" stroke-width="2"/>
        <text x="500" y="45" text-anchor="middle" fill="white" font-size="14">appInitialize</text>
        <text x="500" y="65" text-anchor="middle" fill="white" font-size="14">Start</text>
        <path d="M 500 110 L 580 160 L 500 210 L 420 160 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="500" y="165" text-anchor="middle" font-size="13">Settings Null?</text>
        <line x1="500" y1="80" x2="500" y2="110" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-appInit)"/>
        <rect x="680" y="130" width="120" height="60" rx="25" fill="#6b7280" stroke="#4b5563" stroke-width="2"/>
        <text x="740" y="165" text-anchor="middle" fill="white" font-size="14" font-weight="bold">RETURN</text>
        <line x1="580" y1="160" x2="680" y2="160" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-appInit)"/>
        <text x="630" y="155" fill="#10b981" font-size="12" font-weight="bold">Yes</text>
        <rect x="380" y="250" width="240" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="500" y="285" text-anchor="middle" fill="white" font-size="14" font-weight="bold">callAppConfigsApis</text>
        <line x1="500" y1="210" x2="500" y2="250" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-appInit)"/>
        <text x="520" y="235" fill="#ef4444" font-size="12" font-weight="bold">No</text>
        <path d="M 500 350 L 600 400 L 500 450 L 400 400 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="500" y="395" text-anchor="middle" font-size="12">Recording Analytics</text>
        <text x="500" y="410" text-anchor="middle" font-size="12">Enabled?</text>
        <line x1="500" y1="310" x2="500" y2="350" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-appInit)"/>
        <rect x="650" y="370" width="200" height="60" rx="5" fill="#8b5cf6" stroke="#7c3aed" stroke-width="2"/>
        <text x="750" y="395" text-anchor="middle" fill="white" font-size="13">Start Screen</text>
        <text x="750" y="415" text-anchor="middle" fill="white" font-size="13">Recording</text>
        <line x1="600" y1="400" x2="650" y2="400" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-appInit)"/>
        <text x="620" y="395" fill="#10b981" font-size="12" font-weight="bold">Yes</text>
        <rect x="350" y="510" width="300" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="500" y="545" text-anchor="middle" fill="white" font-size="14">staticDataInitialization</text>
        <line x1="500" y1="450" x2="500" y2="510" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-appInit)"/>
        <text x="520" y="485" fill="#ef4444" font-size="12" font-weight="bold">No</text>
        <line x1="750" y1="430" x2="750" y2="540" stroke="#3b82f6" stroke-width="2"/>
        <line x1="750" y1="540" x2="650" y2="540" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-appInit)"/>
        <path d="M 500 620 L 610 670 L 500 720 L 390 670 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="500" y="660" text-anchor="middle" font-size="11">Logged In AND</text>
        <text x="500" y="675" text-anchor="middle" font-size="11">Invite Enabled?</text>
        <line x1="500" y1="570" x2="500" y2="620" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-appInit)"/>
        <path d="M 700 740 L 790 790 L 700 840 L 610 790 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="700" y="785" text-anchor="middle" font-size="11">Has Intro</text>
        <text x="700" y="800" text-anchor="middle" font-size="11">Questions?</text>
        <line x1="610" y1="670" x2="700" y2="740" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-appInit)"/>
        <text x="650" y="700" fill="#10b981" font-size="12" font-weight="bold">Yes</text>
        <rect x="630" y="880" width="140" height="60" rx="5" fill="#ec4899" stroke="#db2777" stroke-width="2"/>
        <text x="700" y="905" text-anchor="middle" fill="white" font-size="11">Navigate to</text>
        <text x="700" y="925" text-anchor="middle" fill="white" font-size="11">Intro Questions</text>
        <line x1="700" y1="840" x2="700" y2="880" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-appInit)"/>
        <text x="720" y="865" fill="#10b981" font-size="12" font-weight="bold">Yes</text>
        <rect x="380" y="780" width="200" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="480" y="815" text-anchor="middle" fill="white" font-size="14">Check App Version</text>
        <line x1="390" y1="670" x2="430" y2="780" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-appInit)"/>
        <text x="400" y="720" fill="#ef4444" font-size="12" font-weight="bold">No</text>
        <line x1="610" y1="790" x2="580" y2="800" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-appInit)"/>
        <text x="595" y="790" fill="#ef4444" font-size="12" font-weight="bold">No</text>
        <path d="M 480 890 L 560 940 L 480 990 L 400 940 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="480" y="945" text-anchor="middle" font-size="13">Platform?</text>
        <line x1="480" y1="840" x2="480" y2="890" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-appInit)"/>
        <text x="500" y="1320" text-anchor="middle" fill="#6b7280" font-size="12">(Continues to navigation flow...)</text>
        <rect x="820" y="1070" width="120" height="60" rx="25" fill="#6b7280" stroke="#4b5563" stroke-width="2"/>
        <text x="880" y="1105" text-anchor="middle" fill="white" font-size="14" font-weight="bold">RETURN</text>
        <line x1="770" y1="910" x2="880" y2="1070" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-appInit)"/>
      </svg>`
    },
    settings: {
      title: 'loadSettings() Flow',
      svg: `<svg viewBox="0 0 900 1000" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrowhead-settings" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
          </marker>
        </defs>
        <rect x="370" y="20" width="160" height="60" rx="30" fill="#3b82f6" stroke="#2563eb" stroke-width="2"/>
        <text x="450" y="45" text-anchor="middle" fill="white" font-size="14">loadSettings</text>
        <text x="450" y="65" text-anchor="middle" fill="white" font-size="14">Start</text>
        <rect x="370" y="110" width="160" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="450" y="145" text-anchor="middle" fill="white" font-size="14" font-weight="bold">init</text>
        <line x1="450" y1="80" x2="450" y2="110" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-settings)"/>
        <rect x="320" y="200" width="260" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="450" y="235" text-anchor="middle" fill="white" font-size="13">staticDataInitialization</text>
        <line x1="450" y1="170" x2="450" y2="200" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-settings)"/>
        <path d="M 450 300 L 530 350 L 450 400 L 370 350 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="450" y="355" text-anchor="middle" font-size="13">Settings Null?</text>
        <line x1="450" y1="260" x2="450" y2="300" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-settings)"/>
        <rect x="640" y="320" width="120" height="60" rx="25" fill="#6b7280" stroke="#4b5563" stroke-width="2"/>
        <text x="700" y="355" text-anchor="middle" fill="white" font-size="16" font-weight="bold">End</text>
        <line x1="530" y1="350" x2="640" y2="350" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-settings)"/>
        <text x="580" y="345" fill="#ef4444" font-size="12" font-weight="bold">No</text>
        <rect x="320" y="450" width="260" height="60" rx="5" fill="#8b5cf6" stroke="#7c3aed" stroke-width="2"/>
        <text x="450" y="485" text-anchor="middle" fill="white" font-size="14">Try Fetch Settings</text>
        <line x1="450" y1="400" x2="450" y2="450" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-settings)"/>
        <text x="470" y="430" fill="#10b981" font-size="12" font-weight="bold">Yes</text>
        <path d="M 450 560 L 530 610 L 450 660 L 370 610 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="450" y="615" text-anchor="middle" font-size="13">Success?</text>
        <line x1="450" y1="510" x2="450" y2="560" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-settings)"/>
        <rect x="590" y="580" width="240" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="710" y="605" text-anchor="middle" fill="white" font-size="12">Set StaticData</text>
        <text x="710" y="625" text-anchor="middle" fill="white" font-size="12">settingModel</text>
        <line x1="530" y1="610" x2="590" y2="610" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-settings)"/>
        <text x="555" y="605" fill="#10b981" font-size="12" font-weight="bold">Yes</text>
        <rect x="590" y="680" width="240" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="710" y="715" text-anchor="middle" fill="white" font-size="13">fillSettingsData</text>
        <line x1="710" y1="640" x2="710" y2="680" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-settings)"/>
        <rect x="590" y="920" width="240" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="710" y="955" text-anchor="middle" fill="white" font-size="14">getAppApis</text>
        <line x1="710" y1="880" x2="710" y2="920" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-settings)"/>
      </svg>`
    },
    configs: {
      title: 'callAppConfigsApis() Flow',
      svg: `<svg viewBox="0 0 900 900" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrowhead-configs" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
          </marker>
        </defs>
        <rect x="320" y="20" width="260" height="60" rx="30" fill="#3b82f6" stroke="#2563eb" stroke-width="2"/>
        <text x="450" y="45" text-anchor="middle" fill="white" font-size="14">callAppConfigsApis</text>
        <text x="450" y="65" text-anchor="middle" fill="white" font-size="14">Start</text>
        <rect x="320" y="120" width="260" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="450" y="155" text-anchor="middle" fill="white" font-size="14">fillSettingsData</text>
        <line x1="450" y1="80" x2="450" y2="120" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-configs)"/>
        <rect x="320" y="220" width="260" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="450" y="255" text-anchor="middle" fill="white" font-size="14">refreshFcmToken</text>
        <line x1="450" y1="180" x2="450" y2="220" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-configs)"/>
        <rect x="320" y="320" width="260" height="60" rx="5" fill="#8b5cf6" stroke="#7c3aed" stroke-width="2"/>
        <text x="450" y="355" text-anchor="middle" fill="white" font-size="13">Try checkImagesVersion</text>
        <line x1="450" y1="280" x2="450" y2="320" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-configs)"/>
        <rect x="320" y="570" width="260" height="60" rx="5" fill="#8b5cf6" stroke="#7c3aed" stroke-width="2"/>
        <text x="450" y="605" text-anchor="middle" fill="white" font-size="12">Try initSplashScreenFile</text>
        <line x1="450" y1="530" x2="450" y2="570" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-configs)"/>
        <rect x="320" y="820" width="260" height="60" rx="5" fill="#8b5cf6" stroke="#7c3aed" stroke-width="2"/>
        <text x="450" y="855" text-anchor="middle" fill="white" font-size="13">Try initLangFiles</text>
        <line x1="450" y1="780" x2="450" y2="820" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-configs)"/>
      </svg>`
    },
    version: {
      title: 'Version Check Flow',
      svg: `<svg viewBox="0 0 1000 800" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrowhead-version" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
          </marker>
        </defs>
        <rect x="420" y="20" width="160" height="60" rx="30" fill="#3b82f6" stroke="#2563eb" stroke-width="2"/>
        <text x="500" y="45" text-anchor="middle" fill="white" font-size="14">Version Check</text>
        <text x="500" y="65" text-anchor="middle" fill="white" font-size="14">Start</text>
        <path d="M 500 120 L 580 170 L 500 220 L 420 170 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="500" y="175" text-anchor="middle" font-size="14">Platform?</text>
        <line x1="500" y1="80" x2="500" y2="120" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-version)"/>
        <path d="M 680 280 L 780 330 L 680 380 L 580 330 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="680" y="325" text-anchor="middle" font-size="12">isValidVersion</text>
        <text x="680" y="340" text-anchor="middle" font-size="12">status?</text>
        <line x1="580" y1="170" x2="680" y2="280" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-version)"/>
        <text x="620" y="220" fill="#3b82f6" font-size="13" font-weight="bold">Android</text>
        <path d="M 320 280 L 420 330 L 320 380 L 220 330 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="320" y="325" text-anchor="middle" font-size="12">isValidVersion</text>
        <text x="320" y="340" text-anchor="middle" font-size="12">status?</text>
        <line x1="420" y1="170" x2="320" y2="280" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-version)"/>
        <text x="360" y="220" fill="#3b82f6" font-size="13" font-weight="bold">iOS</text>
        <rect x="60" y="450" width="200" height="60" rx="5" fill="#ef4444" stroke="#dc2626" stroke-width="2"/>
        <text x="160" y="475" text-anchor="middle" fill="white" font-size="13">Navigate to</text>
        <text x="160" y="495" text-anchor="middle" fill="white" font-size="13">Force Update</text>
        <rect x="310" y="450" width="180" height="60" rx="5" fill="#f59e0b" stroke="#d97706" stroke-width="2"/>
        <text x="400" y="475" text-anchor="middle" fill="white" font-size="12">Show Soft Update</text>
        <text x="400" y="495" text-anchor="middle" fill="white" font-size="12">Dialog</text>
        <rect x="560" y="450" width="220" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="670" y="485" text-anchor="middle" fill="white" font-size="13">Continue to Navigation</text>
        <rect x="420" y="730" width="160" height="60" rx="25" fill="#6b7280" stroke="#4b5563" stroke-width="2"/>
        <text x="500" y="765" text-anchor="middle" fill="white" font-size="16" font-weight="bold">RETURN</text>
      </svg>`
    },
    navigation: {
      title: 'Navigation Decision Flow',
      svg: `<svg viewBox="0 0 1100 1100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrowhead-nav" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
          </marker>
        </defs>
        <rect x="470" y="20" width="160" height="60" rx="30" fill="#3b82f6" stroke="#2563eb" stroke-width="2"/>
        <text x="550" y="55" text-anchor="middle" fill="white" font-size="14" font-weight="bold">Navigation Start</text>
        <path d="M 550 120 L 630 170 L 550 220 L 470 170 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="550" y="175" text-anchor="middle" font-size="13">Token Empty?</text>
        <line x1="550" y1="80" x2="550" y2="120" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-nav)"/>
        <path d="M 750 260 L 830 310 L 750 360 L 670 310 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="750" y="305" text-anchor="middle" font-size="11">Mobile Number</text>
        <text x="750" y="320" text-anchor="middle" font-size="11">Exists?</text>
        <line x1="630" y1="170" x2="750" y2="260" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-nav)"/>
        <text x="680" y="210" fill="#10b981" font-size="12" font-weight="bold">Yes</text>
        <rect x="690" y="520" width="120" height="60" rx="5" fill="#ec4899" stroke="#db2777" stroke-width="2"/>
        <text x="750" y="545" text-anchor="middle" fill="white" font-size="11">Navigate to</text>
        <text x="750" y="565" text-anchor="middle" fill="white" font-size="11">OTP View</text>
        <rect x="540" y="520" width="120" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="600" y="545" text-anchor="middle" fill="white" font-size="12">navigateTo</text>
        <text x="600" y="565" text-anchor="middle" fill="white" font-size="12">Home</text>
        <rect x="350" y="260" width="160" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="430" y="285" text-anchor="middle" fill="white" font-size="12">Set Tokens &</text>
        <text x="430" y="305" text-anchor="middle" fill="white" font-size="12">Mobile</text>
        <line x1="470" y1="170" x2="430" y2="260" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-nav)"/>
        <text x="445" y="210" fill="#ef4444" font-size="12" font-weight="bold">No</text>
        <rect x="540" y="820" width="200" height="60" rx="5" fill="#8b5cf6" stroke="#7c3aed" stroke-width="2"/>
        <text x="640" y="845" text-anchor="middle" fill="white" font-size="11">Check Location</text>
        <text x="640" y="865" text-anchor="middle" fill="white" font-size="11">Permission</text>
        <path d="M 640 940 L 720 990 L 640 1040 L 560 990 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="640" y="985" text-anchor="middle" font-size="11">Permission</text>
        <text x="640" y="1000" text-anchor="middle" font-size="11">Granted?</text>
        <rect x="780" y="960" width="180" height="60" rx="5" fill="#ec4899" stroke="#db2777" stroke-width="2"/>
        <text x="870" y="985" text-anchor="middle" fill="white" font-size="12">Navigate to</text>
        <text x="870" y="1005" text-anchor="middle" fill="white" font-size="12">HOME</text>
        <rect x="750" y="860" width="220" height="60" rx="5" fill="#ec4899" stroke="#db2777" stroke-width="2"/>
        <text x="860" y="885" text-anchor="middle" fill="white" font-size="11">Navigate to</text>
        <text x="860" y="905" text-anchor="middle" fill="white" font-size="11">HOME_PERMISSION</text>
        <rect x="940" y="640" width="120" height="60" rx="25" fill="#6b7280" stroke="#4b5563" stroke-width="2"/>
        <text x="1000" y="675" text-anchor="middle" fill="white" font-size="14" font-weight="bold">RETURN</text>
      </svg>`
    },
    resources: {
      title: 'Resource Download Flow',
      svg: `<svg viewBox="0 0 1000 1100" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arrowhead-resources" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#3b82f6" />
          </marker>
        </defs>
        <rect x="370" y="20" width="260" height="60" rx="30" fill="#3b82f6" stroke="#2563eb" stroke-width="2"/>
        <text x="500" y="45" text-anchor="middle" fill="white" font-size="14">Resource Download</text>
        <text x="500" y="65" text-anchor="middle" fill="white" font-size="14">Start</text>
        <rect x="370" y="120" width="260" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="500" y="155" text-anchor="middle" fill="white" font-size="14">Get Local Version</text>
        <line x1="500" y1="80" x2="500" y2="120" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-resources)"/>
        <rect x="370" y="220" width="260" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="500" y="255" text-anchor="middle" fill="white" font-size="14">Parse to Int</text>
        <line x1="500" y1="180" x2="500" y2="220" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-resources)"/>
        <path d="M 500 330 L 600 380 L 500 430 L 400 380 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="500" y="375" text-anchor="middle" font-size="11">Version >=</text>
        <text x="500" y="390" text-anchor="middle" font-size="11">Server Version?</text>
        <line x1="500" y1="280" x2="500" y2="330" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-resources)"/>
        <rect x="720" y="350" width="200" height="60" rx="25" fill="#6b7280" stroke="#4b5563" stroke-width="2"/>
        <text x="820" y="375" text-anchor="middle" fill="white" font-size="13">RETURN</text>
        <text x="820" y="395" text-anchor="middle" fill="white" font-size="12">Up to Date</text>
        <line x1="600" y1="380" x2="720" y2="380" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-resources)"/>
        <text x="655" y="375" fill="#10b981" font-size="12" font-weight="bold">Yes</text>
        <rect x="370" y="480" width="260" height="60" rx="5" fill="#8b5cf6" stroke="#7c3aed" stroke-width="2"/>
        <text x="500" y="515" text-anchor="middle" fill="white" font-size="14">Fetch AR Resource</text>
        <line x1="500" y1="430" x2="500" y2="480" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-resources)"/>
        <text x="520" y="460" fill="#ef4444" font-size="12" font-weight="bold">No</text>
        <rect x="370" y="580" width="260" height="60" rx="5" fill="#8b5cf6" stroke="#7c3aed" stroke-width="2"/>
        <text x="500" y="615" text-anchor="middle" fill="white" font-size="14">Fetch EN Resource</text>
        <line x1="500" y1="540" x2="500" y2="580" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-resources)"/>
        <path d="M 500 690 L 600 740 L 500 790 L 400 740 Z" fill="#fbbf24" stroke="#f59e0b" stroke-width="2"/>
        <text x="500" y="745" text-anchor="middle" font-size="13">Resource Type?</text>
        <line x1="500" y1="640" x2="500" y2="690" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-resources)"/>
        <rect x="100" y="710" width="200" height="60" rx="5" fill="#ec4899" stroke="#db2777" stroke-width="2"/>
        <text x="200" y="735" text-anchor="middle" fill="white" font-size="12">Save</text>
        <text x="200" y="755" text-anchor="middle" fill="white" font-size="11">splash_animation_ar.json</text>
        <line x1="400" y1="740" x2="300" y2="740" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-resources)"/>
        <text x="340" y="735" fill="#ec4899" font-size="12" font-weight="bold">Splash</text>
        <rect x="680" y="710" width="200" height="60" rx="5" fill="#ec4899" stroke="#db2777" stroke-width="2"/>
        <text x="780" y="735" text-anchor="middle" fill="white" font-size="12">Create lang</text>
        <text x="780" y="755" text-anchor="middle" fill="white" font-size="12">directory</text>
        <line x1="600" y1="740" x2="680" y2="740" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-resources)"/>
        <text x="635" y="735" fill="#f59e0b" font-size="12" font-weight="bold">Lang</text>
        <rect x="400" y="840" width="200" height="60" rx="5" fill="#ec4899" stroke="#db2777" stroke-width="2"/>
        <text x="500" y="865" text-anchor="middle" fill="white" font-size="12">Clear Image</text>
        <text x="500" y="885" text-anchor="middle" fill="white" font-size="12">Cache</text>
        <line x1="500" y1="790" x2="500" y2="840" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-resources)"/>
        <text x="520" y="820" fill="#10b981" font-size="12" font-weight="bold">Images</text>
        <rect x="100" y="1060" width="200" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="200" y="1085" text-anchor="middle" fill="white" font-size="12">Update</text>
        <text x="200" y="1105" text-anchor="middle" fill="white" font-size="12">SPLASH_VERSION</text>
        <rect x="680" y="1060" width="200" height="60" rx="5" fill="#10b981" stroke="#059669" stroke-width="2"/>
        <text x="780" y="1085" text-anchor="middle" fill="white" font-size="12">Update</text>
        <text x="780" y="1105" text-anchor="middle" fill="white" font-size="12">LANG_VERSION</text>
        <line x1="300" y1="1090" x2="820" y2="1090" stroke="#3b82f6" stroke-width="2"/>
        <line x1="820" y1="1090" x2="820" y2="410" stroke="#3b82f6" stroke-width="2"/>
        <line x1="820" y1="410" x2="820" y2="380" stroke="#3b82f6" stroke-width="2"/>
        <line x1="820" y1="380" x2="720" y2="380" stroke="#3b82f6" stroke-width="2" marker-end="url(#arrowhead-resources)"/>
      </svg>`
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-gray-800">Splash View Flowcharts</h1>
        
        <div className="mb-4 flex gap-2">
          {Object.keys(flows).map(key => (
            <button
              key={key}
              onClick={() => setSelectedFlow(key)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                selectedFlow === key
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {flows[key].title}
            </button>
          ))}
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6 overflow-auto">
          <h2 className="text-2xl font-semibold mb-4 text-gray-800">{flows[selectedFlow].title}</h2>
          <div 
            className="flex justify-center"
            dangerouslySetInnerHTML={{ __html: flows[selectedFlow].svg }}
          />
        </div>
      </div>
    </div>
  );
};

export default FlowchartViewer;

