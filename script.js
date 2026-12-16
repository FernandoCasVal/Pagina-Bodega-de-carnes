// Edita estos datos cuando tengas la información final del negocio.
const businessInfo = {
	name: "Bodega de Carnes Prime",
	whatsappNumber: "524495281422",
	address: "Av. Independencia #1602, Pulgas Pandas",
	mapsUrl: "https://maps.app.goo.gl/9y4KWEr1SNTm7aVt8"
};

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

// Abre y cierra el menú en pantallas pequeñas.
menuButton.addEventListener("click", () => {
	const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
	menuButton.setAttribute("aria-expanded", String(!isExpanded));
	menuButton.setAttribute("aria-label", isExpanded ? "Abrir menú" : "Cerrar menú");
	navigation.classList.toggle("is-open", !isExpanded);
});

// Cierra el menú al elegir una sección.
navigation.querySelectorAll("a").forEach((link) => {
	link.addEventListener("click", () => {
		menuButton.setAttribute("aria-expanded", "false");
		menuButton.setAttribute("aria-label", "Abrir menú");
		navigation.classList.remove("is-open");
	});
});

// Activa WhatsApp solo cuando se haya configurado un número válido.
const whatsappNumber = businessInfo.whatsappNumber.replace(/\D/g, "");
const whatsappLinks = document.querySelectorAll("[data-whatsapp-link]");

whatsappLinks.forEach((link) => {
	if (whatsappNumber.length >= 10 && whatsappNumber.length <= 15) {
		const message = encodeURIComponent(`Hola, me gustaría hacer un pedido en ${businessInfo.name}.`);
		link.href = `https://wa.me/${whatsappNumber}?text=${message}`;
		link.target = "_blank";
		link.rel = "noopener noreferrer";
	} else {
		link.setAttribute("aria-disabled", "true");
		link.title = "Agrega el número de WhatsApp en script.js para activar este enlace";
		link.addEventListener("click", (event) => event.preventDefault());
	}
});

// Muestra la dirección y el mapa solo después de agregar los datos reales.
const addressElement = document.querySelector("[data-address]");
const mapLinks = document.querySelectorAll("[data-map-link]");
const mapFrame = document.querySelector(".map-embed");

if (businessInfo.address.trim()) {
	addressElement.textContent = businessInfo.address;
} else {
	addressElement.textContent = "Próximamente compartiremos nuestra dirección.";
}

if (businessInfo.mapsUrl.trim()) {
	mapLinks.forEach((link) => {
		link.href = businessInfo.mapsUrl;
		link.target = "_blank";
		link.rel = "noopener noreferrer";
	});
} else {
	mapLinks.forEach((link) => {
		link.hidden = true;
	});
	mapFrame.hidden = true;
}

document.querySelectorAll("[data-year]").forEach((year) => {
	year.textContent = new Date().getFullYear();
});
