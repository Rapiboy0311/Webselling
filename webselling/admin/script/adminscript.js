let siteContent = {
  homeText: '',
  products: []
};

// Load content
async function loadContent() {
  try {
    const res = await fetch('/api/content');
    const data = await res.json();

    console.log('📤 Loaded from server:', data);

    siteContent.homeText = data.homeText || '';
    siteContent.products = data.products || [];

    document.getElementById('homeTextInput').value = siteContent.homeText;
    renderProducts();
  } catch (err) {
    console.error('LOAD ERROR:', err);
  }
}

// Render products
function renderProducts() {
  const list = document.getElementById('productsList');
  list.innerHTML = '';

  siteContent.products.forEach((p, index) => {
    const div = document.createElement('div');
    div.textContent = `${p.name} - ₱${p.price}`;

    const btn = document.createElement('button');
    btn.textContent = 'Remove';
    btn.onclick = () => {
      siteContent.products.splice(index, 1);
      renderProducts();
    };

    div.appendChild(btn);
    list.appendChild(div);
  });
}

// Add product
document.getElementById('addProductBtn').onclick = () => {
  const name = document.getElementById('productName').value.trim();
  const price = Number(document.getElementById('productPrice').value);

  if (!name || isNaN(price)) {
    alert('Invalid input');
    return;
  }

  siteContent.products.push({ name, price });
  renderProducts();

  document.getElementById('productName').value = '';
  document.getElementById('productPrice').value = '';
};

// Save changes
document.getElementById('saveBtn').onclick = async () => {
  siteContent.homeText = document.getElementById('homeTextInput').value;

  console.log('📤 Sending to server:', siteContent);

  try {
    const res = await fetch('/api/admin/update', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(siteContent)
    });

    const data = await res.json();
    console.log('📥 Server response:', data);

    document.getElementById('statusMessage').textContent =
      `Saved ✅ | MySQL: ${data.mysql} | ${data.savedAt}`;
  } catch (err) {
    console.error('SAVE ERROR:', err);
    document.getElementById('statusMessage').textContent = 'Save failed ❌';
  }
};

// Init
loadContent();
