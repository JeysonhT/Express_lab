import BookRoutes from "../controllers/bookController.js";
import AuthorRoutes from "../controllers/authorController.js";
import CategoryRoutes from "../controllers/categoryController.js";
import ClientRoutes from "../controllers/clientController.js";
import LoanRoutes from "../controllers/loanController.js";
import FineRoutes from "../controllers/fineController.js";

export default function mountRoutes(app) {
    app.use("/books", BookRoutes);
    app.use("/authors", AuthorRoutes);
    app.use("/categories", CategoryRoutes);
    app.use("/clients", ClientRoutes);
    app.use("/loans", LoanRoutes);
    app.use("/fines", FineRoutes);
}
