import "./App.css";
import Gallery from "./Pages/Gallery/Gallery.jsx";
import Home from "./Pages/Home/Home.jsx";
import Header from "./components/Header/Header";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ImageDetail from "./Pages/ImageDetail/ImageDetail.jsx";
import Post from "./Pages/Post/Post";
import PostDetail from "./Pages/PostDetail/PostDetail";
import AuthRoutes from "./Module/Auth/AuthRoutes";
import FeatureRoutes from "./Module/Feature/FeatureRoutes";
import Feature from "./Module/Feature/Feature";
import Auth from "./Module/Auth/Auth";
import Store from "./Module/Store/Store";

function App() {
  return (
    <>
      <div className="container" style={{ padding: 0, maxWidth: "100%" }}>
        {/* Reset container for full width header if needed, or keep it inside */}
        <BrowserRouter>
          <Header />
          <main>
            <Routes>
              <Route path="*" element={<AuthRoutes />}>
                <Route path="*" element={<Auth />} />
              </Route>
              <Route path="admin" element={<FeatureRoutes />}>
                <Route path="*" element={<Feature />} />
              </Route>
              <Route path="/" element={<Home />} />
              <Route path="/shop/*" element={<Store />} />

              <Route path="/gallery" element={<Gallery />} />
              <Route path="/gallery/:urlId" element={<ImageDetail />} />
              <Route path="/post" element={<Post />} />
              <Route path="/post-detail" element={<PostDetail />} />
            </Routes>
          </main>
        </BrowserRouter>
      </div>
    </>
  );
}

export default App;
