import React, { useMemo } from 'react';

type OrbitalType = 's' | 'p' | 'd' | 'f';
interface Orbital {
  shell: number;
  type: OrbitalType;
  electrons: number;
}
interface ParsedConfiguration {
  core: string | null;
  orbitals: Orbital[];
}

const superscriptMap: { [key: string]: string } = {
  '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4',
  '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9'
};

const normalizeSuperscripts = (config: string): string => {
  return config.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]/g, (match) => superscriptMap[match]);
};

const parseConfiguration = (config: string): ParsedConfiguration => {
  const coreMatch = config.match(/\[(.*?)\]/);
  const core = coreMatch ? coreMatch[0] : null;

  const normalizedConfig = normalizeSuperscripts(config.replace(/\[(.*?)\]\s*/, ''));
  
  const orbitalMatches = [...normalizedConfig.matchAll(/(\d+)([spdf])(\d{1,2})/g)];
  
  const orbitals: Orbital[] = orbitalMatches.map(match => ({
    shell: parseInt(match[1], 10),
    type: match[2] as OrbitalType,
    electrons: parseInt(match[3], 10)
  }));

  return { core, orbitals };
};

const ElectronArrow: React.FC<{ direction: 'up' | 'down' }> = React.memo(({ direction }) => (
    <svg className="w-3 h-5 text-cyan-400" viewBox="0 0 8 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d={direction === 'up' ? "M4 13V1M4 1L1 4M4 1L7 4" : "M4 1V13M4 13L1 10M4 13L7 10"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
));

const OrbitalBox: React.FC<{ electrons: number }> = React.memo(({ electrons }) => (
  <div className="w-7 h-7 bg-slate-700/50 border border-slate-600 rounded flex items-center justify-center">
    <div className="flex items-center -space-x-1">
      {electrons >= 1 && <ElectronArrow direction="up" />}
      {electrons === 2 && <ElectronArrow direction="down" />}
    </div>
  </div>
));

const OrbitalDiagram: React.FC<{ type: OrbitalType, electrons: number }> = React.memo(({ type, electrons }) => {
  const boxCount = { s: 1, p: 3, d: 5, f: 7 }[type];
  const electronsPerBox = new Array(boxCount).fill(0);
  let remainingElectrons = electrons;

  // Hund's rule: fill singly first
  for (let i = 0; i < boxCount && remainingElectrons > 0; i++) {
    electronsPerBox[i]++;
    remainingElectrons--;
  }
  // Then pair up
  for (let i = 0; i < boxCount && remainingElectrons > 0; i++) {
    electronsPerBox[i]++;
    remainingElectrons--;
  }

  return (
    <div className="flex gap-1">
      {electronsPerBox.map((e, i) => <OrbitalBox key={i} electrons={e} />)}
    </div>
  );
});

const ElectronConfigurationVisualizer: React.FC<{ configuration: string }> = ({ configuration }) => {
  const { core, orbitals } = useMemo(() => parseConfiguration(configuration), [configuration]);

  const orbitalsByShell = useMemo(() => {
    return orbitals.reduce((acc, orbital) => {
      (acc[orbital.shell] = acc[orbital.shell] || []).push(orbital);
      return acc;
    }, {} as Record<number, Orbital[]>);
  }, [orbitals]);

  const sortedShells = Object.keys(orbitalsByShell).map(Number).sort((a, b) => a - b);

  return (
    <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4">
      <h3 className="text-lg font-bold text-center text-cyan-400 mb-4">Sơ Đồ Phân Bố Electron</h3>
      <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
        {core && <span className="text-2xl font-mono text-slate-300">{core}</span>}
        
        {sortedShells.map(shellNumber => (
          <div key={shellNumber} className="flex items-center gap-x-3">
            {orbitalsByShell[shellNumber].map(orbital => (
              <div key={`${orbital.shell}${orbital.type}`} className="flex items-center gap-2">
                <span className="text-2xl font-mono text-slate-300">{orbital.shell}{orbital.type}</span>
                <OrbitalDiagram type={orbital.type} electrons={orbital.electrons} />
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ElectronConfigurationVisualizer;