import { useEffect, useState } from "react";
import { mmkvStorage } from "../../Storage";

export const Colors = {
  primaryColor: '#EFEFEF',
  secondaryColor: '#26291D',
  lightGrey: '#E5E7D6',
 darkGrey: '#BEC2BE',
 black:'#000000',
 lightGreen:'#E7E4A7',
 white:'#ffffff',
 red:'#FF0000'
};

interface ThemeColors {
  primaryColor: string;
  secondaryColor: string;
  [key: string]: string; // Allow additional colors
}

export const useThemeColors = (): ThemeColors => {
  const [colors, setColors] = useState<ThemeColors>(Colors);

  useEffect(() => {
    const loadColors =  () => {
      try {
        const storedPrimary =  mmkvStorage.getString('primaryColor');
        const storedSecondary =  mmkvStorage.getString('secondaryColor');
        setColors(prevColors => ({
          ...prevColors,
          primaryColor: storedPrimary ?? Colors.primaryColor,
          secondaryColor: storedSecondary ?? Colors.secondaryColor,
        }));
      } catch (error) {
        console.error('Failed to load colors from storage', error);
      }
    };

    loadColors();
  }, []);

  return colors;
};
