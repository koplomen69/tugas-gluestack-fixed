import { Button as GluestackButton } from "@gluestack-ui/themed";
import { styled } from "@gluestack-ui/themed";

const StyledButton = styled(GluestackButton, {
  bg: "$red500",
  p: "$4",
  borderRadius: "$lg",
  alignItems: "center",
  my: "$2",
  _pressed: {
    bg: "$red600",
  },
});
const StyledText = styled(GluestackButton.Text, {
  fontSize: "$md",
  textTransform: "uppercase",
  fontWeight: "bold",
  color: "$white",
});

const Button = ({ text, onPress }) => (
  <StyledButton onPress={onPress}>
    <StyledText>{text}</StyledText>
  </StyledButton>
);

export default Button;