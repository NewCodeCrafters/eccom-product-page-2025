import Navbar from "./components/Navbar";
import ProductPreview from "./components/ProductPreview";

function App() {
  return (
    <div className="page-container">
      <Navbar />
      <main className="product-main">
        <ProductPreview />
      </main>
    </div>
  );
}

export default App;
