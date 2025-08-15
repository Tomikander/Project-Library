const myLibrary = [];

class Book {
	constructor(title, author, pages, isRead) {
		this.id = crypto.randomUUID();
		this.title = title;
		this.author = author;
		this.pages = pages;
		this.isRead = isRead;
	}
}

function addBookToLibrary(title, author, pages, isRead) {
	const newBook = new Book(title, author, pages, isRead)
	myLibrary.push(newBook);
	renderLibrary();
}

function renderLibrary() {
	const libraryDiv = document.getElementById("library");
	libraryDiv.innerHTML = "";

	myLibrary.forEach(book => {
		const bookDiv = document.createElement("div");
		bookDiv.classList.add("book");
		bookDiv.innerHTML = `
			<h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Pages:</strong> ${book.pages}</p>
      <p><strong>Read:</strong> ${book.isRead ? "Yes" : "No"}</p>
		`;
		libraryDiv.appendChild(bookDiv);
	});
}

document.getElementById("form-book").addEventListener("submit", function (e) {
	e.preventDefault();
	const title = document.getElementById("title").value;
	const author = document.getElementById("uthor").value;
	const pages = parseInt(document.getElementById("pages").value);
	const isRead = document.getElementById("isRead").chacked;

	addBookToLibrary(title, author, pages, isRead);

	this.reset();
});