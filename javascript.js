const dialog = document.getElementById("book-dialog");
const newBookBtn = document.getElementById("new-book-btn");
const cancelBtn = document.getElementById("cancel-btn");

newBookBtn.addEventListener("click", () => {
    dialog.showModal();
});

cancelBtn.addEventListener("click", () => {
    dialog.close();
});

class Book {
    constructor(title, author, pages, read) {
        this.id = crypto.randomUUID();
        this.title = title;
        this.author = author;
        this.pages = pages;
        this.read = read;
    }
    toggleRead() {
        this.read = !this.read;
    }
}

class Library {
    constructor() {
        this.books = [];
    }

    addBook(bookData) {
        const book = new Book(bookData.title, bookData.author, bookData.pages, bookData.read);
        this.books.push(book);
        return book;
    }

    removeBook(id) {
        this.books = this.books.filter(book => book.id !== id);
    }

    getAllBooks() {
        return [...this.books];
    }

    findBook(id) {
        return this.books.find(book => book.id === id);
    }
}

class LibraryRenderer {
    constructor(library, containerId) {
        this.library = library;
        this.container = document.getElementById(containerId);
    }

    render() {
        this.container.innerHTML = "";

        this.library.getAllBooks().forEach(book => {
            const bookDiv = document.createElement("div");
            bookDiv.className = "book";
            bookDiv.innerHTML = `
                <h3>${book.title}</h3>
                <p><strong>Author:</strong> ${book.author}</p>
                <p><strong>Pages:</strong> ${book.pages}</p>
                <p><strong>Read:</strong> ${book.read ? "Yes" : "No"}</p>
                <button data-id="${book.id}" class="toggle-read-btn">Toggle Read</button>
                <button data-id="${book.id}" class="delete-btn">Delete</button>
            `;
            this.container.appendChild(bookDiv);
        });

        this.container.querySelectorAll(".delete-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                this.library.removeBook(btn.dataset.id);
                this.render();
            });
        });

        this.container.querySelectorAll(".toggle-read-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const book = this.library.findBook(btn.dataset.id);
                if (book) {
                    book.toggleRead();
                    this.render();
                }
            });
        });
    }
}

const library = new Library();
const renderer = new LibraryRenderer(library, "library");

document.getElementById("book-form").addEventListener("submit", function (e) {
    e.preventDefault();

    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = parseInt(document.getElementById("pages").value);
    const read = document.getElementById("isRead").checked;

    library.addBook({ title, author, pages, read });
    renderer.render();

    this.reset();
    dialog.close();
});

document.addEventListener("DOMContentLoaded", () => {
    renderer.render();
});
