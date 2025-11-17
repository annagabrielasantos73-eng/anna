// --- SISTEMA DE CARRINHO ---
let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(nome, preco) {
    cart.push({ nome, preco });
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Item adicionado ao carrinho!");
}

// --- PÁGINA DE CHECKOUT ---
if (window.location.pathname.includes("checkout.html")) {
    const cartList = document.getElementById("cart-items");
    const totalEl = document.getElementById("total");

    let total = 0;

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = `${item.nome} — R$ ${item.preco}`;
        cartList.appendChild(li);
        total += item.preco;
    });

    totalEl.textContent = total.toFixed(2);
}

function finalizarPedido() {
    const nome = document.getElementById("nome").value;
    const endereco = document.getElementById("endereco").value;
    const pagamento = document.getElementById("pagamento").value;
    const entrega = document.getElementById("entrega").value;

    const numeroWhatsApp = "5598989279694"; // coloque o número aqui

    const msg = `
🍧 *Pedido Novo*  
👤 Nome: ${nome}  
🏠 Endereço: ${endereco}  
💳 Pagamento: ${pagamento}  
🚚 Entrega: ${entrega}  
🛒 Itens:
${cart.map(i => `- ${i.nome} (R$ ${i.preco})`).join("\n")}
Total: R$ ${cart.reduce((t, i) => t + i.preco, 0)}
    `;

    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(msg)}`;
    window.open(url);

    localStorage.removeItem("cart");
}
// --- SISTEMA DE CARRINHO COM QUANTIDADE ---



// Adicionar item ao carrinho
function addToCart(nome, preco) {
    const item = cart.find(p => p.nome === nome);

    if (item) {
        item.qtd += 1;
    } else {
        cart.push({ nome, preco, qtd: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Item adicionado ao carrinho!");
}

// Atualizar interface do carrinho (checkout)
function renderCart() {
    if (!window.location.pathname.includes("checkout")) return;

    const cartList = document.getElementById("cart-items");
    const totalEl = document.getElementById("total");
    cartList.innerHTML = "";

    let total = 0;

    cart.forEach((item, index) => {
        total += item.preco * item.qtd;

        const li = document.createElement("li");
        li.classList.add("cart-item");

        li.innerHTML = `
            <strong>${item.nome}</strong><br>
            R$ ${item.preco}  
            <div class="qtd">
                <button onclick="changeQty(${index}, -1)">−</button>
                <span>${item.qtd}</span>
                <button onclick="changeQty(${index}, 1)">+</button>
            </div>
            <p>Subtotal: R$ ${(item.preco * item.qtd).toFixed(2)}</p>
        `;

        cartList.appendChild(li);
    });

    totalEl.textContent = total.toFixed(2);
}

// Alterar quantidade
function changeQty(index, change) {
    cart[index].qtd += change;

    if (cart[index].qtd <= 0) {
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
}

// Chamando ao carregar página
document.addEventListener("DOMContentLoaded", renderCart);
