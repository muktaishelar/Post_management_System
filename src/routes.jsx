import { BrowserRouter, Routes, Route } from "react-router-dom";

import PostList from "./Pages/PostList";
import PostCreate from "./Pages/PostCreate";
import PostEdit from "./Pages/PostEdit";
import PostView from "./Pages/PostView";

export default function AppRoutes() {
  return (
    <BrowserRouter basename="/Post_management_System">
      <Routes>
        <Route path="/" element={<PostList />} />
        <Route path="/posts/new" element={<PostCreate />} />
        <Route path="/posts/:id" element={<PostView />} />
        <Route path="/posts/:id/edit" element={<PostEdit />} />
      </Routes>
    </BrowserRouter>
  );
}