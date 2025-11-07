import { Stack } from "expo-router";
export default function ccc(){
    return(
        <Stack>
            <Stack.Screen name="gallery" options={{title:"gallery"}}/>
            <Stack.Screen name="modal" options={{title:"modal"}}/>
        </Stack>
    )
}