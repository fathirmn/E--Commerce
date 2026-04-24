// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// Mobile nav toggle
document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('active');
});

// Close mobile nav on link click
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('active');
  });
});

// Animate stat numbers on scroll
function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');
  counters.forEach(counter => {
    const target = parseInt(counter.getAttribute('data-target'));
    if (!target) return;
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    const update = () => {
      current += step;
      if (current < target) {
        counter.textContent = Math.floor(current);
        requestAnimationFrame(update);
      } else {
        counter.textContent = target;
      }
    };
    update();
  });
}

// Intersection Observer for counter animation
const statsSection = document.querySelector('.hero-stats');
if (statsSection) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });
  observer.observe(statsSection);
}

// Tax Calculator
const taxTypeSelect = document.getElementById('taxType');
const statusGroup = document.getElementById('statusGroup');
const incomeLabel = document.getElementById('incomeLabel');

if (taxTypeSelect) {
  taxTypeSelect.addEventListener('change', () => {
    if (taxTypeSelect.value === 'ppn') {
      statusGroup.style.display = 'none';
      incomeLabel.textContent = 'Nilai Transaksi (Rp)';
    } else {
      statusGroup.style.display = 'block';
      incomeLabel.textContent = 'Penghasilan Bruto per Tahun (Rp)';
    }
  });
}

function formatNumber(input) {
  let value = input.value.replace(/[^0-9]/g, '');
  input.value = value.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function formatRupiah(num) {
  return 'Rp ' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

function calculateTax() {
  const taxType = document.getElementById('taxType').value;
  const status = document.getElementById('status').value;
  const incomeRaw = document.getElementById('income').value.replace(/\./g, '');
  const income = parseFloat(incomeRaw);

  if (!income || income <= 0) {
    alert('Masukkan jumlah penghasilan yang valid.');
    return;
  }

  fetch('/calculator/calculate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ income, taxType, status })
  })
    .then(res => res.json())
    .then(data => {
      const resultSection = document.getElementById('resultSection');
      const resultContent = document.getElementById('resultContent');
      resultSection.style.display = 'block';

      if (taxType === 'pph21') {
        let detailsHtml = '';
        if (data.details && data.details.length > 0) {
          detailsHtml = `
            <div class="result-details">
              <h4>Rincian Perhitungan:</h4>
              ${data.details.map(d => `
                <div class="detail-item">
                  <span>${d.bracket} (${d.rate})</span>
                  <span>${formatRupiah(d.amount)}</span>
                </div>
              `).join('')}
            </div>
          `;
        }

        resultContent.innerHTML = `
          <div class="result-item">
            <span class="label">Penghasilan Bruto</span>
            <span class="value">${formatRupiah(data.grossIncome)}</span>
          </div>
          <div class="result-item">
            <span class="label">PTKP (${status})</span>
            <span class="value">${formatRupiah(data.ptkp)}</span>
          </div>
          <div class="result-item">
            <span class="label">Penghasilan Kena Pajak</span>
            <span class="value">${formatRupiah(data.pkp)}</span>
          </div>
          <div class="result-item total">
            <span class="label">PPh 21 Terutang</span>
            <span class="value">${formatRupiah(data.tax)}</span>
          </div>
          <div class="result-item">
            <span class="label">Tarif Efektif</span>
            <span class="value">${data.effectiveRate}%</span>
          </div>
          ${detailsHtml}
        `;
      } else {
        resultContent.innerHTML = `
          <div class="result-item">
            <span class="label">Nilai Transaksi</span>
            <span class="value">${formatRupiah(data.grossIncome)}</span>
          </div>
          <div class="result-item">
            <span class="label">Tarif PPN</span>
            <span class="value">${data.rate}</span>
          </div>
          <div class="result-item total">
            <span class="label">PPN Terutang</span>
            <span class="value">${formatRupiah(data.tax)}</span>
          </div>
          <div class="result-item">
            <span class="label">Total dengan PPN</span>
            <span class="value">${formatRupiah(data.totalWithTax)}</span>
          </div>
        `;
      }
    })
    .catch(() => alert('Terjadi kesalahan. Silakan coba lagi.'));
}
