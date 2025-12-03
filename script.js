let itemCount = 0;
// load existing items from local storage on page load
window.onload = function() {
  let invoiceItems = JSON.parse(localStorage.getItem('invoiceItems')) || [];
  invoiceItems.forEach(item => {
    itemCount++;
    addRowToTable(item.name, item.qty, item.price, item.total);
  });
}

function addItem() {
  const name = document.getElementById('itemName').value.trim();
  const qty = parseFloat(document.getElementById('itemQty').value);
  const price = parseFloat(document.getElementById('itemPrice').value);

  if(!name || qty <= 0 || price<= 0) {
    alert('please enter valid item details');
    return;
  }

  const total = qty * price;

  // add row to the table
  itemCount++;
  addRowToTable(name, qty, price, total);

  // save to local storage
  let invoiceItems = JSON.parse(localStorage.getItem('invoiceItems')) || [];
  invoiceItems.push({name, qty, price, total});
  localStorage.setItem('invoiceItems',JSON.stringify(invoiceItems));

  //clear input fields
  document.getElementById('itemName').value = '';
  document.getElementById('itemQty').value = '';
  document.getElementById('itemPrice').value = '';
}

// Function to create and append a new row to the table
function addRowToTable(name, qty, price, total) {
  const tableBody = document.querySelector('#invoiceTable tbody');
  const row = document.createElement('tr');
  row.innerHTML = `
  <td>${itemCount}</td>
  <td>${name}</td>
  <td>${qty}</td>
  <td>$${price.toFixed(2)}</td>
  <td>$${total.toFixed(2)}</td>
  <td><button class = "remove-btn" onclick="removeItem(this, '${name}')">Remove</button></td>`;

  tableBody.appendChild(row);
  updateGrandTotal();
} 

//update grand total
function updateGrandTotal() {
  let invoiceItems = JSON.parse(localStorage.getItem('invoiceItems')) || [];
  let grandTotal = invoiceItems.reduce((sum, item) => sum + item.total, 0);
  document.getElementById('grandTotal').innerText = `$${grandTotal.toFixed(2)}`;
}

//remove item
function removeItem(button, name) {
  const row = button.parentElement.parentElement;
  row.remove();
}

// remove from local storage
let invoiceItems = JSON.parse(localStorage.getItem('invoiceItems')) || [];
invoiceItems = invoiceItems.filter(item => item.name !== name);
localStorage.setItem('invoiceItems', JSON.stringify(invoiceItems));

//update grand total
updateGrandTotal();

function clearAll() {
  document.querySelector('#invoiceTable tbody').innerHTML = '';

  //clear localstorage
  localStorage.removeItem('invoiceItems');

  //reset grand total
  document.getElementById('grandTotal').innerText;

  itemCount= 0
}


