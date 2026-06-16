// ==========================================
// CONFIG & STATE MANAGEMENT
// ==========================================
const API_BASE = window.location.origin; 
let selectedIngredients = [];
let allIngredients = [];

// Kamus Data Pemetaan Kode Bahan -> Nama Bahan Asli (B01 - B65 Sesuai Fakta Terbaru)
const ingredientNames = {
  "B01": "Nasi", 
  "B02": "Kecap manis", 
  "B03": "Bawang putih", 
  "B04": "Bawang merah",
  "B05": "Telur", 
  "B06": "Cabai", 
  "B07": "Garam", 
  "B08": "Mie", 
  "B09": "Sayuran",
  "B10": "Ayam", 
  "B11": "Daging ayam", 
  "B12": "Kacang tanah", 
  "B13": "Daging sapi",
  "B14": "Santan", 
  "B15": "Lengkuas", 
  "B16": "Serai", 
  "B17": "Daun jeruk",
  "B18": "Kunyit", 
  "B19": "Daun salam", 
  "B20": "Bihun", 
  "B21": "Sayuran rebus",
  "B22": "Tahu", 
  "B23": "Tempe", 
  "B24": "Lontong", 
  "B25": "Daging sapi giling",
  "B26": "Tepung tapioka", 
  "B27": "Kuah kaldu", 
  "B28": "Kluwek", 
  "B29": "Ketumbar",
  "B30": "Minyak goreng", 
  "B31": "Gula merah", 
  "B32": "Jeruk limau", 
  "B33": "Kacang panjang", 
  "B34": "Jagung", 
  "B35": "Labu siam", 
  "B36": "Asam jawa", 
  "B37": "Melinjo", 
  "B38": "Sawi", 
  "B39": "Wortel", 
  "B40": "Kembang kol", 
  "B41": "Bakso ikan", 
  "B42": "Saus tiram", 
  "B43": "Tauge", 
  "B44": "Kentang", 
  "B45": "Petis", 
  "B46": "Hati ayam", 
  "B47": "Ikan tenggiri", 
  "B48": "Cuka", 
  "B49": "Daging kambing", 
  "B50": "Kol", 
  "B51": "Kecap", 
  "B52": "Mentimun", 
  "B53": "Kemangi", 
  "B54": "Terong", 
  "B55": "Sambal", 
  "B56": "Ayam goreng/ikan goreng", 
  "B57": "Sayuran mentah", 
  "B58": "Terasi", 
  "B59": "Jeroan", 
  "B60": "Susu", 
  "B61": "Tomat", 
  "B62": "Cabai merah", 
  "B63": "Gula", 
  "B64": "Tahu goreng", 
  "B65": "Nangka muda"
};

// Fungsi Helper Mengubah Kode menjadi Nama Manusiawi (Toleran Huruf Besar/Kecil)
function getIngredientName(code) {
  if (!code) return "";
  const cleanCode = String(code).trim().toUpperCase();
  return ingredientNames[cleanCode] || cleanCode;
}

// ==========================================
// INITIALIZATION & EVENT LISTENERS
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  loadIngredients();
  setupEventDelegation();
  document.getElementById('recommend-btn').addEventListener('click', analyzeMenu);
  document.getElementById('reset-btn').addEventListener('click', resetSelection);
  document.getElementById('ingredient-search').addEventListener('input', filterIngredients);
});

function setupEventDelegation() {
  const container = document.getElementById('ingredient-list');
  container.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (btn) {
      e.preventDefault();
      const ingredientCode = btn.getAttribute('data-ingredient');
      toggleIngredient(ingredientCode);
    }
  });
}

// ==========================================
// CORE FUNCTIONS
// ==========================================
async function loadIngredients() {
  try {
    const response = await fetch(`${API_BASE}/api/ingredients`);
    if (!response.ok) throw new Error('Gagal memuat bahan');
    
    const data = await response.json();
    allIngredients = data.ingredients; 
    displayIngredients(allIngredients);
  } catch (error) {
    console.error('Error loading ingredients:', error);
    alert('❌ Gagal memuat daftar bahan dari server.');
  }
}

function displayIngredients(ingredients) {
  const container = document.getElementById('ingredient-list');
  if (ingredients.length === 0) {
    container.innerHTML = '<p class="text-xs text-gray-400 col-span-2 py-4">Bahan tidak ditemukan...</p>';
    return;
  }
  container.innerHTML = ingredients.map(code => {
    const isSelected = selectedIngredients.includes(code);
    const readableName = getIngredientName(code);
    return `<button type="button" data-ingredient="${code}" 
      class="px-3 py-2 rounded-lg text-xs font-medium transition cursor-pointer text-left truncate ${
        isSelected 
          ? 'bg-[#1E3E2F] text-[#F9F6EE] border-2 border-[#152C21]' 
          : 'bg-[#F0E6D2] text-[#1E3E2F] hover:bg-[#E5D9C3] border-2 border-transparent'
      }">
      ${readableName}
    </button>`;
  }).join('');
}

function toggleIngredient(code) {
  if (!code) return;
  
  const index = selectedIngredients.indexOf(code);
  if (index > -1) {
    selectedIngredients.splice(index, 1);
  } else {
    selectedIngredients.push(code);
  }
  
  updateSelectedDisplay();
  updateButtonStyles();
}

function updateButtonStyles() {
  const buttons = document.querySelectorAll('#ingredient-list button');
  buttons.forEach(btn => {
    const code = btn.getAttribute('data-ingredient');
    if (selectedIngredients.includes(code)) {
      btn.className = 'px-3 py-2 rounded-lg text-xs font-medium transition cursor-pointer text-left truncate bg-[#1E3E2F] text-[#F9F6EE] border-2 border-[#152C21]';
    } else {
      btn.className = 'px-3 py-2 rounded-lg text-xs font-medium transition cursor-pointer text-left truncate bg-[#F0E6D2] text-[#1E3E2F] hover:bg-[#E5D9C3] border-2 border-transparent';
    }
  });
}

function updateSelectedDisplay() {
  const container = document.getElementById('selected-ingredients');
  if (selectedIngredients.length === 0) {
    container.innerHTML = '<span class="text-xs text-gray-400 italic">Belum ada bahan terpilih</span>';
    return;
  }
  
  container.innerHTML = selectedIngredients.map(code => 
    `<span class="px-3 py-1 bg-[#1E3E2F] text-[#F9F6EE] rounded-full text-[11px] font-medium flex items-center gap-1.5">
      ${getIngredientName(code)} <button type="button" data-remove="${code}" class="text-sm font-bold ml-0.5 hover:text-red-300">&times;</button>
    </span>`
  ).join('');

  container.querySelectorAll('button[data-remove]').forEach(btn => {
    btn.onclick = (e) => {
      toggleIngredient(btn.getAttribute('data-remove'));
    };
  });
}

function filterIngredients(e) {
  const query = e.target.value.toLowerCase();
  const filtered = allIngredients.filter(code => {
    const readableName = getIngredientName(code).toLowerCase();
    return readableName.includes(query) || code.toLowerCase().includes(query);
  });
  displayIngredients(filtered);
}

async function analyzeMenu() {
  if (selectedIngredients.length === 0) {
    alert('⚠️ Pilih minimal 1 bahan terlebih dahulu!');
    return;
  }
  
  try {
    const response = await fetch(`${API_BASE}/api/recommend`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ingredient_codes: selectedIngredients })
    });
    
    if (!response.ok) throw new Error('Gagal mendapatkan respon');
    
    const data = await response.json();
    displayRecommendations(data.recommendations);
  } catch (error) {
    console.error('Error analyzing menu:', error);
    alert('❌ Terjadi kegagalan koneksi sistem saat menganalisis menu.');
  }
}

function displayRecommendations(recommendations) {
  const container = document.getElementById('recommendation-results');
  const badge = document.getElementById('status-badge');
  
  container.className = "flex-grow flex flex-col items-start justify-start text-left w-full mt-2";

  if (!recommendations || recommendations.length === 0) {
    badge.innerText = "Analisis selesai";
    container.className = "flex-grow flex flex-col items-center justify-center text-center";
    container.innerHTML = `
      <div class="text-center py-10">
        <i class="fa-solid fa-circle-info text-4xl text-[#8C6D53] mb-4"></i>
        <h3 class="text-lg font-bold text-[#1E3E2F]">Tidak ada menu yang cocok</h3>
        <p class="text-[#73847A] text-sm mt-1">Kombinasi bahan Anda tidak memenuhi kriteria menu manapun.</p>
      </div>
    `;
    return;
  }
  
  badge.innerText = `${recommendations.length} Menu Terdeteksi`;
  container.innerHTML = `
    <div class="space-y-4 w-full max-h-[500px] overflow-y-auto pr-2">
      ${recommendations.map((menu, idx) => `
        <div class="bg-white border ${menu.meets_threshold ? 'border-emerald-600/40 ring-1 ring-emerald-600/10' : 'border-[#EBE5D5]'} rounded-2xl p-5 shadow-sm hover:shadow-md transition duration-200">
          <div class="flex flex-wrap justify-between items-center gap-2">
            <h4 class="font-bold text-base text-[#1E3E2F]">${idx + 1}. ${menu.menu_name}</h4>
            <span class="px-2.5 py-1 rounded-lg text-[11px] font-bold tracking-wide uppercase ${
              menu.meets_threshold 
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' 
                : 'bg-amber-50 text-amber-800 border border-amber-200'
            }">
              ${menu.meets_threshold ? '✅ Siap Dimasak' : '❌ Kurang Bahan'}
            </span>
          </div>
          
          <div class="mt-3 grid grid-cols-2 gap-4 text-xs text-[#73847A] bg-[#FAF8F5] p-2.5 rounded-xl border border-[#F5F1E8]">
            <div><strong class="text-[#2C3E35]">Match Score:</strong> ${(menu.score * 100).toFixed(0)}%</div>
            <div><strong class="text-[#2C3E35]">Min. Threshold:</strong> ${(menu.threshold * 100).toFixed(0)}%</div>
          </div>

          ${menu.selected_ingredients && menu.selected_ingredients.length > 0 ? `
            <div class="text-xs mt-3">
              <span class="text-[#73847A] font-semibold block mb-1">Bahan yang Anda miliki & cocok:</span>
              <div class="flex flex-wrap gap-1">
                ${menu.selected_ingredients.map(i => `<span class="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded border border-emerald-100 font-medium">${getIngredientName(i)}</span>`).join('')}
              </div>
            </div>
          ` : ''}

          ${menu.missing_ingredients && menu.missing_ingredients.length > 0 ? `
            <div class="text-xs mt-3">
              <span class="text-[#8C6D53] font-semibold block mb-1">Bahan tambahan yang dibutuhkan:</span>
              <div class="flex flex-wrap gap-1">
                ${menu.missing_ingredients.map(i => `<span class="bg-rose-50 text-rose-600 px-2 py-0.5 rounded border border-rose-100 font-medium">${getIngredientName(i)}</span>`).join('')}
              </div>
            </div>
          ` : ''}
        </div>
      `).join('')}
    </div>
  `;
}

function resetSelection() {
  selectedIngredients = [];
  updateSelectedDisplay();
  document.getElementById('ingredient-search').value = '';
  displayIngredients(allIngredients);
  
  const badge = document.getElementById('status-badge');
  badge.innerText = "Siap menganalisis bahan Anda";
  
  const container = document.getElementById('recommendation-results');
  container.className = "flex-grow flex flex-col items-center justify-center text-center";
  container.innerHTML = `
    <div class="w-20 h-20 bg-[#F0E6D2] rounded-full flex items-center justify-center mb-6">
      <i class="fa-solid fa-utensils text-[#1E3E2F] text-3xl"></i>
    </div>
    <h3 class="text-xl font-bold text-[#1E3E2F]">Belum ada rekomendasi</h3>
    <p class="text-[#73847A] max-w-xs mt-2 leading-relaxed text-sm">
      Pilih beberapa bahan terlebih dahulu di kolom kiri, lalu klik tombol <span class="font-bold text-[#1E3E2F]">Analisis Menu</span> untuk melihat hasil sistem pakar.
    </p>
  `;
}