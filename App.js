import { useRef, useState } from "react";
import { View, DrawerLayoutAndroid, StatusBar } from "react-native";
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
  const drawer = useRef(null);

  const changePage = (drawer, pageName) => {
    drawer.current.closeDrawer();
    setPage(pageName);
  };

  const handleItemPress = (article) => {
    setSelectedArticle(article);
  };

  const closeModal = () => {
    setSelectedArticle(null);
  };

  const navigationView = () => (
    <Box sx={{ p: "$8", bg: "$gray800", flex: 1 }}>
      <Button text="List" onPress={() => changePage(drawer, "list")} />
      <Separator height={30} />
      <Button text="Article" onPress={() => changePage(drawer, "article")} />
      <Separator height={30} />
      <Button text="Close" onPress={() => drawer.current.closeDrawer()} />
    </Box>
  );

  return (
    <GluestackUIProvider config={config}>
      <DrawerLayoutAndroid
        ref={drawer}
        drawerWidth={300}
        drawerPosition="left"
        renderNavigationView={navigationView}
      >
        <StatusBar style="light" backgroundColor="#AA0002" />
        <View>
          <Header drawer={drawer} />
          {page === "list" ? <List onItemPress={handleItemPress} /> : page === "article" ? <Article /> : null}
          <ModalComponent
            visible={!!selectedArticle}
            article={selectedArticle}
            onClose={closeModal}
          />
        </View>
      </DrawerLayoutAndroid>
    </GluestackUIProvider>
  );
};

export default App;