document.getElementById('productForm').addEventListener('submit', function(e) {
    e.preventDefault();

    let name = document.getElementById('productName').value;
    let price = document.getElementById('productPrice').value;

    let li = document.createElement('li');
    li.textContent = `${name} - ₹${price}`;

    document.getElementById('productList').appendChild(li);

    alert("Product uploaded successfully!");
    this.reset();
});
