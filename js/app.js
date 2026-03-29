// ─── Roniai App ──────────────────────────────────────────────────────────────
const AFFILIATE = 'AFFILIATE_ID'; // Substitui pelo teu ID Impact/Namecheap

function searchDomain() {
  const input = document.getElementById('domain-input');
  const query = input.value.trim().replace(/^https?:\/\//, '').replace(/^www\./, '');
  if (!query) { input.focus(); return; }
  const url = `https://www.namecheap.com/domains/registration/results/?domain=${encodeURIComponent(query)}&aff=${AFFILIATE}`;
  window.open(url, '_blank');
}

function setTld(tld) {
  const input = document.getElementById('domain-input');
  const current = input.value.trim();
  // Remove extensão existente se houver
  const base = current.replace(/\.[a-z]+$/, '') || 'omeusite';
  input.value = base + tld;
  input.focus();
}

// Enter key no search
document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('domain-input');
  if (input) {
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter') searchDomain();
    });
  }

  // Substituir todos os links AFFILIATE_ID pelo ID real (quando disponível)
  if (AFFILIATE !== 'AFFILIATE_ID') {
    document.querySelectorAll('a[href*="AFFILIATE_ID"]').forEach(a => {
      a.href = a.href.replace(/AFFILIATE_ID/g, AFFILIATE);
    });
  }
});
