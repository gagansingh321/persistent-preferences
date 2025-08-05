window.onload = function() {
  applyPreferences();
};

function updatePreferences() {
  const bgColor = document.getElementById('bg-color').value;
  const fontSize = document.getElementById('font-size').value;

  document.body.style.backgroundColor = bgColor;
  document.body.style.fontSize = fontSize + 'px';

  localStorage.setItem('bgColor', bgColor);
  localStorage.setItem('fontSize', fontSize);
}

function applyPreferences() {
  const bgColor = localStorage.getItem('bgColor');
  const fontSize = localStorage.getItem('fontSize');

  if (bgColor) {
    document.body.style.backgroundColor = bgColor;
    document.getElementById('bg-color').value = bgColor;
  }

  if (fontSize) {
    document.body.style.fontSize = fontSize + 'px';
    document.getElementById('font-size').value = fontSize;
  }
}

function resetPreferences() {
  localStorage.removeItem('bgColor');
  localStorage.removeItem('fontSize');
  location.reload();
}