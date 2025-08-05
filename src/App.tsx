import { Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import TermsPage from "./pages/TermsPage";
import FirstPage from "./pages/FirstPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ProductListPage from "./pages/ProductListPage";


function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage></HomePage>} />
        <Route path="/terms" element={<TermsPage></TermsPage>} />
        <Route path="/first" element={<FirstPage></FirstPage>} />
        <Route
          path="/product-list"
          element={<ProductListPage></ProductListPage>}
        />
        {/* dynamic routing */}
        <Route
          path="/product/:productSlug/:productId"
          element={<ProductDetailPage></ProductDetailPage>}
        />
        {/* not found */}
        <Route path="*" element={<NotFoundPage></NotFoundPage>} />
      </Routes>
    </>
  );
}

export default App;
