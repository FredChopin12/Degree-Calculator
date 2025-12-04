// simple client-side converter
const form = document.getElementById('convForm');
const resC = document.getElementById('resC');
const resF = document.getElementById('resF');
const resK = document.getElementById('resK');
const resultSection = document.getElementById('result');
const errorEl = document.getElementById('error');
const resetBtn = document.getElementById('resetBtn');

function round(n){
  return Math.round((n + Number.EPSILON) * 100) / 100; // 2 decimals
}

function c_to_f(c){ return (c * 9/5) + 32; }
function c_to_k(c){ return c + 273.15; }
function f_to_c(f){ return (f - 32) * 5/9; }
function f_to_k(f){ return f_to_c(f) + 273.15; }
function k_to_c(k){ return k - 273.15; }
function k_to_f(k){ return c_to_f(k_to_c(k)); }

form.addEventListener('submit', (e)=>{
  e.preventDefault();
  errorEl.textContent = '';
  const rawValue = document.getElementById('value').value.trim();
  const unit = document.getElementById('unit').value;

  if(!rawValue){
    errorEl.textContent = 'Masukkan nilai suhu terlebih dahulu.';
    resultSection.classList.add('hidden');
    return;
  }

  // accept comma or dot
  const normalized = rawValue.replace(/,/g, '.');
  const val = Number(normalized);
  if(Number.isNaN(val)){
    errorEl.textContent = 'Nilai suhu harus berupa angka (contoh: 36.6).';
    resultSection.classList.add('hidden');
    return;
  }

  // validation: Kelvin cannot be negative
  if(unit === 'K' && val < 0){
    errorEl.textContent = 'Nilai Kelvin tidak boleh kurang dari 0.';
    resultSection.classList.add('hidden');
    return;
  }
  // physical lower bound check: Celsius >= -273.15
  if(unit === 'C' && val < -273.15){
    errorEl.textContent = 'Nilai Celsius tidak boleh kurang dari -273.15 (absolute zero).';
    resultSection.classList.add('hidden');
    return;
  }
  // Fahrenheit below absolute zero check
  if(unit === 'F' && val < -459.67){
    errorEl.textContent = 'Nilai Fahrenheit tidak boleh kurang dari -459.67 (absolute zero).';
    resultSection.classList.add('hidden');
    return;
  }

  let cval, fval, kval;
  if(unit === 'C'){
    cval = val;
    fval = c_to_f(cval);
    kval = c_to_k(cval);
  } else if(unit === 'F'){
    fval = val;
    cval = f_to_c(fval);
    kval = f_to_k(fval);
  } else { // K
    kval = val;
    cval = k_to_c(kval);
    fval = k_to_f(kval);
  }

  resC.textContent = round(cval);
  resF.textContent = round(fval);
  resK.textContent = round(kval);
  resultSection.classList.remove('hidden');
});

resetBtn.addEventListener('click', ()=>{
  form.reset();
  resultSection.classList.add('hidden');
  errorEl.textContent = '';
});
