import {
  Modal,
  ScrollView,
  Image,
  Text,
  Button as GluestackButton,
  Pressable,
  Box,
  VStack,
} from "@gluestack-ui/themed";
import { styled } from "@gluestack-ui/themed";
import Separator from "./separator";

const StyledModal = styled(Modal, {
  bg: "$white",
  borderRadius: "$lg",
  maxWidth: 600, // Batas lebar untuk web
  alignSelf: "center",
  m: "$4",
});
const StyledBackdrop = styled(Modal.Backdrop, {
  bg: "$blackAlpha700",
});
const StyledContent = styled(Modal.Content, {
  bg: "$white",
  borderRadius: "$lg",
  p: "$4",
  maxHeight: "90vh", // Batas tinggi untuk web
});
const StyledScrollView = styled(ScrollView, {
  contentContainerStyle: { paddingBottom: 20 },
  showsVerticalScrollIndicator: true,
});
const StyledImage = styled(Image, {
  height: 100,
  resizeMode: "contain",
  my: "$4",
  alignSelf: "center",
});
const StyledTitleView = styled(Box, {
  px: "$4",
  py: "$5",
  bg: "$gray100",
  borderRadius: "$md",
});
const StyledTitle = styled(Text, {
  fontSize: "$2xl",
  fontWeight: "bold",
  color: "$textDark900",
});
const StyledMainImage = styled(Image, {
  height: 220,
  resizeMode: "contain",
  width: "100%",
  borderRadius: "$md",
});
const StyledBody = styled(Box, {
  p: "$4",
});
const StyledCloseButton = styled(Pressable, {
  p: "$3",
  alignItems: "flex-end",
});
const StyledCloseText = styled(Text, {
  fontSize: "$md",
  color: "$red500",
  fontWeight: "semibold",
});

const ModalComponent = ({ visible, article, onClose }) => {
  if (!article) {
    console.log("Modal not rendered: article is null or undefined");
    return null;
  }

  const buttonHandler = () => {
    alert("Share button pressed");
  };

  return (
    <StyledModal isOpen={visible} onClose={onClose}>
      <StyledBackdrop />
      <StyledContent>
        <StyledScrollView>
          <StyledCloseButton onPress={onClose}>
            <StyledCloseText>Close</StyledCloseText>
          </StyledCloseButton>
          <StyledImage
            source={{
              uri: "https://b3338070.smushcdn.com/3338070/wp-content/uploads/2024/03/logo-telkom-university-surabaya-color-300x133.png?lossy=2&strip=1&webp=1",
            }}
            alt="Logo"
          />
          <StyledTitleView>
            <StyledTitle>{article.title}</StyledTitle>
          </StyledTitleView>
          <StyledBody>
            <StyledMainImage source={{ uri: article.image }} alt="Main Image" />
            <Separator height={10} />
            <VStack space="$2">
              <Text>
                <Text fontWeight="bold" color="$textDark900">Surabaya, Maret 2024</Text> -{" "}
                {article.description || "No description available."}
              </Text>
              <Text color="$textDark700">
                This article provides details about the innovative project by Telkom University Surabaya students. For more information, visit the official website or social media.
              </Text>
              <Text color="$textDark700">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </Text>
              <Text fontWeight="bold" color="$textDark900">Surabaya, Maret 2024</Text>
            </VStack>
            <Separator height={10} />
            <Box bg="$gray300" h="$0.5" />
            <Separator height={20} />
            <GluestackButton bg="$red500" borderRadius="$lg" onPress={buttonHandler}>
              <GluestackButton.Text>Share</GluestackButton.Text>
            </GluestackButton>
            <Separator height={70} />
          </StyledBody>
        </StyledScrollView>
      </StyledContent>
    </StyledModal>
  );
};

export default ModalComponent;