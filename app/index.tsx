// import { useEffect } from 'react';
// import { useRouter } from 'expo-router';
// import { Text, View } from "react-native";


// export default function Index() {
//   const router = useRouter();

//   useEffect(() => {
//     router.replace('/Home'); 
//   }, []);
//   return null;
// }
import React, {useEffect} from 'react';
import { Redirect } from 'expo-router';

export default function Page() {
  return <Redirect href="/Home" />;
}