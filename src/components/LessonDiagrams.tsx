import React from 'react';
import { DiagramId } from '../types/study';

interface LessonDiagramProps {
  diagramId: DiagramId;
}

export const LessonDiagram: React.FC<LessonDiagramProps> = ({ diagramId }) => {
  switch (diagramId) {
    case 'conflict-emergence':
      return (
        <svg viewBox="0 0 760 220" className="w-full h-auto" role="img" aria-label="Conflict Emergence Sequence">
          <rect x="20" y="34" width="195" height="96" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="117" y="64" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 text-[11px] font-semibold uppercase tracking-wider">Stage 1</text>
          <text x="117" y="86" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">Underlying Conditions</text>
          <text x="117" y="108" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Scarcity · Unmet needs · Structure</text>

          <path d="M 222 82 L 268 82" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2" markerEnd="url(#arrow-teal)" />

          <rect x="276" y="34" width="205" height="96" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="378" y="64" textAnchor="middle" className="fill-amber-700 dark:fill-amber-400 text-[11px] font-semibold uppercase tracking-wider">Stage 2</text>
          <text x="378" y="86" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">Growing Tensions</text>
          <text x="378" y="108" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Perceived divergence · Distrust</text>

          <path d="M 488 82 L 534 82" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2" />

          <rect x="542" y="34" width="198" height="96" rx="10" className="fill-teal-50 dark:fill-teal-950/60 stroke-teal-500 dark:stroke-teal-500" strokeWidth="1.5" />
          <text x="641" y="64" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[11px] font-semibold uppercase tracking-wider">Stage 3</text>
          <text x="641" y="86" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">Conflict Incident</text>
          <text x="641" y="108" textAnchor="middle" className="fill-slate-600 dark:fill-slate-300 text-[11px]">Latin: conflictus (clash)</text>

          <line x1="20" y1="160" x2="740" y2="160" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="1" />
          <text x="380" y="185" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-medium">
            Key Synthesis: Interdependence + Perceived Incompatibility + Scarce Goals + Attitudes/Behavior Dynamics
          </text>
          <defs>
            <marker id="arrow-teal" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L7,3 z" className="fill-teal-600 dark:fill-teal-400" />
            </marker>
          </defs>
        </svg>
      );

    case 'conflict-vs-violence':
      return (
        <svg viewBox="0 0 760 230" className="w-full h-auto" role="img" aria-label="Constructive Conflict vs Violence">
          <rect x="20" y="74" width="180" height="82" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="110" y="107" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">Conflict Situation</text>
          <text x="110" y="128" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Neutral · Diversity · Unmet Needs</text>

          <path d="M 200 100 L 295 58" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2" />
          <path d="M 200 130 L 295 172" className="stroke-rose-600 dark:stroke-rose-400" strokeWidth="2" />

          <rect x="298" y="18" width="440" height="84" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" strokeWidth="1.5" />
          <text x="320" y="45" className="fill-teal-800 dark:fill-teal-300 text-[13px] font-semibold">Constructive Conflict — "Creation With"</text>
          <text x="320" y="66" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">Unconditional respect for autonomy · Active listening · Sets boundaries</text>
          <text x="320" y="84" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Outcome: Innovation, deeper trust, differentiation, sustainable resolution</text>

          <rect x="298" y="128" width="440" height="84" rx="10" className="fill-rose-50 dark:fill-rose-950/40 stroke-rose-400 dark:stroke-rose-600" strokeWidth="1.5" />
          <text x="320" y="155" className="fill-rose-800 dark:fill-rose-300 text-[13px] font-semibold">Violence (Extreme Response) — "Power Over"</text>
          <text x="320" y="176" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">Physical, verbal, emotional, or structural domination ("Do this or else")</text>
          <text x="320" y="194" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Outcome: Broken trust, disconnection, rejection of individual sovereignty</text>
        </svg>
      );

    case 'levels-and-power':
      return (
        <svg viewBox="0 0 760 230" className="w-full h-auto" role="img" aria-label="Four Levels of Conflict and Power Bases">
          <rect x="20" y="18" width="350" height="194" rx="12" className="fill-slate-50 dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="195" y="42" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">4 Nested Levels of Conflict</text>
          <rect x="44" y="54" width="302" height="142" rx="10" className="fill-slate-100 dark:fill-slate-800/80 stroke-slate-300 dark:stroke-slate-700" />
          <text x="195" y="73" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-medium">Intergroup (between clans / organizations)</text>
          <rect x="68" y="83" width="254" height="100" rx="9" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
          <text x="195" y="101" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] font-medium">Intragroup (within a team or family)</text>
          <rect x="92" y="110" width="206" height="62" rx="8" className="fill-teal-50 dark:fill-teal-950/60 stroke-teal-400" />
          <text x="195" y="128" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[11px] font-medium">Interpersonal (between individuals)</text>
          <rect x="120" y="136" width="150" height="28" rx="6" className="fill-teal-600 dark:fill-teal-500" />
          <text x="195" y="154" textAnchor="middle" className="fill-white text-[11px] font-semibold">Intrapersonal (Self)</text>

          <rect x="394" y="18" width="346" height="90" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="414" y="42" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">Intrapersonal Dilemmas</text>
          <text x="414" y="63" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">• Approach–Approach (+ vs +)</text>
          <text x="414" y="80" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">• Avoidance–Avoidance (− vs −)</text>
          <text x="414" y="97" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">• Approach–Avoidance (+ and − in 1 choice)</text>

          <rect x="394" y="122" width="346" height="90" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="414" y="146" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">5 Bases of Interpersonal Power</text>
          <text x="414" y="168" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">1. Reward  ·  2. Coercive  ·  3. Legitimate</text>
          <text x="414" y="187" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">4. Expert (skill)  ·  5. Referent (admired/respected)</text>
        </svg>
      );

    case 'oppression-and-nonviolence':
      return (
        <svg viewBox="0 0 760 225" className="w-full h-auto" role="img" aria-label="Escalation from Stereotype to Oppression and Nonviolent Counter-Action">
          <rect x="18" y="22" width="165" height="76" rx="9" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="100" y="48" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">1. Stereotype</text>
          <text x="100" y="66" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Cognitive belief</text>
          <text x="100" y="82" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px]">(Blum · Ramirez)</text>

          <path d="M 185 60 L 208 60" className="stroke-slate-500" strokeWidth="1.5" />

          <rect x="210" y="22" width="165" height="76" rx="9" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="292" y="48" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">2. Prejudice</text>
          <text x="292" y="66" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Negative feeling</text>
          <text x="292" y="82" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px]">(Allport · 8 forms)</text>

          <path d="M 377 60 L 400 60" className="stroke-slate-500" strokeWidth="1.5" />

          <rect x="402" y="22" width="165" height="76" rx="9" className="fill-amber-50 dark:fill-amber-950/40 stroke-amber-400 dark:stroke-amber-700" />
          <text x="484" y="48" textAnchor="middle" className="fill-amber-900 dark:fill-amber-300 text-[13px] font-semibold">3. Discrimination</text>
          <text x="484" y="66" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Harmful action</text>
          <text x="484" y="82" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">(Franzoi · Prescott)</text>

          <path d="M 569 60 L 592 60" className="stroke-slate-500" strokeWidth="1.5" />

          <rect x="594" y="22" width="148" height="76" rx="9" className="fill-rose-50 dark:fill-rose-950/40 stroke-rose-400 dark:stroke-rose-700" />
          <text x="668" y="48" textAnchor="middle" className="fill-rose-900 dark:fill-rose-300 text-[13px] font-semibold">4. Oppression</text>
          <text x="668" y="66" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Systemic tyranny</text>
          <text x="668" y="82" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">(Young’s 5 Faces)</text>

          <rect x="18" y="124" width="724" height="82" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" strokeWidth="1.5" />
          <text x="380" y="149" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[13px] font-semibold">Counter-Mechanisms: Nonviolent Direct Action (Gene Sharp) & Tolerance (UNESCO)</text>
          <text x="380" y="170" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">198 Methods: Protest & Persuasion · Noncooperation · Direct Intervention</text>
          <text x="380" y="190" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">4 Change Outcomes: Conversion · Accommodation · Nonviolent Coercion · Disintegration | + Positive Intergroup Contact (Pettigrew)</text>
        </svg>
      );

    case 'causes-emergence-spiral':
      return (
        <svg viewBox="0 0 760 255" className="w-full h-auto" role="img" aria-label="Illustration of the Causes and Emergence of Conflicts: Sequence of events">
          {/* Concentric rings matching textbook p. 119 */}
          <ellipse cx="220" cy="142" rx="195" ry="96" className="fill-slate-100 dark:fill-slate-800/70 stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <ellipse cx="220" cy="145" rx="152" ry="74" className="fill-amber-50/70 dark:fill-amber-950/30 stroke-amber-400 dark:stroke-amber-600" strokeWidth="1.5" />
          <ellipse cx="220" cy="148" rx="108" ry="52" className="fill-rose-50/70 dark:fill-rose-950/30 stroke-rose-400 dark:stroke-rose-600" strokeWidth="1.5" />
          <ellipse cx="220" cy="150" rx="64" ry="30" className="fill-teal-100 dark:fill-teal-900/60 stroke-teal-600 dark:stroke-teal-400" strokeWidth="1.5" />

          {/* Droplet / CAUSES at top */}
          <text x="220" y="24" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[15px] font-bold tracking-wider">CAUSES</text>
          <path d="M 220 29 C 228 40, 228 48, 220 50 C 212 48, 212 40, 220 29 Z" className="fill-teal-600 dark:fill-teal-400" />
          <path d="M 220 52 L 220 116" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* Labels on concentric rings */}
          <text x="220" y="68" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-bold">Conflict</text>
          <text x="220" y="90" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[11.5px] font-semibold">Incident</text>
          <text x="220" y="112" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[11.5px] font-semibold">Tensions</text>
          <text x="220" y="146" textAnchor="middle" className="fill-teal-900 dark:fill-teal-200 text-[10.5px] font-semibold">Conditions</text>
          <text x="220" y="159" textAnchor="middle" className="fill-teal-900 dark:fill-teal-200 text-[10.5px] font-semibold">favourable to conflict</text>

          {/* Right side breakdown */}
          <rect x="440" y="22" width="300" height="214" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="460" y="48" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">Sequence of Emergence (p. 119)</text>
          <text x="460" y="76" className="fill-teal-700 dark:fill-teal-300 text-[11.5px] font-semibold">1. Causes &amp; Conditions Favourable to Conflict</text>
          <text x="460" y="94" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">Unfair power/resources, poor governance, unmet needs</text>
          <text x="460" y="122" className="fill-amber-700 dark:fill-amber-300 text-[11.5px] font-semibold">2. Tensions Build Outward</text>
          <text x="460" y="140" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">Stereotypes, prejudice, fear &amp; social distrust</text>
          <text x="460" y="168" className="fill-rose-700 dark:fill-rose-300 text-[11.5px] font-semibold">3. Trigger Incident → Open Conflict</text>
          <text x="460" y="186" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">A visible flashpoint erupts into open conflict across</text>
          <text x="460" y="201" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">the surrounding structural environment</text>
        </svg>
      );

    case 'abc-triangle':
      return (
        <svg viewBox="0 0 760 275" className="w-full h-auto" role="img" aria-label="Galtung ABC Conflict Triangle">
          <defs>
            <marker id="abc-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
              <path d="M0,0 L0,7 L6,3.5 z" className="fill-teal-600 dark:fill-teal-400" />
            </marker>
            <marker id="abc-arrow-rev" markerWidth="7" markerHeight="7" refX="1" refY="3.5" orient="auto">
              <path d="M6,0 L6,7 L0,3.5 z" className="fill-teal-600 dark:fill-teal-400" />
            </marker>
          </defs>
          <polygon points="380,60 225,215 535,215" className="fill-teal-50/70 dark:fill-teal-950/30 stroke-slate-800 dark:stroke-slate-300" strokeWidth="2.5" />
          {/* Curved mutual-influence arcs matching textbook p. 128 */}
          <path d="M 326 68 Q 225 100 220 176" className="stroke-teal-600 dark:stroke-teal-400 fill-none" strokeWidth="1.8" strokeDasharray="7 4" markerStart="url(#abc-arrow-rev)" markerEnd="url(#abc-arrow)" />
          <path d="M 434 68 Q 535 100 540 176" className="stroke-teal-600 dark:stroke-teal-400 fill-none" strokeWidth="1.8" strokeDasharray="3 4" markerStart="url(#abc-arrow-rev)" markerEnd="url(#abc-arrow)" />
          <path d="M 275 232 Q 380 264 485 232" className="stroke-teal-600 dark:stroke-teal-400 fill-none" strokeWidth="1.8" strokeDasharray="3 4" markerStart="url(#abc-arrow-rev)" markerEnd="url(#abc-arrow)" />

          {/* Corner boxes */}
          <rect x="330" y="18" width="100" height="32" rx="6" className="fill-white dark:fill-slate-900 stroke-teal-500" strokeWidth="1.5" />
          <text x="380" y="38" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[13px] font-semibold">Attitude (A)</text>

          <rect x="172" y="198" width="106" height="32" rx="6" className="fill-white dark:fill-slate-900 stroke-slate-500" strokeWidth="1.5" />
          <text x="225" y="218" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">Behaviour (B)</text>

          <rect x="485" y="198" width="102" height="32" rx="6" className="fill-white dark:fill-slate-900 stroke-slate-500" strokeWidth="1.5" />
          <text x="536" y="218" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">Context (C)</text>

          {/* Exact Textbook Examples boxes */}
          <rect x="448" y="12" width="292" height="62" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
          <text x="460" y="30" className="fill-teal-700 dark:fill-teal-300 text-[11px] font-semibold">Attitude Examples:</text>
          <text x="460" y="46" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">Fear of losing power, resentment about historical</text>
          <text x="460" y="61" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">wrongs, negative stereotypes, ethnic/religious hatred.</text>

          <rect x="16" y="102" width="192" height="72" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
          <text x="28" y="121" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">Behaviour Examples:</text>
          <text x="28" y="138" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">Riots, bombings, mass</text>
          <text x="28" y="153" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">imprisonment or denial of</text>
          <text x="28" y="168" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">human rights.</text>

          <rect x="554" y="102" width="190" height="72" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.2" />
          <text x="566" y="121" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">Context Examples:</text>
          <text x="566" y="138" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">Unjust land ownership, lack</text>
          <text x="566" y="153" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">of jobs/opportunities, scarce</text>
          <text x="566" y="168" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">resources, unequal distribution.</text>

          <text x="380" y="158" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[11.5px] font-medium">All three corners</text>
          <text x="380" y="174" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[11.5px] font-medium">mutually reinforce</text>
          <text x="380" y="264" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">Complete ONE separate triangle for EACH major group involved</text>
        </svg>
      );

    case 'conflict-tree':
      return (
        <svg viewBox="0 0 760 285" className="w-full h-auto" role="img" aria-label="Conflict Tree Analysis Model with Ethnic Alienation Sample">
          {/* Canopy / Branches with textbook EFFECTS */}
          <ellipse cx="220" cy="70" rx="190" ry="58" className="fill-teal-50 dark:fill-teal-950/60 stroke-teal-500" strokeWidth="2" />
          <text x="220" y="29" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[11.5px] font-bold tracking-wider">EFFECTS (Branches &amp; Leaves)</text>
          <rect x="132" y="37" width="60" height="20" rx="4" className="fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" />
          <text x="162" y="51" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px]">fear</text>
          <rect x="218" y="34" width="126" height="24" rx="4" className="fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" />
          <text x="281" y="50" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10px]">unfair representation</text>
          <rect x="64" y="64" width="68" height="20" rx="4" className="fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" />
          <text x="98" y="78" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px]">looting</text>
          <rect x="155" y="72" width="124" height="22" rx="4" className="fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" />
          <text x="217" y="87" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px]">hatred &amp; suspicion</text>
          <rect x="298" y="68" width="64" height="20" rx="4" className="fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" />
          <text x="330" y="82" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px]">killing</text>

          {/* Trunk with ETHNIC ALIENATION */}
          <rect x="148" y="122" width="144" height="62" rx="5" className="fill-amber-100 dark:fill-amber-900/50 stroke-amber-600 dark:stroke-amber-500" strokeWidth="1.5" />
          <text x="220" y="143" textAnchor="middle" className="fill-amber-950 dark:fill-amber-200 text-[11px] font-bold">CORE PROBLEM (TRUNK)</text>
          <text x="220" y="164" textAnchor="middle" className="fill-amber-900 dark:fill-amber-300 text-[11.5px] font-semibold">ETHNIC ALIENATION</text>

          {/* Ground */}
          <line x1="35" y1="184" x2="405" y2="184" className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="2" strokeDasharray="5 4" />

          {/* Roots with exact textbook CAUSES */}
          <path d="M 195 184 Q 150 218 85 256 M 220 184 L 220 260 M 245 184 Q 290 218 355 256" className="stroke-slate-600 dark:stroke-slate-400 fill-none" strokeWidth="2.5" />
          <rect x="44" y="196" width="112" height="26" rx="4" className="fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" />
          <text x="100" y="213" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[9.5px]">Corrupt political leaders</text>
          <rect x="164" y="196" width="106" height="22" rx="4" className="fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" />
          <text x="217" y="211" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[9.5px]">Freedom &amp; Equity</text>
          <rect x="278" y="196" width="116" height="22" rx="4" className="fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" />
          <text x="336" y="211" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[9.5px]">Unequal development</text>
          <rect x="155" y="226" width="118" height="26" rx="4" className="fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" />
          <text x="214" y="243" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[9.5px]">Current constituencies</text>
          <rect x="288" y="232" width="84" height="22" rx="4" className="fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" />
          <text x="330" y="247" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[9.5px]">Unjust Law</text>
          <text x="220" y="276" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11.5px] font-bold">CAUSES (Structural Roots)</text>

          {/* Explanatory Legend */}
          <rect x="430" y="20" width="310" height="72" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="448" y="42" className="fill-teal-700 dark:fill-teal-300 text-[12px] font-semibold">1. Dynamic Factors (Short Horizon)</text>
          <text x="448" y="61" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Fear, looting, killing, hatred, escalation;</text>
          <text x="448" y="77" className="fill-slate-600 dark:fill-slate-400 text-[11px]">handled via agile diplomacy ("quick money").</text>

          <rect x="430" y="104" width="310" height="66" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="448" y="126" className="fill-amber-700 dark:fill-amber-300 text-[12px] font-semibold">2. Manifest Core Problem</text>
          <text x="448" y="145" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Explicit central dispute (e.g., Ethnic Alienation)</text>
          <text x="448" y="160" className="fill-slate-600 dark:fill-slate-400 text-[11px]">linking deep roots to dynamic leaves.</text>

          <rect x="430" y="182" width="310" height="78" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="448" y="204" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">3. Structural / Static Roots (Long Horizon)</text>
          <text x="448" y="223" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Unjust Law, unequal development, corrupt leaders;</text>
          <text x="448" y="238" className="fill-slate-600 dark:fill-slate-400 text-[11px]">if ignored, the conflict regrows. (Place bird/worm</text>
          <text x="448" y="252" textAnchor="start" className="fill-slate-600 dark:fill-slate-400 text-[11px]">next to where your own work intervenes!)</text>
        </svg>
      );

    case 'mindanao-timeline':
      return (
        <svg viewBox="0 0 760 220" className="w-full h-auto" role="img" aria-label="Mindanao Conflict and Peace Timeline 1450 to 2018">
          <line x1="35" y1="110" x2="725" y2="110" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="3" />
          {[
            { x: 55, yr: '1450', lbl: 'Sulu Sultanate', top: true },
            { x: 145, yr: '1521–1945', lbl: 'Spanish/US Land Acts', top: false },
            { x: 245, yr: '1972', lbl: 'Martial Law & MNLF', top: true },
            { x: 345, yr: '1976–77', lbl: 'Tripoli · MILF Split', top: false },
            { x: 445, yr: '1989 / 96', lbl: 'ARMM · FPA', top: true },
            { x: 545, yr: '2000 / 08', lbl: 'All-Out War · MOA-AD', top: false },
            { x: 635, yr: '2014', lbl: 'CAB Signed', top: true },
            { x: 710, yr: '2018', lbl: 'RA 11054 BOL', top: false },
          ].map((node, i) => (
            <g key={i}>
              <circle cx={node.x} cy="110" r="7" className="fill-teal-600 dark:fill-teal-400 stroke-white dark:stroke-slate-900" strokeWidth="2" />
              <line x1={node.x} y1="110" x2={node.x} y2={node.top ? 65 : 155} className="stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
              <text x={node.x} y={node.top ? 42 : 173} textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[11px] font-semibold font-mono">{node.yr}</text>
              <text x={node.x} y={node.top ? 57 : 189} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10.5px] font-medium">{node.lbl}</text>
            </g>
          ))}
        </svg>
      );

    case 'violence-triangle':
      return (
        <svg viewBox="0 0 760 250" className="w-full h-auto" role="img" aria-label="Johan Galtung Violence Triangle">
          <polygon points="380,45 180,195 580,195" className="fill-rose-50/50 dark:fill-rose-950/25 stroke-rose-500 dark:stroke-rose-500" strokeWidth="2.5" />
          <rect x="255" y="14" width="250" height="58" rx="10" className="fill-white dark:fill-slate-900 stroke-rose-500" strokeWidth="1.5" />
          <text x="380" y="36" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[13px] font-semibold">Direct / Personal Violence</text>
          <text x="380" y="55" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Visible event · Identifiable offender & victim</text>

          <rect x="40" y="168" width="265" height="66" rx="10" className="fill-white dark:fill-slate-900 stroke-amber-500" strokeWidth="1.5" />
          <text x="172" y="191" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[13px] font-semibold">Indirect / Structural Violence</text>
          <text x="172" y="210" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Systemic social injustice · Impersonal</text>
          <text x="172" y="225" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px]">Poverty, unequal healthcare, pollution</text>

          <rect x="455" y="168" width="265" height="66" rx="10" className="fill-white dark:fill-slate-900 stroke-teal-500" strokeWidth="1.5" />
          <text x="587" y="191" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[13px] font-semibold">Cultural Violence</text>
          <text x="587" y="210" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Norms, symbols & ideologies legitimizing</text>
          <text x="587" y="225" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10.5px]">Direct and Structural violence</text>

          <text x="380" y="146" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11.5px] font-medium">All three forms breed each other</text>
        </svg>
      );

    case 'extremism-drivers':
      return (
        <svg viewBox="0 0 760 225" className="w-full h-auto" role="img" aria-label="Violent Extremism Push Pull and Contextual Factors">
          <rect x="20" y="20" width="210" height="185" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="125" y="45" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[13px] font-semibold">Push Factors</text>
          <text x="36" y="72" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Marginalization & inequality</text>
          <text x="36" y="94" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Persecution & discrimination</text>
          <text x="36" y="116" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Poor access to education</text>
          <text x="36" y="138" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Denial of civil liberties</text>
          <text x="36" y="160" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Historical grievances</text>

          <rect x="255" y="20" width="220" height="185" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="365" y="45" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[13px] font-semibold">Pull Factors</text>
          <text x="272" y="72" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Compelling group narrative</text>
          <text x="272" y="94" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Jobs, revenue, services</text>
          <text x="272" y="116" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Sense of belonging & identity</text>
          <text x="272" y="138" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Promise of adventure/comfort</text>
          <text x="272" y="160" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Online propaganda & encryption</text>

          <rect x="500" y="20" width="240" height="86" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="620" y="44" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">Contextual Terrain</text>
          <text x="516" y="66" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Fragile states · Weak rule of law</text>
          <text x="516" y="85" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Corruption & systemic criminality</text>

          <rect x="500" y="120" width="240" height="85" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" strokeWidth="1.5" />
          <text x="620" y="144" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[12.5px] font-semibold">Terrorism (UNSC Res 1566)</text>
          <text x="516" y="166" className="fill-slate-700 dark:fill-slate-300 text-[11px]">1. Intent (harm/hostages)</text>
          <text x="516" y="183" className="fill-slate-700 dark:fill-slate-300 text-[11px]">2. Purpose (deliberate fear/terror)</text>
          <text x="516" y="199" className="fill-slate-700 dark:fill-slate-300 text-[11px]">3. Specific treaty offences</text>
        </svg>
      );

    case 'thomas-kilmann':
      return (
        <svg viewBox="0 0 760 270" className="w-full h-auto" role="img" aria-label="Thomas-Kilmann 5 Conflict Response Modes">
          {/* Axes */}
          <line x1="150" y1="225" x2="660" y2="225" className="stroke-slate-500" strokeWidth="2" />
          <line x1="150" y1="225" x2="150" y2="25" className="stroke-slate-500" strokeWidth="2" />
          <text x="405" y="255" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-semibold">COOPERATIVENESS (Concern for Relationships) →</text>
          <text x="72" y="125" textAnchor="middle" transform="rotate(-90 72 125)" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-semibold">ASSERTIVENESS (Goals) →</text>

          {/* 5 Modes */}
          <rect x="172" y="34" width="185" height="58" rx="8" className="fill-rose-50 dark:fill-rose-950/50 stroke-rose-400" />
          <text x="264" y="57" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[12.5px] font-semibold">Competing</text>
          <text x="264" y="76" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">I Win, You Lose</text>

          <rect x="462" y="34" width="185" height="58" rx="8" className="fill-teal-50 dark:fill-teal-950/60 stroke-teal-500" strokeWidth="1.5" />
          <text x="554" y="57" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[12.5px] font-semibold">Collaborating</text>
          <text x="554" y="76" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">I Win, You Win</text>

          <rect x="317" y="102" width="185" height="54" rx="8" className="fill-amber-50 dark:fill-amber-950/50 stroke-amber-400" />
          <text x="409" y="124" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[12.5px] font-semibold">Compromising</text>
          <text x="409" y="142" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Both Win & Lose Some</text>

          <rect x="172" y="160" width="185" height="54" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600" />
          <text x="264" y="182" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12.5px] font-semibold">Avoiding</text>
          <text x="264" y="200" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Do Nothing (Lose–Lose)</text>

          <rect x="462" y="160" width="185" height="54" rx="8" className="fill-sky-50 dark:fill-sky-950/50 stroke-sky-400" />
          <text x="554" y="182" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[12.5px] font-semibold">Accommodating</text>
          <text x="554" y="200" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">I Lose, You Win</text>
        </svg>
      );

    case 'castro-galace-axes':
      return (
        <svg viewBox="0 0 760 280" className="w-full h-auto" role="img" aria-label="Figure 2: Conflict Styles by Castro and Galace (2010)">
          {/* Thick block-like axes matching Castro & Galace Figure 2 (p. 151) */}
          <line x1="120" y1="234" x2="690" y2="234" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="2.5" />
          <polygon points="690,228 704,234 690,240" className="fill-slate-500 dark:fill-slate-400" />
          <line x1="120" y1="234" x2="120" y2="26" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="2.5" />
          <polygon points="114,28 120,14 126,28" className="fill-slate-500 dark:fill-slate-400" />

          <text x="412" y="262" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-semibold">Importance of and concern for relationships →</text>
          <text x="64" y="130" textAnchor="middle" transform="rotate(-90 64 130)" className="fill-slate-800 dark:fill-slate-200 text-[12px] font-semibold">Importance of issues, concern for goals →</text>

          {/* Top-Left: Confrontation, competition */}
          <rect x="148" y="24" width="248" height="62" rx="8" className="fill-rose-50 dark:fill-rose-950/50 stroke-rose-400 dark:stroke-rose-600" strokeWidth="1.5" />
          <text x="272" y="45" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[12px] font-semibold">Confrontation, competition</text>
          <text x="272" y="61" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] italic">litigation, arbitration</text>
          <text x="272" y="77" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">one party wins, one party loses</text>

          {/* Top-Right: Cooperation - interest based */}
          <rect x="448" y="24" width="248" height="62" rx="8" className="fill-teal-50 dark:fill-teal-950/60 stroke-teal-500" strokeWidth="1.5" />
          <text x="572" y="45" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[12px] font-semibold">Cooperation – interest based</text>
          <text x="572" y="61" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px] italic">negotiation, bargaining, mediation</text>
          <text x="572" y="77" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">both parties win</text>

          {/* Center: Compromise - negotiated */}
          <rect x="298" y="99" width="248" height="54" rx="8" className="fill-amber-50 dark:fill-amber-950/50 stroke-amber-400 dark:stroke-amber-600" strokeWidth="1.5" />
          <text x="422" y="121" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[12px] font-semibold">Compromise – negotiated</text>
          <text x="422" y="140" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Both parties win and lose something</text>

          {/* Bottom-Left: Avoidance/Deadlock */}
          <rect x="148" y="166" width="228" height="54" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <text x="262" y="188" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">Avoidance / Deadlock</text>
          <text x="262" y="207" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Both parties lose</text>

          {/* Bottom-Right: Accommodation */}
          <rect x="468" y="166" width="228" height="54" rx="8" className="fill-sky-50 dark:fill-sky-950/50 stroke-sky-400 dark:stroke-sky-600" strokeWidth="1.5" />
          <text x="582" y="188" textAnchor="middle" className="fill-sky-800 dark:fill-sky-300 text-[12px] font-semibold">Accommodation</text>
          <text x="582" y="207" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">One party wins, one party loses</text>
        </svg>
      );

    case 'communication-dialogue':
      return (
        <svg viewBox="0 0 760 230" className="w-full h-auto" role="img" aria-label="Communication: A Conversation Cycle">
          <text x="380" y="22" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">Communication: A Conversation (p. 156)</text>

          {/* Top curved flow Sender -> Message -> Receiver */}
          <path d="M 185 68 Q 380 28 575 68" className="stroke-teal-600 dark:stroke-teal-400 fill-none" strokeWidth="2.5" markerEnd="url(#comm-arrow)" />
          <rect x="305" y="34" width="150" height="36" rx="8" className="fill-white dark:fill-slate-900 stroke-teal-500" strokeWidth="1.5" />
          <text x="380" y="56" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">Message (Medium)</text>

          {/* Bottom curved return flow */}
          <path d="M 575 130 Q 380 170 185 130" className="stroke-teal-600 dark:stroke-teal-400 fill-none" strokeWidth="2.5" markerEnd="url(#comm-arrow)" />
          <rect x="305" y="130" width="150" height="36" rx="8" className="fill-white dark:fill-slate-900 stroke-teal-500" strokeWidth="1.5" />
          <text x="380" y="152" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">Message (Medium)</text>

          {/* Left Speaker / Sender and receiver */}
          <rect x="20" y="52" width="165" height="114" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" strokeWidth="1.5" />
          <text x="102" y="75" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[12.5px] font-semibold">Sender &amp; Receiver</text>
          <text x="102" y="96" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Listen · Understand</text>
          <text x="102" y="114" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Feedback · Ask · Respond</text>
          <text x="102" y="144" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">Encoding · &quot;I&quot; Messages</text>

          {/* Right Speaker / Sender and receiver */}
          <rect x="575" y="52" width="165" height="114" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" strokeWidth="1.5" />
          <text x="657" y="75" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[12.5px] font-semibold">Sender &amp; Receiver</text>
          <text x="657" y="96" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Listen · Understand</text>
          <text x="657" y="114" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Feedback · Ask · Respond</text>
          <text x="657" y="144" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[10px]">Decoding · Respect</text>

          <rect x="20" y="182" width="720" height="36" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="380" y="204" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">
            9 Elements: Speaker · Message · Encoding · Channel · Decoding · Receiver · Feedback · Context · Barrier
          </text>
          <defs>
            <marker id="comm-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L7,3 z" className="fill-teal-600 dark:fill-teal-400" />
            </marker>
          </defs>
        </svg>
      );

    case 'three-steps-dialogue':
      return (
        <svg viewBox="0 0 760 250" className="w-full h-auto" role="img" aria-label="Three (3) Steps to Dialogue Infographic">
          <text x="380" y="24" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[14px] font-semibold">THREE (3) STEPS TO DIALOGUE (p. 158)</text>

          {/* Step 1 */}
          <rect x="20" y="42" width="224" height="140" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="48" y="128" className="fill-teal-700 dark:fill-teal-400 text-[58px] font-bold">1</text>
          <text x="148" y="68" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">KNOW WHERE YOU STAND</text>
          <text x="96" y="94" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Vision</text>
          <text x="96" y="112" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Goals / Purpose</text>
          <text x="96" y="130" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Values</text>
          <text x="96" y="148" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Analyze the situation</text>

          {/* Step 2 */}
          <rect x="268" y="42" width="224" height="140" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" strokeWidth="1.5" />
          <text x="292" y="128" className="fill-teal-700 dark:fill-teal-300 text-[58px] font-bold">2</text>
          <text x="394" y="68" textAnchor="middle" className="fill-teal-900 dark:fill-teal-200 text-[12px] font-bold">MEET THE OTHER</text>
          <text x="342" y="92" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Dialogue</text>
          <text x="342" y="110" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Data gathering</text>
          <text x="342" y="128" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Explore interests</text>
          <text x="342" y="146" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Breaking of stereotypes</text>
          <text x="342" y="164" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Joint action</text>

          {/* Step 3 */}
          <rect x="516" y="42" width="224" height="140" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="540" y="128" className="fill-teal-700 dark:fill-teal-400 text-[58px] font-bold">3</text>
          <text x="642" y="66" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-bold">SEE WHAT WE CAN DO</text>
          <text x="642" y="80" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11.5px] font-bold">TOGETHER</text>
          <text x="588" y="106" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Generate, explore options</text>
          <text x="588" y="128" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Problem-solving</text>
          <text x="588" y="150" className="fill-slate-700 dark:fill-slate-300 text-[11px]">• Joint action</text>

          <rect x="20" y="196" width="720" height="40" rx="8" className="fill-slate-900 dark:fill-slate-800" />
          <text x="380" y="220" textAnchor="middle" className="fill-white text-[11.5px] font-medium">
            3 Features: Equality &amp; no coercion · Empathy · Open assumptions | 7-Step Process: Safe place → Objective → Capacity → Relationship → Committed → Prepared to change → No hidden agenda
          </text>
        </svg>
      );

    case 'active-listening':
      return (
        <svg viewBox="0 0 760 205" className="w-full h-auto" role="img" aria-label="Active Listening Whole-Person Cycle">
          {[
            { x: 20, num: '1–2', title: 'Hear Content & Feelings', sub: 'Words, tone & emotions' },
            { x: 205, num: '3–4', title: 'Observe & Affirm', sub: 'Verbal + nonverbal cues' },
            { x: 390, num: '5', title: 'Spot Mixed Signals', sub: 'Notice contradictions' },
            { x: 575, num: '6–7', title: 'Reflect & Verify', sub: 'Restate & invite feedback' },
          ].map((b, idx) => (
            <g key={idx}>
              <rect x={b.x} y="30" width="165" height="92" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
              <text x={b.x + 82} y="55" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 text-[11px] font-semibold">Skills {b.num}</text>
              <text x={b.x + 82} y="78" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12.5px] font-semibold">{b.title}</text>
              <text x={b.x + 82} y="100" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">{b.sub}</text>
            </g>
          ))}
          <rect x="20" y="142" width="720" height="46" rx="9" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" />
          <text x="380" y="170" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[12px] font-medium">
            Healing Effect: Non-judgmental space + Patience with silence → Reaffirms self-worth &amp; genuine connection
          </text>
        </svg>
      );

    case 'mediation-roadmap':
      return (
        <svg viewBox="0 0 760 275" className="w-full h-auto" role="img" aria-label="Mediator Intervention Process Overview">
          {/* Top overview cycle matching p. 164 */}
          <rect x="295" y="12" width="170" height="32" rx="6" className="fill-amber-50 dark:fill-amber-950/50 stroke-amber-500" strokeWidth="1.5" />
          <text x="380" y="32" textAnchor="middle" className="fill-amber-900 dark:fill-amber-300 text-[11.5px] font-bold">CONFLICT MAPPING</text>

          <path d="M 472 28 Q 525 28 532 58" className="stroke-teal-600 dark:stroke-teal-400 fill-none" strokeWidth="2" markerEnd="url(#med-arrow)" />
          <path d="M 228 58 Q 235 28 288 28" className="stroke-teal-600 dark:stroke-teal-400 fill-none" strokeWidth="2" markerEnd="url(#med-arrow)" />

          <rect x="18" y="62" width="166" height="196" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="101" y="92" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[11.5px] font-semibold">4. POST-MEDIATION</text>
          <text x="101" y="112" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">(Monitoring &amp;</text>
          <text x="101" y="128" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">Evaluation)</text>
          <text x="101" y="168" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10.5px]">(Or Med-Arb binding</text>
          <text x="101" y="183" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10.5px]">decision if deadlocked)</text>

          <rect x="200" y="62" width="360" height="196" rx="10" className="fill-teal-50/70 dark:fill-teal-950/40 stroke-teal-500" strokeWidth="1.5" />
          <text x="380" y="84" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[12.5px] font-semibold">3. MEDIATION ROAD MAP (7 Table Steps)</text>
          <text x="218" y="110" className="fill-slate-800 dark:fill-slate-200 text-[11px]">1. Mediator’s Opening Remarks</text>
          <text x="218" y="130" className="fill-slate-800 dark:fill-slate-200 text-[11px]">2. Parties Share Perspectives on the Problem</text>
          <text x="218" y="150" className="fill-slate-800 dark:fill-slate-200 text-[11px]">3. Mediator’s Summary of Issues</text>
          <text x="218" y="170" className="fill-slate-800 dark:fill-slate-200 text-[11px]">4. Problem Solving on Each Issue</text>
          <text x="218" y="190" className="fill-slate-800 dark:fill-slate-200 text-[11px]">5. Reaching Closure (Summarizing &amp; Packaging)</text>
          <text x="218" y="210" className="fill-slate-800 dark:fill-slate-200 text-[11px]">6. Writing and Signing of Agreement</text>
          <text x="218" y="230" className="fill-slate-800 dark:fill-slate-200 text-[11px]">7. Healing and Reconciliation</text>

          <rect x="576" y="62" width="166" height="196" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="659" y="92" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[11.5px] font-semibold">2. PRE-MEDIATION</text>
          <text x="659" y="112" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[11px]">(Conciliation)</text>
          <text x="659" y="148" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">Building trust &amp; readiness</text>
          <text x="659" y="164" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">before formal table talks</text>

          <path d="M 576 160 L 564 160" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2" markerEnd="url(#med-arrow)" />
          <path d="M 200 160 L 188 160" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2" markerEnd="url(#med-arrow)" />
          <defs>
            <marker id="med-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
              <path d="M0,0 L0,7 L6,3.5 z" className="fill-teal-600 dark:fill-teal-400" />
            </marker>
          </defs>
        </svg>
      );

    case 'traditional-mindanao-adr':
      return (
        <svg viewBox="0 0 760 220" className="w-full h-auto" role="img" aria-label="Traditional Mindanao Rido Resolution Process">
          {[
            { x: 18, step: 'Step 1', title: 'Salsilah Tracing', sub: 'Katotonganaya & Bangsa' },
            { x: 202, step: 'Step 2', title: 'Elder Mediation', sub: 'Facts, counseling & terms' },
            { x: 386, step: 'Step 3', title: 'Kandori Feast', sub: 'Public LGU/clan covenant' },
            { x: 570, step: 'Step 4', title: 'Hiyas & Healing', sub: 'Blood money & intermarriage' },
          ].map((n, idx) => (
            <g key={idx}>
              <rect x={n.x} y="34" width="170" height="106" rx="10" className={idx === 2 ? 'fill-teal-50 dark:fill-teal-950/60 stroke-teal-500' : 'fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700'} strokeWidth="1.5" />
              <text x={n.x + 85} y="60" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[11px] font-semibold uppercase">{n.step}</text>
              <text x={n.x + 85} y="86" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">{n.title}</text>
              <text x={n.x + 85} y="110" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">{n.sub}</text>
            </g>
          ))}
          <text x="380" y="182" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-medium">
            Goal: Transform Rido (clan feud) by restoring shared kinship, honor, and community harmony
          </text>
        </svg>
      );

    case 'lederach-transformation':
      return (
        <svg viewBox="0 0 760 245" className="w-full h-auto" role="img" aria-label="Lederach Journey Metaphor and Miall 5 Transformers">
          <rect x="20" y="20" width="340" height="205" rx="12" className="fill-teal-50/60 dark:fill-teal-950/35 stroke-teal-500" strokeWidth="1.5" />
          <text x="190" y="46" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[13px] font-semibold">Lederach’s Journey Metaphor (2003)</text>
          <text x="40" y="78" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">Head:</text>
          <text x="95" y="78" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">Envision &amp; respond positively</text>
          <text x="40" y="112" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">Heart:</text>
          <text x="95" y="112" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">Relationships &amp; life-giving ebb/flow</text>
          <text x="40" y="146" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">Hands:</text>
          <text x="95" y="146" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">Constructive hands-on change processes</text>
          <text x="40" y="180" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-semibold">Legs/Feet:</text>
          <text x="115" y="180" className="fill-slate-700 dark:fill-slate-300 text-[11.5px]">Reduce violence &amp; increase justice</text>
          <text x="40" y="204" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">Peace = dynamic &quot;process-structure&quot;</text>

          <rect x="385" y="20" width="355" height="205" rx="12" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="562" y="46" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">Hugh Miall’s 5 Transformers (2004)</text>
          <text x="405" y="76" className="fill-teal-700 dark:fill-teal-300 text-[11.5px] font-medium">• Contradiction → Context | Attitude → Memory | Behavior → Relation</text>
          <text x="405" y="108" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">1. Context Transformations (Global/Regional)</text>
          <text x="405" y="130" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">2. Structure Transformations (Power &amp; Markets)</text>
          <text x="405" y="152" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">3. Actor Transformations (Leadership, Goals &amp; Changing Actors)</text>
          <text x="405" y="174" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">4. Issue Transformations (Reframing &amp; De-linking)</text>
          <text x="405" y="196" className="fill-slate-800 dark:fill-slate-200 text-[11.5px]">5. Personal / Elite Transformations (Heart &amp; Will)</text>
        </svg>
      );

    case 'miall-expanded-triangle':
      return (
        <svg viewBox="0 0 760 320" className="w-full h-auto" role="img" aria-label="Figure 1: Expanding the Conflict Triangle — Transformers and Triggers at Different System Levels">
          <defs>
            <marker id="miall-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
              <path d="M0,0 L0,6 L7,3 z" className="fill-slate-800 dark:fill-teal-300" />
            </marker>
          </defs>
          {/* Outer concentric circles */}
          <circle cx="380" cy="166" r="144" className="fill-slate-50 dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <circle cx="380" cy="176" r="120" className="fill-white dark:fill-slate-900/90 stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <circle cx="380" cy="186" r="96" className="fill-teal-50/40 dark:fill-teal-950/30 stroke-teal-500 dark:stroke-teal-600" strokeWidth="1.5" />

          {/* Level badges at top of each ring */}
          <rect x="336" y="14" width="88" height="20" rx="4" className="fill-white dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600" />
          <text x="380" y="28" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">global level</text>

          <rect x="330" y="42" width="100" height="20" rx="4" className="fill-white dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600" />
          <text x="380" y="56" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">regional level</text>

          <rect x="318" y="70" width="124" height="20" rx="4" className="fill-white dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600" />
          <text x="380" y="84" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">state/society level</text>

          <rect x="348" y="96" width="64" height="18" rx="4" className="fill-teal-50 dark:fill-teal-950 stroke-teal-500" />
          <text x="380" y="109" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[10.5px] font-semibold">context</text>

          {/* Inner ABC Triangle */}
          <polygon points="380,124 320,218 440,218" className="fill-white dark:fill-slate-900 stroke-slate-800 dark:stroke-teal-300" strokeWidth="2" />
          <text x="380" y="146" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">C</text>
          <text x="338" y="211" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">A</text>
          <text x="422" y="211" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">B</text>

          {/* Context elements inside state/society ring */}
          <text x="322" y="134" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px] font-medium">development</text>
          <text x="438" y="134" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px] font-medium">governance</text>
          <text x="306" y="172" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px] font-medium">institutions</text>
          <text x="454" y="172" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px] font-medium">culture</text>

          <rect x="308" y="226" width="66" height="18" rx="4" className="fill-white dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600" />
          <text x="341" y="239" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10px] font-medium">memories</text>

          <rect x="386" y="226" width="76" height="18" rx="4" className="fill-white dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600" />
          <text x="424" y="239" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10px] font-medium">relationships</text>

          <text x="380" y="264" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10.5px] font-medium">communities</text>

          {/* Left Box: Transformers */}
          <rect x="18" y="130" width="166" height="114" rx="8" className="fill-teal-800 dark:fill-teal-700" />
          <text x="101" y="156" textAnchor="middle" className="fill-white text-[12px] font-bold">transformers</text>
          <text x="101" y="175" textAnchor="middle" className="fill-teal-100 text-[11px]">e.g. Track I,</text>
          <text x="101" y="192" textAnchor="middle" className="fill-teal-100 text-[11px]">Track II, Track III</text>
          <text x="101" y="209" textAnchor="middle" className="fill-teal-100 text-[11px]">initiatives</text>
          <path d="M 186 184 L 322 184" className="stroke-slate-800 dark:stroke-teal-300" strokeWidth="2.5" markerEnd="url(#miall-arrow)" />

          {/* Right Box: Triggers */}
          <rect x="576" y="118" width="166" height="118" rx="8" className="fill-slate-800 dark:fill-slate-700" />
          <text x="659" y="144" textAnchor="middle" className="fill-white text-[12px] font-bold">triggers</text>
          <text x="659" y="163" textAnchor="middle" className="fill-slate-200 text-[11px]">e.g. arms sales,</text>
          <text x="659" y="180" textAnchor="middle" className="fill-slate-200 text-[11px]">diasporas, overspill</text>
          <text x="659" y="197" textAnchor="middle" className="fill-slate-200 text-[11px]">of regional conflicts</text>
          <path d="M 574 184 L 438 184" className="stroke-slate-800 dark:stroke-teal-300" strokeWidth="2.5" markerEnd="url(#miall-arrow)" />
        </svg>
      );

    case 'healing-spiral':
      return (
        <svg viewBox="0 0 760 215" className="w-full h-auto" role="img" aria-label="Physical and Spiritual Healing Strategies">
          <rect x="20" y="24" width="340" height="72" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="190" y="52" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">Physical Healing (Body)</text>
          <text x="190" y="74" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Meditation · Calm breathing · Rest & physical care</text>

          <rect x="400" y="24" width="340" height="72" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" />
          <text x="570" y="52" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[13px] font-semibold">Spiritual Healing (Mind & Spirit)</text>
          <text x="570" y="74" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">Empathy · Prayer · Forgiveness · Releasing bitterness</text>

          {[
            { x: 20, t: '1. Mind Yourself', d: 'Quiet reflection & lessons' },
            { x: 205, t: '2. Mind Others', d: 'Sympathy & support group' },
            { x: 390, t: '3. Talk to God', d: 'Prayer, mercy & guidance' },
            { x: 575, t: '4. Move On', d: 'Undo harm & widen view' },
          ].map((s, i) => (
            <g key={i}>
              <rect x={s.x} y="122" width="165" height="68" rx="9" className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-700" />
              <text x={s.x + 82} y="150" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12.5px] font-semibold">{s.t}</text>
              <text x={s.x + 82} y="170" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[11px]">{s.d}</text>
            </g>
          ))}
        </svg>
      );

    case 'humility-closure':
      return (
        <svg viewBox="0 0 760 205" className="w-full h-auto" role="img" aria-label="Expressions of Humility Leading to Closure">
          {[
            { x: 18, num: '1', t: 'Recognize Hurt', s: 'See the brokenness' },
            { x: 165, num: '2', t: 'Admit Fault', s: 'Own your role' },
            { x: 312, num: '3', t: 'Express Regret', s: '"I am sorry"' },
            { x: 459, num: '4', t: 'Forgiveness', s: 'Ask & grant freely' },
          ].map((c, idx) => (
            <g key={idx}>
              <rect x={c.x} y="38" width="132" height="92" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
              <text x={c.x + 66} y="62" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 text-[11px] font-semibold">Humility {c.num}</text>
              <text x={c.x + 66} y="85" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12.5px] font-semibold">{c.t}</text>
              <text x={c.x + 66} y="106" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">{c.s}</text>
            </g>
          ))}
          <rect x="606" y="38" width="136" height="92" rx="10" className="fill-teal-600 dark:fill-teal-500" />
          <text x="674" y="75" textAnchor="middle" className="fill-white text-[14px] font-semibold">Closure</text>
          <text x="674" y="96" textAnchor="middle" className="fill-teal-50 text-[11px]">End of Conflict</text>
          <text x="674" y="112" textAnchor="middle" className="fill-teal-50 text-[11px]">Brand New Self</text>

          <text x="380" y="170" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[12px] font-medium">
            Humility neutralizes pride and arrogance, turning past brokenness into a renewed relationship
          </text>
        </svg>
      );

    case 'peace-education-tree':
      return (
        <svg viewBox="0 0 760 332" className="w-full h-auto block" role="img" aria-label="Peace Education as a Tree with Ten Branches and Historical Roots">
          <text x="380" y="22" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
            PEACE EDUCATION: ROOTS, TRUNK &amp; TEN ROBUST BRANCHES (p. 39–44)
          </text>

          {/* 10 Branches (2 rows of 5 cards) */}
          {[
            { x: 18, y: 40, t: '1. Disarmament', s: 'IANSA · PhilANSA' },
            { x: 165, y: 40, t: '2. Human Rights', s: 'UDHR · CEDAW · CRC' },
            { x: 312, y: 40, t: '3. Global Ed.', s: 'Fersh (1990)' },
            { x: 459, y: 40, t: '4. Conflict Res.', s: 'Peer Mediation' },
            { x: 606, y: 40, t: '5. Multicultural', s: 'Cultural Equity' },
            { x: 18, y: 102, t: '6. Intl. Underst.', s: 'UNESCO 1974/95' },
            { x: 165, y: 102, t: '7. Interfaith Ed.', s: '1893 · Post-9/11' },
            { x: 312, y: 102, t: '8. Development', s: 'Harris (2003)' },
            { x: 459, y: 102, t: '9. Gender-Fair', s: 'Moffat (2000)' },
            { x: 606, y: 102, t: '10. Environment', s: 'Our Common Future' },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={b.y} width="136" height="50" rx="8" className="fill-teal-50 dark:fill-teal-950/60 stroke-teal-500" strokeWidth="1.25" />
              <text x={b.x + 68} y={b.y + 22} textAnchor="middle" className="fill-teal-900 dark:fill-teal-200 text-[11px] font-semibold">{b.t}</text>
              <text x={b.x + 68} y={b.y + 38} textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[9.5px]">{b.s}</text>
            </g>
          ))}

          {/* Trunk / Core (widened with generous margins) */}
          <line x1="380" y1="152" x2="380" y2="174" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="3" />
          <rect x="44" y="174" width="672" height="58" rx="10" className="fill-slate-900 dark:fill-slate-800 stroke-teal-500" strokeWidth="1.5" />
          <text x="380" y="198" textAnchor="middle" className="fill-white text-[11.5px] font-semibold">
            Soul of Education · Planetary Consciousness (Reardon) · Conscientisation (Freire)
          </text>
          <text x="380" y="218" textAnchor="middle" className="fill-teal-300 text-[10.5px]">
            Significance (Miriam College): Both a Practical Alternative &amp; an Ethical Imperative
          </text>

          {/* Historical Roots */}
          <line x1="380" y1="232" x2="380" y2="254" className="stroke-amber-600 dark:stroke-amber-400" strokeWidth="2.5" />
          {[
            { x: 20, t: 'WWI (1914–1918)', s: 'NGOs & Intel. Coop.' },
            { x: 205, t: 'WWII (1939–1945)', s: 'UN & UNESCO (1946)' },
            { x: 390, t: 'Maria Montessori', s: 'Peace via Education' },
            { x: 575, t: 'UN CRC (1989)', s: 'Child Rights & Peace' },
          ].map((r, i) => (
            <g key={i}>
              <rect x={r.x} y="254" width="165" height="54" rx="8" className="fill-amber-50 dark:fill-amber-950/40 stroke-amber-500" strokeWidth="1.25" />
              <text x={r.x + 82} y="277" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[11px] font-semibold">{r.t}</text>
              <text x={r.x + 82} y="295" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">{r.s}</text>
            </g>
          ))}
        </svg>
      );

    case 'defining-peace-chart':
      return (
        <svg viewBox="0 0 760 338" className="w-full h-auto block" role="img" aria-label="Defining Peace Diagram: Negative Peace vs Positive Peace">
          <text x="380" y="20" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
            DEFINING PEACE: NEGATIVE VS. POSITIVE PEACE (Textbook p. 48)
          </text>

          {/* Top PEACE badge */}
          <rect x="305" y="34" width="150" height="36" rx="8" className="fill-teal-600 dark:fill-teal-500" />
          <text x="380" y="57" textAnchor="middle" className="fill-white text-[14px] font-bold">PEACE</text>

          {/* Diagonal top lines */}
          <line x1="330" y1="70" x2="170" y2="104" className="stroke-slate-500 dark:stroke-slate-400" strokeWidth="2" />
          <line x1="430" y1="70" x2="540" y2="104" className="stroke-teal-600 dark:stroke-teal-400" strokeWidth="2" />

          {/* Left Branch: Negative Peace */}
          <rect x="40" y="104" width="260" height="46" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <text x="170" y="124" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">NEGATIVE PEACE</text>
          <text x="170" y="141" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">Absence of organized collective violence</text>

          <line x1="170" y1="150" x2="170" y2="180" className="stroke-rose-500" strokeWidth="2" />
          <rect x="55" y="180" width="230" height="60" rx="8" className="fill-rose-50 dark:fill-rose-950/40 stroke-rose-400" strokeWidth="1.5" />
          <text x="170" y="202" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[12px] font-bold">DIRECT VIOLENCE</text>
          <text x="170" y="218" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">War · Torture · Physical Harm</text>
          <text x="170" y="232" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">(Can coexist with structural injustice)</text>

          {/* Right Branch: Positive Peace (centered at x=540 over 340..740) */}
          <rect x="395" y="104" width="290" height="46" rx="8" className="fill-teal-50 dark:fill-teal-950/60 stroke-teal-500" strokeWidth="1.5" />
          <text x="540" y="124" textAnchor="middle" className="fill-teal-900 dark:fill-teal-200 text-[12px] font-bold">POSITIVE PEACE</text>
          <text x="540" y="141" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[10px]">Just relationships · Equality · Cooperation</text>

          <line x1="540" y1="150" x2="402" y2="180" className="stroke-amber-500" strokeWidth="1.5" />
          <line x1="540" y1="150" x2="540" y2="180" className="stroke-amber-500" strokeWidth="1.5" />
          <line x1="540" y1="150" x2="678" y2="180" className="stroke-amber-500" strokeWidth="1.5" />

          {[
            { x: 340, w: 124, t: 'STRUCTURAL', b: 'VIOLENCE', s: 'Poverty · Inequality' },
            { x: 473, w: 134, t: 'SOCIO-CULTURAL', b: 'VIOLENCE', s: 'Bias · Prejudice' },
            { x: 616, w: 124, t: 'ECOLOGICAL', b: 'VIOLENCE', s: 'Ecocide · Pollution' },
          ].map((v, i) => (
            <g key={i}>
              <rect x={v.x} y="180" width={v.w} height="60" rx="8" className="fill-amber-50 dark:fill-amber-950/40 stroke-amber-500" strokeWidth="1.25" />
              <text x={v.x + v.w / 2} y="199" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10px] font-bold">{v.t}</text>
              <text x={v.x + v.w / 2} y="213" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10px] font-bold">{v.b}</text>
              <text x={v.x + v.w / 2} y="229" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[9px]">{v.s}</text>
            </g>
          ))}

          {/* Converging bottom lines to VIOLENCE */}
          <line x1="170" y1="240" x2="310" y2="274" className="stroke-rose-500" strokeWidth="1.8" />
          <line x1="402" y1="240" x2="365" y2="274" className="stroke-amber-500" strokeWidth="1.5" />
          <line x1="540" y1="240" x2="405" y2="274" className="stroke-amber-500" strokeWidth="1.5" />
          <line x1="678" y1="240" x2="445" y2="274" className="stroke-amber-500" strokeWidth="1.5" />

          {/* Bottom Box widened so label fits comfortably */}
          <rect x="200" y="274" width="360" height="44" rx="8" className="fill-slate-900 dark:fill-slate-800 stroke-rose-500" strokeWidth="1.5" />
          <text x="380" y="301" textAnchor="middle" className="fill-white text-[12.5px] font-bold">
            VIOLENCE (Human &amp; Ecological Harm)
          </text>
        </svg>
      );

    case 'components-peace-concentric':
      return (
        <svg viewBox="0 0 760 350" className="w-full h-auto block" role="img" aria-label="Levels and Four Components of Peace Concentric Model">
          <text x="380" y="22" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">
            LEVELS OF PEACE &amp; FOUR HARMONIOUS COMPONENTS (Textbook p. 51)
          </text>

          {/* Left Concentric Circles */}
          <circle cx="190" cy="190" r="142" className="fill-teal-50/50 dark:fill-teal-950/30 stroke-teal-500" strokeWidth="1.5" />
          <circle cx="190" cy="205" r="113" className="fill-white dark:fill-slate-900 stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <circle cx="190" cy="221" r="85" className="fill-slate-100 dark:fill-slate-800 stroke-slate-400 dark:stroke-slate-600" strokeWidth="1.5" />
          <circle cx="190" cy="237" r="58" className="fill-amber-50 dark:fill-amber-950/50 stroke-amber-500" strokeWidth="1.5" />
          <circle cx="190" cy="256" r="34" className="fill-teal-600 dark:fill-teal-500" />

          <text x="190" y="68" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[9.5px] font-bold">Humans, Earth</text>
          <text x="190" y="80" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[9.5px] font-bold">&amp; Beyond</text>
          <text x="190" y="112" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10px] font-semibold">Global Peace</text>
          <text x="190" y="156" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10px] font-semibold">Intergroup / Social</text>
          <text x="190" y="198" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[10px] font-semibold">Interpersonal</text>
          <text x="190" y="254" textAnchor="middle" className="fill-white text-[10px] font-bold">Personal</text>
          <text x="190" y="266" textAnchor="middle" className="fill-teal-100 text-[9px]">Peace</text>

          {/* Right Side: Mapped Components (4 Harmonies) */}
          {[
            { y: 46, border: 'stroke-teal-500', bg: 'fill-teal-50/70 dark:fill-teal-950/40', title: '1. Harmony with God / Sacred Source', sub: 'Prayer, spiritual grounding & Peace with Beyond' },
            { y: 118, border: 'stroke-amber-500', bg: 'fill-amber-50/70 dark:fill-amber-950/40', title: '2. Harmony with the Self (Personal)', sub: 'Self-respect, love, hope, health & clear conscience' },
            { y: 190, border: 'stroke-sky-500', bg: 'fill-sky-50/70 dark:fill-sky-950/40', title: '3. Harmony with Others (Kapwa · Social)', sub: 'Interpersonal & intergroup justice, empathy, trust' },
            { y: 262, border: 'stroke-emerald-500', bg: 'fill-emerald-50/70 dark:fill-emerald-950/40', title: '4. Harmony with Nature (Earth)', sub: 'Sustainable living, simple lifestyle & eco-care' },
          ].map((c, idx) => (
            <g key={idx}>
              <rect x="364" y={c.y} width="376" height="58" rx="10" className={`${c.bg} ${c.border}`} strokeWidth="1.5" />
              <text x="382" y={c.y + 24} className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">{c.title}</text>
              <text x="382" y={c.y + 43} className="fill-slate-600 dark:fill-slate-400 text-[10.5px]">{c.sub}</text>
            </g>
          ))}
        </svg>
      );

    case 'culture-of-peace-flower':
      return (
        <svg viewBox="0 0 760 340" className="w-full h-auto block" role="img" aria-label="Cawagas and Toh Flower-Petal Model of a Culture of Peace">
          <text x="380" y="22" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13px] font-semibold">
            CULTURE OF PEACE: FLOWER-PETAL MODEL (Cawagas &amp; Toh, 2002 — Figure 2, p. 55)
          </text>

          {/* Left: Flower Petal Diagram centered at (220, 182) with wide 156px petals */}
          {[
            { cx: 220, cy: 72, t1: 'Dismantling the', t2: 'Culture of War' },
            { cx: 334, cy: 128, t1: 'Human Rights &', t2: 'Responsibilities' },
            { cx: 334, cy: 236, t1: 'Living with Justice', t2: '& Compassion' },
            { cx: 220, cy: 292, t1: 'Cultural Respect,', t2: 'Reconciliation & Solidarity' },
            { cx: 106, cy: 236, t1: 'Living in Harmony', t2: 'with the Earth' },
            { cx: 106, cy: 128, t1: 'Cultivating', t2: 'Inner Peace' },
          ].map((p, i) => (
            <g key={i}>
              <line x1="220" y1="182" x2={p.cx} y2={p.cy} className="stroke-teal-500/60" strokeWidth="2.5" />
              <rect x={p.cx - 78} y={p.cy - 25} width="156" height="50" rx="24" className="fill-teal-50 dark:fill-teal-950/60 stroke-teal-500" strokeWidth="1.5" />
              <text x={p.cx} y={p.cy - 4} textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[10px] font-semibold">{p.t1}</text>
              <text x={p.cx} y={p.cy + 12} textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[9.5px]">{p.t2}</text>
            </g>
          ))}

          {/* Center Core */}
          <circle cx="220" cy="182" r="46" className="fill-teal-600 dark:fill-teal-500 stroke-white dark:stroke-slate-900" strokeWidth="3" />
          <text x="220" y="172" textAnchor="middle" className="fill-white text-[10.5px] font-bold">Educating for</text>
          <text x="220" y="186" textAnchor="middle" className="fill-white text-[10.5px] font-bold">a Culture</text>
          <text x="220" y="200" textAnchor="middle" className="fill-white text-[10.5px] font-bold">of Peace</text>

          {/* Right Comparison Panel */}
          <rect x="438" y="46" width="302" height="272" rx="12" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="589" y="72" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12.5px] font-bold">3 Culture of Peace Models</text>
          <text x="456" y="100" className="fill-teal-700 dark:fill-teal-300 text-[11px] font-bold">Origin (1989):</text>
          <text x="456" y="117" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">Yamoussoukro, Côte d’Ivoire Congress</text>

          <text x="456" y="148" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">1. UNESCO Model (UNGA 1999)</text>
          <text x="456" y="165" className="fill-slate-600 dark:fill-slate-400 text-[10px]">8 Action Areas · Lacks explicit inner peace</text>

          <text x="456" y="196" className="fill-teal-700 dark:fill-teal-300 text-[11px] font-bold">2. Flower-Petal Model (2002)</text>
          <text x="456" y="213" className="fill-slate-600 dark:fill-slate-400 text-[10px]">6 holistic petals + inner peace included</text>

          <text x="456" y="244" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-bold">3. Integral Model (UPEACE)</text>
          <text x="456" y="261" className="fill-slate-600 dark:fill-slate-400 text-[10px]">Mandala centered on the human person</text>
          <text x="456" y="277" className="fill-slate-600 dark:fill-slate-400 text-[10px]">(ethical, mental, emotional, action realms)</text>
        </svg>
      );

    case 'islam-pillars-iman':
      return (
        <svg viewBox="0 0 760 335" className="w-full h-auto block" role="img" aria-label="Islam as Deen: Six Articles of Iman and Five Pillars of Islam">
          <text x="380" y="22" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
            ISLAM AS A DEEN: IMAN (THE SEED) &amp; FIVE PILLARS (THE TREE)
          </text>

          {/* Top Bar (2 centered lines for generous side padding) */}
          <rect x="20" y="34" width="720" height="46" rx="8" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" />
          <text x="380" y="53" textAnchor="middle" className="fill-teal-900 dark:fill-teal-200 text-[11px] font-semibold">
            Root Words: Salam (Peace) &amp; Silm (Surrender to Allah)
          </text>
          <text x="380" y="70" textAnchor="middle" className="fill-teal-800 dark:fill-teal-300 text-[10.5px]">
            Deen = Complete Way of Life (Qur’an 3:19) · ‘Ibadah = Total Sincere Devotion
          </text>

          {/* Left Box: 6 Articles of Iman */}
          <rect x="20" y="92" width="350" height="224" rx="10" className="fill-amber-50/70 dark:fill-amber-950/35 stroke-amber-500" strokeWidth="1.5" />
          <text x="195" y="116" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[12px] font-bold">Six Articles of Iman (Faith / Seed)</text>
          <text x="36" y="144" className="fill-slate-800 dark:fill-slate-200 text-[10.5px]">1. Allah (Tawhid · As-Salam · 99 Names)</text>
          <text x="36" y="172" className="fill-slate-800 dark:fill-slate-200 text-[10.5px]">2. Angels (Light · Jibreel, Mikaael, etc.)</text>
          <text x="36" y="200" className="fill-slate-800 dark:fill-slate-200 text-[10.5px]">3. Revealed Books (Tawrah, Zabur, Injil, Qur’an)</text>
          <text x="36" y="228" className="fill-slate-800 dark:fill-slate-200 text-[10.5px]">4. Messengers (124k · 25 named · 5 Ulul Azmi)</text>
          <text x="36" y="256" className="fill-slate-800 dark:fill-slate-200 text-[10.5px]">5. Last Day (Barzakh · Qiyamah · Mizan Scale)</text>
          <text x="36" y="284" className="fill-slate-800 dark:fill-slate-200 text-[10.5px]">6. Divine Decree (Al-Qadar — Human choice)</text>

          {/* Right Box: 5 Pillars of Islam */}
          <rect x="390" y="92" width="350" height="224" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="565" y="116" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">Five Pillars of Islam (Arkaanul Islam / Tree)</text>
          <text x="406" y="144" className="fill-slate-800 dark:fill-slate-200 text-[10.5px]">1. Shahadatayn — Allah’s Oneness &amp; Prophethood</text>
          <text x="406" y="172" className="fill-slate-800 dark:fill-slate-200 text-[10.5px]">2. Salah (17 Fard Raka’at · Wudu · Qiblah):</text>
          <text x="418" y="190" className="fill-teal-800 dark:fill-teal-300 text-[10px] font-semibold">Fajr (2) · Dhuhr (4) · Asr (4) · Maghrib (3) · Isha (4)</text>
          <text x="406" y="220" className="fill-slate-800 dark:fill-slate-200 text-[10.5px]">3. Zakah (2.5% above Nisaab · 8 groups, 9:60)</text>
          <text x="406" y="248" className="fill-slate-800 dark:fill-slate-200 text-[10.5px]">4. Sawm (Ramadhan · Laylatul Qadr · Eid al-Fitr)</text>
          <text x="406" y="276" className="fill-slate-800 dark:fill-slate-200 text-[10.5px]">5. Hajj (Ihram · Tawaf · Arafat · Eid al-Adha)</text>
        </svg>
      );

    case 'islam-peace-sources':
      return (
        <svg viewBox="0 0 760 272" className="w-full h-auto block" role="img" aria-label="Four Pillars of Peace in Islam">
          <text x="380" y="22" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
            THE CONCEPT OF PEACE IN ISLAM: FOUR FOUNDATIONAL SOURCES
          </text>

          {[
            { x: 18, num: '1', title: 'Allah: As-Salam', q: 'Qur’an 59:23', d1: 'Peace is a Divine Name;', d2: 'source & return of peace' },
            { x: 202, num: '2', title: 'The Qur’an', q: 'Qur’an 5:16 · 97:1-5', d1: 'Via Angel Jibreel; guides', d2: 'to Dar as-Salam (6:127)' },
            { x: 386, num: '3', title: 'Prophet Muhammad', q: 'Qur’an 21:107 · 33:21', d1: 'Universal mercy to all', d2: 'creation (‘Alamin)' },
            { x: 570, num: '4', title: 'Every Muslim', q: 'Qur’an 24:27 · 25:63', d1: 'Greets with Assalamu', d2: 'alaykum & lives humbly' },
          ].map((c, idx) => (
            <g key={idx}>
              <rect x={c.x} y="42" width="172" height="138" rx="10" className={idx === 0 ? 'fill-teal-50 dark:fill-teal-950/60 stroke-teal-500' : 'fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700'} strokeWidth="1.5" />
              <text x={c.x + 86} y="66" textAnchor="middle" className="fill-teal-700 dark:fill-teal-400 text-[11px] font-bold">Source {c.num}</text>
              <text x={c.x + 86} y="90" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12.5px] font-bold">{c.title}</text>
              <text x={c.x + 86} y="112" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[10.5px] font-medium">{c.q}</text>
              <text x={c.x + 86} y="136" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">{c.d1}</text>
              <text x={c.x + 86} y="152" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">{c.d2}</text>
            </g>
          ))}

          {/* Bottom Bar wrapped to 2 lines */}
          <rect x="18" y="196" width="724" height="58" rx="9" className="fill-slate-900 dark:fill-slate-800" />
          <text x="380" y="218" textAnchor="middle" className="fill-teal-300 text-[11px] font-bold">
            7 Prophetic Duties (Bukhari &amp; Muslim):
          </text>
          <text x="380" y="238" textAnchor="middle" className="fill-white text-[10.5px] font-medium">
            Visit sick · Attend funerals · Bless sneezer · Aid weak · Help oppressed · Spread Salam · Fulfill oaths
          </text>
        </svg>
      );

    case 'stewardship-khalifa':
      return (
        <svg viewBox="0 0 760 272" className="w-full h-auto block" role="img" aria-label="Islamic Stewardship Khalifa and Ecological Accountability">
          <text x="380" y="22" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
            MAN AS VICEGERENT (KHALIFA): STEWARDSHIP &amp; ACCOUNTABILITY
          </text>

          <rect x="20" y="40" width="228" height="146" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" strokeWidth="1.5" />
          <text x="134" y="66" textAnchor="middle" className="fill-teal-900 dark:fill-teal-200 text-[12px] font-bold">1. Vicegerent (Khalifa)</text>
          <text x="134" y="88" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">Qur’an 2:30 · Trust on Earth</text>
          <text x="134" y="114" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• Tawhid (Oneness) vs. Shirk</text>
          <text x="134" y="134" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• World is “green &amp; pleasant”</text>
          <text x="134" y="154" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• All creatures = God’s family</text>

          <rect x="266" y="40" width="228" height="146" rx="10" className="fill-amber-50/70 dark:fill-amber-950/35 stroke-amber-500" strokeWidth="1.5" />
          <text x="380" y="66" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[12px] font-bold">2. Individual Accountability</text>
          <text x="380" y="88" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">Qur’an 53:38-41 · 17:15 · 54:53</text>
          <text x="380" y="114" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• No soul bears another’s burden</text>
          <text x="380" y="134" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• Small &amp; great deeds recorded</text>
          <text x="380" y="154" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• Reject waste (Al-Musrifun)</text>

          <rect x="512" y="40" width="228" height="146" rx="10" className="fill-rose-50/70 dark:fill-rose-950/35 stroke-rose-400" strokeWidth="1.5" />
          <text x="626" y="66" textAnchor="middle" className="fill-rose-800 dark:fill-rose-300 text-[12px] font-bold">3. Ban Ecological Fasad</text>
          <text x="626" y="88" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">Qur’an 7:56 · 30:41 · 2:11-12</text>
          <text x="626" y="114" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• Protect 50-yr trees &amp; water</text>
          <text x="626" y="134" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• Ban dynamite/blast fishing</text>
          <text x="626" y="154" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• Segregate &amp; compost waste</text>

          <rect x="20" y="200" width="720" height="54" rx="9" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="380" y="222" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[11px] font-semibold">
            Hadith of Abi Sa’eed Al-Khudree — 3-Step Civic Duty When Seeing Harm:
          </text>
          <text x="380" y="241" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[10.5px]">
            1. Change it with your Hand (Action) → 2. With your Tongue (Speak Out) → 3. With your Heart (Weakest Iman)
          </text>
        </svg>
      );

    case 'islam-rights-haq':
      return (
        <svg viewBox="0 0 760 294" className="w-full h-auto block" role="img" aria-label="Haq Concept: Rights and Responsibilities Across Five Spheres">
          <text x="380" y="22" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
            HAQ (الحق): RECIPROCAL RIGHTS &amp; RESPONSIBILITIES IN ISLAM
          </text>

          <rect x="20" y="34" width="720" height="46" rx="8" className="fill-teal-600 dark:fill-teal-500" />
          <text x="380" y="53" textAnchor="middle" className="fill-white text-[11.5px] font-bold">
            Haq = Both Right &amp; Duty (Linked to Al Haq, “The Truth”) · Hadith of Salman &amp; Abu Darda’
          </text>
          <text x="380" y="70" textAnchor="middle" className="fill-teal-50 text-[10px]">
            “Your Lord has a right on you, your soul &amp; body have a right on you, and your family has a right on you.”
          </text>

          {[
            { x: 18, t: '1. Self', s1: 'Reason & spirit;', s2: 'Needs vs. Wants' },
            { x: 165, t: '2. Family', s1: 'Spouses as “garment”', s2: 'Care & moral duty' },
            { x: 312, t: '3. Fellow Humans', s1: 'Equal Haq incl.', s2: 'non-Muslims & kin' },
            { x: 459, t: '4. Women', s1: 'Equal soul & wealth;', s2: 'daughter/wife/mother' },
            { x: 606, t: '5. Children', s1: 'Azan, Iqamah & Aqiqa;', s2: 'study & protection' },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y="94" width="136" height="114" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
              <text x={b.x + 68} y="124" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[12px] font-bold">{b.t}</text>
              <text x={b.x + 68} y="152" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10px]">{b.s1}</text>
              <text x={b.x + 68} y="172" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">{b.s2}</text>
            </g>
          ))}

          {/* Bottom Bar wrapped cleanly onto 2 lines */}
          <rect x="18" y="222" width="724" height="54" rx="8" className="fill-amber-50 dark:fill-amber-950/40 stroke-amber-500" />
          <text x="380" y="244" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[11px] font-semibold">
            Qur’an 4:36 &amp; 17:23-24: Worship God alone and uphold justice
          </text>
          <text x="380" y="262" textAnchor="middle" className="fill-amber-800 dark:fill-amber-300 text-[10.5px]">
            toward parents, kin, orphans, the poor (Al-Masakin), neighbors, and wayfarers
          </text>
        </svg>
      );

    case 'jihad-levels':
      return (
        <svg viewBox="0 0 760 296" className="w-full h-auto block" role="img" aria-label="Greater Inner Jihad vs Lesser Defensive Jihad and 5 Ulama Forms">
          <text x="380" y="22" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
            JIHAD AS STRIVING FOR GOODNESS: GREATER VS. LESSER JIHAD
          </text>

          {/* Left: Greater Jihad */}
          <rect x="20" y="40" width="348" height="164" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" strokeWidth="1.5" />
          <text x="194" y="65" textAnchor="middle" className="fill-teal-900 dark:fill-teal-200 text-[12px] font-bold">Greater / Inner Jihad (Jihad An-Nafs)</text>
          <text x="36" y="92" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">• Striving &amp; exerting moral effort in God’s way</text>
          <text x="36" y="114" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">• Lifelong inner battle against ego, anger &amp; greed</text>
          <text x="36" y="136" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">• Ibn Qayyim’s 4 tools: Heart, Tongue, Wealth, Hand</text>
          <text x="36" y="158" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">• No compulsion in religion (Qur’an 2:256)</text>
          <text x="36" y="182" className="fill-teal-700 dark:fill-teal-300 text-[10px] font-semibold">Hadrat Ali: Conquering inner desire = highest rank</text>

          {/* Right: Lesser Jihad */}
          <rect x="392" y="40" width="348" height="164" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="566" y="65" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">Lesser / Defensive Struggle (Jihad al-Qital)</text>
          <text x="408" y="92" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">• NOT “Holy War” — strictly defensive last resort</text>
          <text x="408" y="114" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">• Only against overt tyranny/eviction (22:39-41)</text>
          <text x="408" y="136" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">• Requires legitimate authority &amp; strict ethics:</text>
          <text x="408" y="158" className="fill-rose-700 dark:fill-rose-300 text-[10.5px]">• Bans harming civilians, women, monks &amp; crops</text>
          <text x="408" y="182" className="fill-slate-600 dark:fill-slate-400 text-[10px] font-medium">Captives/POWs must be treated humanely</text>

          {/* Bottom: 5 Forms */}
          <rect x="20" y="218" width="720" height="60" rx="9" className="fill-amber-50 dark:fill-amber-950/40 stroke-amber-500" />
          <text x="380" y="240" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[11.5px] font-bold">
            Five Forms Recognized by Classical Ulama (Diampuan):
          </text>
          <text x="380" y="260" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-[10.5px]">
            1. Against Self (Nafs) · 2. Against Devil · 3. By the Tongue (Teaching) · 4. Defensive · 5. Against Hypocrisy
          </text>
        </svg>
      );

    case 'christian-shalom-intro':
      return (
        <svg viewBox="0 0 760 318" className="w-full h-auto block" role="img" aria-label="Christ’s Concept of Peace: Three Approaches, Justice/Love/Worth, and 9 Peacemaker Traits">
          <text x="380" y="22" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
            CHRIST’S CONCEPT OF PEACE, THREE APPROACHES &amp; PEACEMAKER TRAITS (pp. 89–92)
          </text>

          {/* Top Bar wrapped across 2 clean lines */}
          <rect x="20" y="34" width="720" height="44" rx="8" className="fill-teal-600 dark:fill-teal-500" />
          <text x="380" y="52" textAnchor="middle" className="fill-white text-[11px] font-semibold">
            Hebrew Shalom = Wholeness, Health &amp; Healing (KJV: 429 “peace” mentions)
          </text>
          <text x="380" y="69" textAnchor="middle" className="fill-teal-50 text-[10px]">
            Luke 2:14 (“upon earth peace”) · Isaiah 2:4 (swords into plowshares) · Hosea 2:18
          </text>

          {/* Card 1: Jesus' 3 Approaches (references wrapped below titles so zero overflow) */}
          <rect x="20" y="90" width="230" height="148" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" strokeWidth="1.5" />
          <text x="135" y="112" textAnchor="middle" className="fill-teal-900 dark:fill-teal-200 text-[12px] font-bold">Jesus’ 3 Peace Approaches</text>
          <text x="135" y="126" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[9.5px]">(Castro &amp; Galace, 2008)</text>
          <text x="34" y="147" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">1. Rejects Violence</text>
          <text x="46" y="160" className="fill-slate-600 dark:fill-slate-400 text-[9.5px]">Matthew 26:51-52</text>
          <text x="34" y="179" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">2. Love &amp; Reconciliation</text>
          <text x="46" y="192" className="fill-slate-600 dark:fill-slate-400 text-[9.5px]">Matt 5:43-44 · Rom 12:17-21</text>
          <text x="34" y="211" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">3. Transforming Initiatives</text>
          <text x="46" y="224" className="fill-slate-600 dark:fill-slate-400 text-[9.5px]">Extra second mile (Matt 5:39-41)</text>

          {/* Card 2: Related Peace Concepts */}
          <rect x="265" y="90" width="230" height="148" rx="10" className="fill-amber-50/75 dark:fill-amber-950/35 stroke-amber-500" strokeWidth="1.5" />
          <text x="380" y="112" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[12px] font-bold">Core Peace Pillars (p. 91)</text>
          <text x="279" y="140" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">• Justice &amp; Righteousness</text>
          <text x="289" y="155" className="fill-slate-600 dark:fill-slate-400 text-[9.5px]">Psalms 85:10 · Isaiah 32:17 prelude</text>
          <text x="279" y="177" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">• Love as Relationship Core</text>
          <text x="289" y="192" className="fill-slate-600 dark:fill-slate-400 text-[9.5px]">1 Cor 13:4-5 · Rick Warren (2002)</text>
          <text x="279" y="214" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">• Human Worth (Gen 1:27-28)</text>

          {/* Card 3: Beatitude & Colossians 3 */}
          <rect x="510" y="90" width="230" height="148" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="625" y="112" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">Peaceful Living (p. 92)</text>
          <text x="524" y="140" className="fill-teal-700 dark:fill-teal-300 text-[10.5px] font-semibold">Matthew 5:9 Beatitude:</text>
          <text x="524" y="155" className="fill-slate-700 dark:fill-slate-300 text-[10px]">“Blessed are the peacemakers…”</text>
          <text x="524" y="179" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">Colossians 3:8 &amp; 3:15:</text>
          <text x="524" y="194" className="fill-slate-600 dark:fill-slate-400 text-[9.5px]">Put off anger, wrath, malice;</text>
          <text x="524" y="209" className="fill-slate-600 dark:fill-slate-400 text-[9.5px]">let God’s peace rule your hearts</text>

          {/* Bottom Bar: 9 Traits wrapped cleanly */}
          <rect x="20" y="250" width="720" height="54" rx="9" className="fill-slate-900 dark:fill-slate-800" />
          <text x="380" y="271" textAnchor="middle" className="fill-teal-300 text-[11px] font-bold">
            Nine Traits of Peacemakers (p. 92):
          </text>
          <text x="380" y="290" textAnchor="middle" className="fill-white text-[9.5px]">
            Moral Purity · Gentleness · Impartial &amp; Sincere · Peaceable · Humility · Extra Mile · Gospel Growth · Selfless · Wise Speech
          </text>
        </svg>
      );

    case 'world-religions-peace':
      return (
        <svg viewBox="0 0 760 350" className="w-full h-auto block" role="img" aria-label="Peace Concepts Across Five Major Religions: Confucianism, Taoism, Buddhism, Hinduism, Jainism">
          <text x="380" y="22" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
            PEACE IN FIVE MAJOR RELIGIONS OF THE WORLD (Module 2 Lesson 7, pp. 93–103)
          </text>

          {/* Top Bar: Universals */}
          <rect x="20" y="34" width="720" height="36" rx="8" className="fill-teal-50 dark:fill-teal-950/60 stroke-teal-500" />
          <text x="380" y="56" textAnchor="middle" className="fill-teal-900 dark:fill-teal-200 text-[10.5px] font-semibold">
            Shared “Universals”: Golden Rule (Reciprocity) &amp; Non-Maleficence (“Do No Harm”) · Rights · Justice · Charity
          </text>

          {/* Top Row: 3 traditions (headers split across 2 lines for clean margins) */}
          <rect x="20" y="82" width="230" height="128" rx="10" className="fill-amber-50/70 dark:fill-amber-950/35 stroke-amber-500" strokeWidth="1.5" />
          <text x="135" y="102" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[12px] font-bold">1. Confucianism</text>
          <text x="135" y="116" textAnchor="middle" className="fill-amber-700 dark:fill-amber-300 text-[9.5px]">Confucius (551–479 B.C.)</text>
          <text x="34" y="136" className="fill-slate-800 dark:fill-slate-200 text-[10px]">• Jen: benevolence &amp; kindness</text>
          <text x="34" y="154" className="fill-slate-800 dark:fill-slate-200 text-[10px]">• Chun-tzu &amp; Li: moral suasion</text>
          <text x="34" y="172" className="fill-slate-800 dark:fill-slate-200 text-[10px]">• Chung-yung: Golden Mean</text>
          <text x="34" y="190" className="fill-slate-600 dark:fill-slate-400 text-[10px]">• Mo Tzu: universal agape love</text>

          <rect x="265" y="82" width="230" height="128" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" strokeWidth="1.5" />
          <text x="380" y="102" textAnchor="middle" className="fill-teal-900 dark:fill-teal-200 text-[12px] font-bold">2. Taoism</text>
          <text x="380" y="116" textAnchor="middle" className="fill-teal-700 dark:fill-teal-300 text-[9.5px]">Lao Tzu · Warring States</text>
          <text x="279" y="136" className="fill-slate-800 dark:fill-slate-200 text-[10px]">• Tao (Way) &amp; Te (water virtue)</text>
          <text x="279" y="154" className="fill-slate-800 dark:fill-slate-200 text-[10px]">• Yin &amp; Yang cosmic balance</text>
          <text x="279" y="172" className="fill-slate-800 dark:fill-slate-200 text-[10px]">• Wu-wei: non-coercive flow</text>
          <text x="279" y="190" className="fill-slate-600 dark:fill-slate-400 text-[10px]">• “Governs best who governs least”</text>

          <rect x="510" y="82" width="230" height="128" rx="10" className="fill-sky-50/75 dark:fill-sky-950/35 stroke-sky-500" strokeWidth="1.5" />
          <text x="625" y="102" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[12px] font-bold">3. Buddhism</text>
          <text x="625" y="116" textAnchor="middle" className="fill-sky-700 dark:fill-sky-300 text-[9.5px]">Siddhartha Gautama (560–480 B.C.)</text>
          <text x="524" y="136" className="fill-slate-800 dark:fill-slate-200 text-[10px]">• Trilaksana: anitya, dukha, anatman</text>
          <text x="524" y="154" className="fill-slate-800 dark:fill-slate-200 text-[10px]">• Four Noble Truths (stop craving)</text>
          <text x="524" y="172" className="fill-slate-800 dark:fill-slate-200 text-[10px]">• Eightfold Path (ashtangika-marga)</text>
          <text x="524" y="190" className="fill-slate-600 dark:fill-slate-400 text-[10px]">• Nirvana: peace ending samsara</text>

          {/* Bottom Row: 2 wider traditions */}
          <rect x="20" y="222" width="352" height="114" rx="10" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" strokeWidth="1.5" />
          <text x="196" y="244" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[12px] font-bold">4. Hinduism (Astika · Vedas &amp; Gita)</text>
          <text x="36" y="266" className="fill-slate-800 dark:fill-slate-200 text-[10px]">• Shruti (4 Vedas: Rig, Sama, Yajur, Atharva) &amp; Upanishads</text>
          <text x="36" y="286" className="fill-slate-800 dark:fill-slate-200 text-[10px]">• Dharma (duty/order) · Ramayana &amp; Rama-rajya ideal</text>
          <text x="36" y="306" className="fill-slate-800 dark:fill-slate-200 text-[10px]">• Karma: “Violence begets violence; love begets love”</text>

          <rect x="388" y="222" width="352" height="114" rx="10" className="fill-emerald-50/75 dark:fill-emerald-950/35 stroke-emerald-500" strokeWidth="1.5" />
          <text x="564" y="244" textAnchor="middle" className="fill-emerald-900 dark:fill-emerald-200 text-[12px] font-bold">5. Jainism (Mahavira · Nastika School)</text>
          <text x="404" y="266" className="fill-slate-800 dark:fill-slate-200 text-[10px]">• Rejects Vedas; sees every soul (jiva) as sacred</text>
          <text x="404" y="286" className="fill-slate-800 dark:fill-slate-200 text-[10px]">• Five Vows led by Ahimsa (mouth cloth · sweep paths)</text>
          <text x="404" y="306" className="fill-slate-800 dark:fill-slate-200 text-[10px]">• Satya, Asteya, Brahmacarya, Aparigraha · Three Jewels</text>
        </svg>
      );

    case 'interfaith-peace-matrix':
      return (
        <svg viewBox="0 0 760 310" className="w-full h-auto block" role="img" aria-label="Interfaith Similarities Across Islam, Christianity, and Indigenous Peoples">
          <text x="380" y="22" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
            INTERFAITH PEACE CONVERGENCE: ISLAM, CHRISTIANITY &amp; IPs (pp. 104–106)
          </text>

          {/* Top Bar wrapped cleanly onto 2 lines */}
          <rect x="20" y="34" width="720" height="44" rx="8" className="fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700" />
          <text x="380" y="52" textAnchor="middle" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">
            Appleby (2000): Substantive (sacred doctrine) + Functional (lived peace ethics)
          </text>
          <text x="380" y="68" textAnchor="middle" className="fill-slate-600 dark:fill-slate-400 text-[10px]">
            Ernest Gellner: Shared ritual practices &amp; community solidarity bind society together
          </text>

          {/* 3 Columns */}
          <rect x="20" y="90" width="228" height="142" rx="10" className="fill-teal-50 dark:fill-teal-950/50 stroke-teal-500" strokeWidth="1.5" />
          <text x="134" y="114" textAnchor="middle" className="fill-teal-900 dark:fill-teal-200 text-[12px] font-bold">Islam</text>
          <text x="34" y="138" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• Justice &amp; security for all</text>
          <text x="34" y="158" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• Nested chain: Conscience →</text>
          <text x="42" y="173" className="fill-slate-600 dark:fill-slate-400 text-[9.5px]">Home → Community → Gov → World</text>
          <text x="34" y="196" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• Harmony with Creator &amp; soul</text>

          <rect x="266" y="90" width="228" height="142" rx="10" className="fill-sky-50/75 dark:fill-sky-950/35 stroke-sky-500" strokeWidth="1.5" />
          <text x="380" y="114" textAnchor="middle" className="fill-sky-900 dark:fill-sky-200 text-[12px] font-bold">Christianity</text>
          <text x="280" y="138" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• Luke 2:14 · Peace upon earth</text>
          <text x="280" y="158" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• Matt 5:9 · Kingdom Constitution</text>
          <text x="280" y="178" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• John 14:27 &amp; 20:21 · Peace gift</text>
          <text x="280" y="198" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• Rom 14:17 · Justice, peace &amp; joy</text>

          <rect x="512" y="90" width="228" height="142" rx="10" className="fill-amber-50/70 dark:fill-amber-950/35 stroke-amber-500" strokeWidth="1.5" />
          <text x="626" y="114" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[12px] font-bold">Indigenous Peoples (Lumads)</text>
          <text x="526" y="138" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• Deep reverence for land &amp; earth</text>
          <text x="526" y="158" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• Land shared with spirits &amp; God</text>
          <text x="526" y="178" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• Collective restorative justice</text>
          <text x="526" y="198" className="fill-slate-700 dark:fill-slate-300 text-[10px]">• Repair broken things · Discern cause</text>

          {/* Bottom Convergence Bar wrapped onto 2 lines */}
          <rect x="20" y="246" width="720" height="48" rx="8" className="fill-teal-600 dark:fill-teal-500" />
          <text x="380" y="266" textAnchor="middle" className="fill-white text-[11px] font-bold">
            Common Interfaith Bridge:
          </text>
          <text x="380" y="283" textAnchor="middle" className="fill-teal-50 text-[10.5px]">
            Inner Conscience · Sacred Stewardship of Land · Restorative Reconciliation · Justice Without Bias
          </text>
        </svg>
      );

    case 'universal-values-wheel':
      return (
        <svg viewBox="0 0 760 288" className="w-full h-auto block" role="img" aria-label="Nine Common Universal Values and Five Greek Forms of Love">
          <text x="380" y="22" textAnchor="middle" className="fill-slate-900 dark:fill-slate-100 text-[13.5px] font-semibold">
            NINE COMMON UNIVERSAL VALUES &amp; FIVE GREEK FORMS OF LOVE (pp. 107–108)
          </text>

          {/* Left 3x3 Grid: 9 Universal Values */}
          {[
            { c: 0, r: 0, n: '1. Love', d: 'Care, affection & bond' },
            { c: 1, r: 0, n: '2. Compassion', d: 'Kindness to marginalized' },
            { c: 2, r: 0, n: '3. Openness', d: 'Respect rich diversity' },
            { c: 0, r: 1, n: '4. Harmony', d: 'God, self, others, earth' },
            { c: 1, r: 1, n: '5. Gratitude', d: 'Readiness to return good' },
            { c: 2, r: 1, n: '6. Interdependence', d: 'Shared common goals' },
            { c: 0, r: 2, n: '7. Empathy', d: 'In another’s shoes' },
            { c: 1, r: 2, n: '8. Caring & Sharing', d: 'Give to those in need' },
            { c: 2, r: 2, n: '9. Spirituality', d: 'Faithfulness & tradition' },
          ].map((v, idx) => {
            const x = 20 + v.c * 158;
            const y = 40 + v.r * 78;
            return (
              <g key={idx}>
                <rect
                  x={x}
                  y={y}
                  width="148"
                  height="68"
                  rx="9"
                  className={idx === 0 ? 'fill-teal-600 dark:fill-teal-500' : 'fill-slate-100 dark:fill-slate-800 stroke-slate-300 dark:stroke-slate-700'}
                  strokeWidth="1.5"
                />
                <text
                  x={x + 74}
                  y={y + 28}
                  textAnchor="middle"
                  className={idx === 0 ? 'fill-white text-[10.5px] font-bold' : 'fill-teal-800 dark:fill-teal-300 text-[10.5px] font-bold'}
                >
                  {v.n}
                </text>
                <text
                  x={x + 74}
                  y={y + 47}
                  textAnchor="middle"
                  className={idx === 0 ? 'fill-teal-50 text-[9.5px]' : 'fill-slate-600 dark:fill-slate-400 text-[9.5px]'}
                >
                  {v.d}
                </text>
              </g>
            );
          })}

          {/* Right Panel: 5 Ancient Greek Forms of Love */}
          <rect x="502" y="40" width="238" height="224" rx="10" className="fill-amber-50/75 dark:fill-amber-950/35 stroke-amber-500" strokeWidth="1.5" />
          <text x="621" y="65" textAnchor="middle" className="fill-amber-900 dark:fill-amber-200 text-[12px] font-bold">
            Five Greek Loves (OED, p. 107)
          </text>
          <text x="514" y="96" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">1. Storge —</text>
          <text x="582" y="96" className="fill-slate-600 dark:fill-slate-400 text-[10px]">Familial / kin affection</text>

          <text x="514" y="126" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">2. Philia —</text>
          <text x="582" y="126" className="fill-slate-600 dark:fill-slate-400 text-[10px]">Friendly bond &amp; loyalty</text>

          <text x="514" y="156" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">3. Eros —</text>
          <text x="582" y="156" className="fill-slate-600 dark:fill-slate-400 text-[10px]">Romantic love &amp; desire</text>

          <text x="514" y="186" className="fill-slate-800 dark:fill-slate-200 text-[10.5px] font-semibold">4. Xenia —</text>
          <text x="582" y="186" className="fill-slate-600 dark:fill-slate-400 text-[10px]">Guest / hospitality love</text>

          <text x="514" y="216" className="fill-teal-700 dark:fill-teal-300 text-[10.5px] font-bold">5. Agape —</text>
          <text x="582" y="216" className="fill-slate-700 dark:fill-slate-300 text-[10px]">Unconditional Divine love</text>

          <text x="621" y="247" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[9.5px]">
            (Castro &amp; Galace, 2010; OED)
          </text>
        </svg>
      );
  }
};
