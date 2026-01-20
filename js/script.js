
        // Captura o botão de cadastro
        const submitButton = document.getElementById("submit-button");

        // Evento de clique no botão
        submitButton.addEventListener("click", function(event) {
            // Evita o reload da página ao enviar o form
            event.preventDefault();

            // Captura os valores dos campos
            const productCode = document.getElementById("product-code").value;
            if(productCode === "") {
                showMessage("O código do produto precisa ser informado!", "error");
                return;
            }

            const description = document.getElementById("product-description").value;
            if(description === "") {
                showMessage("A descrição do produto precisa ser informado!", "error");
                return;
            }

            const price = document.getElementById("product-price").value;
            if(price <= 0) {
                showMessage("O preço é menor ou igual a 0. Por favor informe um novo valor!", "error");
                return;
            }

            const quantity = document.getElementById("product-quantity").value;
            if (quantity === "") {
                showMessage("A quantidade precisa ser informada!", "error");
                return;
            }

            if(quantity < 0){ 
                showMessage("A quantidade não pode ser menor que 0. Por favor informe um novo valor!", "error");
                return;
            }

            // Referência ao corpo da tabela
            const tableBody = document.getElementById("product-table-body");
            const rows = tableBody.getElementsByTagName("tr");

            // Verifica se já existe um produto com o mesmo código
            for (let row of rows) {
                const existingCode = row.getElementsByTagName("td")[1].textContent;
                if (existingCode === productCode) {
                    showMessage("Já existe um produto com esse código.", "error");
                    return;
                }
            }

            // Cria uma nova linha para a tabela
            const tableRow = document.createElement("tr");

            // Botão de excluir
            const actionCell = document.createElement("td");
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Excluir";

            deleteButton.addEventListener("click", function () {
                tableRow.remove();
                calculateTotalStock();
                saveProducts();
            });

            actionCell.appendChild(deleteButton);

            // Células com os dados do produto
            const codeCell = document.createElement("td");
            codeCell.textContent = productCode;

            const descriptionCell = document.createElement("td");
            descriptionCell.textContent = description;

            const priceCell = document.createElement("td");
            priceCell.textContent = Number(price).toFixed(2);

            const quantityCell = document.createElement("td");
            quantityCell.textContent = quantity;

            // Monta a linha na ordem correta
            tableRow.appendChild(actionCell);
            tableRow.appendChild(codeCell);
            tableRow.appendChild(descriptionCell);
            tableRow.appendChild(priceCell);
            tableRow.appendChild(quantityCell);

            // Adiciona a linha na tabela
            tableBody.appendChild(tableRow);

            // Atualiza o total e salva no localStorage
            calculateTotalStock();
            saveProducts();

            // Limpa o formulário após o cadastro
            document.getElementById("product-form").reset();

            showMessage("Produto cadastrado com sucesso!", "success");
        });

        // Calcula o valor total do estoque
        function calculateTotalStock() {
            const tableBody = document.getElementById("product-table-body");
            const rows = tableBody.getElementsByTagName("tr");

            let total = 0;

            for (let row of rows) {
                const price = Number(row.getElementsByTagName("td")[3].textContent);
                const quantity = Number(row.getElementsByTagName("td")[4].textContent);
                total += price * quantity;
            }

            document.getElementById("total-stock").textContent =
                `Valor total do estoque: R$ ${total.toFixed(2)}`;
        }

        // Salva os produtos no localStorage
        function saveProducts() {
            const rows = document.querySelectorAll("#product-table-body tr");
            const products = [];

            rows.forEach(row => {
                const cells = row.getElementsByTagName("td");
                products.push({
                    code: cells[1].textContent,
                    description: cells[2].textContent,
                    price: cells[3].textContent,
                    quantity: cells[4].textContent
                });
            });

            localStorage.setItem("products", JSON.stringify(products));
        }

        // Carrega os produtos salvos quando a página abre
        window.onload = function () {
            const savedProducts = JSON.parse(localStorage.getItem("products")) || [];

            savedProducts.forEach(product => {
                const tableBody = document.getElementById("product-table-body");
                const tableRow = document.createElement("tr");

                const actionCell = document.createElement("td");
                const deleteButton = document.createElement("button");
                deleteButton.textContent = "Excluir";

                deleteButton.addEventListener("click", function () {
                    tableRow.remove();
                    calculateTotalStock();
                    saveProducts();
                });

                actionCell.appendChild(deleteButton);

                const codeCell = document.createElement("td");
                codeCell.textContent = product.code;

                const descriptionCell = document.createElement("td");
                descriptionCell.textContent = product.description;

                const priceCell = document.createElement("td");
                priceCell.textContent = Number(product.price).toFixed(2);

                const quantityCell = document.createElement("td");
                quantityCell.textContent = product.quantity;

                tableRow.appendChild(actionCell);
                tableRow.appendChild(codeCell);
                tableRow.appendChild(descriptionCell);
                tableRow.appendChild(priceCell);
                tableRow.appendChild(quantityCell);

                tableBody.appendChild(tableRow);
            });

            calculateTotalStock();
        };
        function showMessage(text, type) {
            const message = document.getElementById("message");

            message.textContent = text;
            message.className = type === "error" ? "message-error" : "message-success";
            message.style.display = "block";

            setTimeout(() => {
                message.style.display = "none";
            }, 3000);
        }