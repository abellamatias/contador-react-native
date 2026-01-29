import React from "react";
import { Text, View } from "react-native";
import { globalStyles } from "../theme/global.styles";
import { FAB } from "react-native-paper";

export const CounterScreenM3 = () => {

    const [count, setCount] = React.useState(0);

    return (
        <View style={globalStyles.centerContainer}>
            <Text numberOfLines={1} style={globalStyles.title}>{count}</Text>
            <FAB
                style={globalStyles.button}
                icon='add'
                onPress={()=>setCount(count + 1)}
                onLongPress={()=>setCount(0)}
            />
        </View>
    );
}
