import { Box, HStack, Pressable } from "@gluestack-ui/themed";
import { styled } from "@gluestack-ui/themed";
import { Icon, MenuIcon, SearchIcon } from "@gluestack-ui/themed";
import { AntDesign } from "@expo/vector-icons";

const StyledHeader = styled(Box, {
  bg: "$red500",
  flexDirection: "row",
  justifyContent: "space-between",
  p: "$6",
  shadowColor: "$black",
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.2,
  shadowRadius: 4,
  elevation: 5,
});
const StyledIconsView = styled(HStack, {
  alignItems: "center",
  justifyContent: "center",
  gap: "$3",
});
const StyledIcon = styled(Icon, {
  color: "$white",
  size: "$lg",
});

const Header = ({ drawer, onOpenDrawer }) => {
  const handlePress = () => {
    if (drawer && drawer.current) {
      drawer.current.openDrawer(); // Untuk mobile (React Native)
    } else if (onOpenDrawer) {
      onOpenDrawer(); // Untuk web
    }
  };

  return (
    <StyledHeader>
      <Pressable onPress={handlePress}>
        <StyledIcon as={MenuIcon} />
      </Pressable>
      <StyledIconsView>
        <StyledIcon as={AntDesign} name="facebook-square" />
        <StyledIcon as={AntDesign} name="youtube" />
        <StyledIcon as={AntDesign} name="twitter" />
        <StyledIcon as={SearchIcon} />
      </StyledIconsView>
    </StyledHeader>
  );
};

export default Header;