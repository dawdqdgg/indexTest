// <head>에서 바로 실행해 첫 화면이 그려지기 전에 테마를 적용한다(깜빡임 방지).
(() => {
    const KEY = 'lotto-on.theme.v1', root = document.documentElement, systemDark = matchMedia('(prefers-color-scheme: dark)');
    const saved = () => {try {const t = localStorage.getItem(KEY); return t === 'dark' || t === 'light' ? t : null} catch {return null} };
    const system = () => systemDark.matches ? 'dark' : 'light';
    root.dataset.theme = saved() || system();

    function apply(theme) {
        const dark = theme === 'dark', label = dark ? '화이트 모드로 전환' : '다크 모드로 전환', b = document.querySelector('#theme-toggle');
        root.dataset.theme = theme;
        document.querySelector('meta[name="theme-color"]').content = dark ? '#0e1524' : '#f5f7fb';
        b.textContent = dark ? '☀️' : '🌙';
        b.title = label;
        b.setAttribute('aria-label', label);
    }
    document.addEventListener('DOMContentLoaded', () => {
        apply(root.dataset.theme);
        document.querySelector('#theme-toggle').onclick = () => {
            const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
            try {localStorage.setItem(KEY, next)} catch { }
            apply(next);
        };
        // 직접 고른 테마가 없을 때만 기기 설정 변경을 따라간다.
        systemDark.addEventListener('change', () => {if (!saved()) apply(system())});
    });
})();
