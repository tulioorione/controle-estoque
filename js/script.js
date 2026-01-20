// ===============================
// Seleção dos elementos
// ===============================
const form = document.getElementById("product-form");
const codeInput = document.getElementById("product-code");
const descriptionInput = document.getElementById("product-description");
const priceInput = document.getElementById("product-price");
const quantityInput = document.getElementById("product-quantity");
const tableBody = document.getElementById("product-table-body");
const totalStock = document.getElementById("total-stock");
const message = document.getElementById("message");

// ===============================
// Evento de submit do formulário
// ===============================
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const product = {
        code: codeInput.value.trim(),
        description: descriptionInput.value.trim(),
        price: Number(priceInput.value),
        quantity: Number(quantityInput.value)
    };

    // Validações
    if (product.code === "") {
        showMessage("O código do produto precisa ser informado!", "error");
        return;
    }

    if (product.description === "") {
        showMessage("A descrição do produto precisa ser informada!", "error");
        return;
    }

    if (product.price <= 0) {
        showMessage("O preço deve ser maior que 0.", "error");
        return;
    }

    if (product.quantity < 0 || product.quantity === "") {
        showMessage("A quantidade precisa ser válida.", "error");
        return;
    }

    // Verifica duplicidade de código
    for (let row of tableBody.rows) {
        if (row.cells[1].textContent === product.code) {
            showMessage("Já existe um produto com esse código.", "error");
            return;
        }
    }

    addProductToTable(product);
    calculateTotalStock();
    saveProducts();

    console.log(product); // AGORA APARECE NO CONSOLE

    form.reset();
    showMessage("Produto cadastrado com sucesso!", "success");
});

// ===============================
// Função para adicionar produto
// ===============================
function addProductToTable(product) {
    const row = document.createElement("tr");

    // Botão excluir
    const actionCell = document.createElement("td");
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Excluir";

    deleteButton.addEventListener("click", function () {
        row.remove();
        calculateTotalStock();
        saveProducts();
    });

    actionCell.appendChild(deleteButton);

    // Outras células
    const codeCell = document.createElement("td");
    codeCell.textContent = product.code;

    const descriptionCell = document.createElement("td");
    descriptionCell.textContent = product.description;

    const priceCell = document.createElement("td");
    priceCell.textContent = product.price.toFixed(2);

    const quantityCell = document.createElement("td");
    quantityCell.textContent = product.quantity;

    // Montagem da linha
    row.appendChild(actionCell);
    row.appendChild(codeCell);
    row.appendChild(descriptionCell);
    row.appendChild(priceCell);
    row.appendChild(quantityCell);

    tableBody.appendChild(row);
}

// ===============================
// Calcula o total do estoque
// ===============================
function calculateTotalStock() {
    let total = 0;

    for (let row of tableBody.rows) {
        const price = Number(row.cells[3].textContent);
        const quantity = Number(row.cells[4].textContent);
        total += price * quantity;
    }

    totalStock.textContent = `Valor total do estoque: R$ ${total.toFixed(2)}`;
}

// ===============================
// Salva no localStorage
// ===============================
function saveProducts() {
    const products = [];

    for (let row of tableBody.rows) {
        products.push({
            code: row.cells[1].textContent,
            description: row.cells[2].textContent,
            price: row.cells[3].textContent,
            quantity: row.cells[4].textContent
        });
    }

    localStorage.setItem("products", JSON.stringify(products));
}

// ===============================
// Carrega dados ao abrir a página
// ===============================
window.onload = function () {
    const savedProducts = JSON.parse(localStorage.getItem("products")) || [];

    savedProducts.forEach(product => {
        addProductToTable({
            code: product.code,
            description: product.description,
            price: Number(product.price),
            quantity: Number(product.quantity)
        });
    });

    calculateTotalStock();
};

// ===============================
// Mensagens para o usuário
// ===============================
function showMessage(text, type) {
    message.textContent = text;
    message.className = type === "error" ? "message-error" : "message-success";
    message.style.display = "block";

    setTimeout(() => {
        message.style.display = "none";
    }, 3000);
}
