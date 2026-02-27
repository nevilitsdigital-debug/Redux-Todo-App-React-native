import { Dimensions } from "react-native";

const {width, height} = Dimensions.get('window');

const guideBaseWidth = 375;
const guideBaseHeight = 812;

const horizontalScale = (size) => (width/guideBaseWidth)*size;
const verticalScale = (size) => (height/guideBaseHeight)*size;
const moderateScale = (size, factor = 0.5) => size + (horizontalScale(size) - size)*factor;

export {horizontalScale, verticalScale, moderateScale}