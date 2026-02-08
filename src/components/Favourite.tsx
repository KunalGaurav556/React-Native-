import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

const FaouriteScreen = () => {
    return (
        <View style={styles.container}>
            <Text style={styles.text}>favourite Screen</Text>
        </View>
    );
};

export default FaouriteScreen;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
    },
    text: {
        fontSize: 24,
        fontWeight: 'bold',
        color: '#333',
    },
});
