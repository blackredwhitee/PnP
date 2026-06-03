/* PnP Consulting — Tweaks panel */
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "hero": "system",
  "framework": "roadmap",
  "accent": "#3B6FE0",
  "motion": true
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  React.useEffect(() => { window.PnP && window.PnP.setHero(t.hero); }, [t.hero]);
  React.useEffect(() => { window.PnP && window.PnP.setFramework(t.framework); }, [t.framework]);
  React.useEffect(() => { window.PnP && window.PnP.setAccent(t.accent); }, [t.accent]);
  React.useEffect(() => { window.PnP && window.PnP.setMotion(t.motion); }, [t.motion]);

  return (
    <TweaksPanel title="Tweaks">
      <TweakSection label="Hero — визуальная модель">
        <TweakRadio
          label="Направление"
          value={t.hero}
          options={[
            { value: 'system', label: 'Система' },
            { value: 'layers', label: 'Слои' },
            { value: 'matrix', label: 'Матрица' },
          ]}
          onChange={(v) => setTweak('hero', v)}
        />
      </TweakSection>

      <TweakSection label="Подход — модель">
        <TweakRadio
          label="Формат"
          value={t.framework}
          options={[
            { value: 'roadmap', label: 'Дорожная карта' },
            { value: 'vertical', label: 'Архитектура' },
          ]}
          onChange={(v) => setTweak('framework', v)}
        />
      </TweakSection>

      <TweakSection label="Стиль">
        <TweakColor
          label="Акцент"
          value={t.accent}
          options={['#3B6FE0', '#1E9E72', '#C8842A', '#8A5BD6']}
          onChange={(v) => setTweak('accent', v)}
        />
        <TweakToggle
          label="Анимация"
          value={t.motion}
          onChange={(v) => setTweak('motion', v)}
        />
      </TweakSection>
    </TweaksPanel>
  );
}

ReactDOM.createRoot(document.getElementById('tweaks-root')).render(<App />);
