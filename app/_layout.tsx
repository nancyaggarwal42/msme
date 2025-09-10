// import { Stack } from "expo-router";
// import Footer from './Footer';
// export default function RootLayout() {
//   return(
//     <>
//     <Stack screenOptions={{ headerShown : false }}></Stack>
//     <Footer />
//     </>
//   );
// }
'use client'
import { Slot, usePathname } from 'expo-router';
import { View } from 'react-native';
import Footer from './Footer';

export default function Layout() {
  const pathname = usePathname();

  // Pages that should NOT have the footer
  const hideFooterPaths = ['/', '/Home', '/LoginScreen', '/ProcessScreen', '/loan'];

  const shouldShowFooter = !hideFooterPaths.includes(pathname);

  return (
    <View style={{ flex: 1 }}>
      <Slot />  {/* THIS is what renders the actual screen content */}
      {shouldShowFooter && <Footer />}
    </View>
  );
}
