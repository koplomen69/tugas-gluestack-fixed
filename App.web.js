import { useState } from "react";
import { GluestackUIProvider, Box } from "@gluestack-ui/themed";
import { config } from "@gluestack-ui/config";
import Header from "./components/header";
import Button from "./components/button";
import Separator from "./components/separator";
import List from "./screens/list";
import Article from "./screens/article";
import ModalComponent from "./components/ModalComponent";

const App = () => {
  const [page, setPage] = useState("list");
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const changePage = (pageName) => {
    setIsDrawerOpen(false);
    setPage(pageName);
  };

  const handleItemPress = (article) => {
    setSelectedArticle(article);
  };

  const closeModal = () => {
    setSelectedArticle(null);
  };

  const navigationView = () => (
    <Box sx={{ p: "$8", bg: "$gray800", flex: 1, display: isDrawerOpen ? "flex" : "none" }}>
      <Button text="List" onPress={() => changePage("list")} />
      <Separator height={30} />
      <Button text="Article" onPress={() => changePage("article")} />
      <Separator height={30} />
      <Button text="Close" onPress={() => setIsDrawerOpen(false)} />
    </Box>
  );

  return (
    <GluestackUIProvider config={config}>
      <Box sx={{ flex: 1, flexDirection: "row" }}>
        {navigationView()}
        <Box sx={{ flex: 1 }}>
          <Header onOpenDrawer={() => setIsDrawerOpen(true)} />
          {page === "list" ? <List onItemPress={handleItemPress} /> : page === "article" ? <Article /> : null}
          <ModalComponent visible={!!selectedArticle} article={selectedArticle} onClose={closeModal} />
        </Box>
      </Box>
    </GluestackUIProvider>
  );
};

export default App;