import axios from 'axios';
import React, { useEffect, useState } from 'react';
import {
  FlatList,
  ImageBackground,
  View,
  Text,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { verticalScale } from 'react-native-size-matters';
 import { Alert } from 'react-native';
const FlatData = () => {
  const [data, setData] = useState([]);
  const [favorites, setFavorites] = useState({});
  const [isLoading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [page, setPage] = useState(1);

  const fetchApiData = async () => {
    if (!hasMore || isLoading) return;
    setLoading(true);
    try {
      const res = await axios.get(
        `https://picsum.photos/v2/list?page=${page}&limit=10`
      );
      if (res.data.length > 0) {
        setData(prev => [...prev, ...res.data]);
        setPage(prev => prev + 1);
      } else {
        setHasMore(false);
      }
    } catch (e) {
      console.log('error fetching data:', e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApiData();
  }, []);



const toggleFavorite = id => {
  setFavorites(prev => {
    const isFav = !prev[id]; 

    Alert.alert(
      isFav ? 'imgae added to favorite' : 'imgae added to favorite',
      isFav ? '' : 'Img removed'
    );
    return {
      ...prev,
      [id]: isFav,
    };
  });
};


  const prepareRows = data => {
    const rows = [];
    let i = 0;
    let toggle = true;
    while (i < data.length) {
      rows.push(toggle ? [data[i]] : data.slice(i, i + 2));
      i += toggle ? 1 : 2;
      toggle = !toggle;
    }
    return rows;
  };

  const rows = prepareRows(data);

  return (
    <View style={styles.container}>
      <FlatList
        data={rows}
        keyExtractor={(_, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.row}>
            {item.map(img => (
              <View key={img.id} style={styles.card}>
                <ImageBackground
                  source={{ uri: img.download_url }}
                  style={styles.image}
                  imageStyle={styles.imageRadius}
                >
                  <View style={styles.overlay}>
                    <Text style={styles.authorText}>{img.author}</Text>
                    <TouchableOpacity
                      style={styles.favButton}
                      onPress={() => toggleFavorite(img.id)}
                    >
                      <Text style={{ color: '#fff', fontWeight: 'bold' }}>
                        {favorites[img.id] ? '💖' : '🤍'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </ImageBackground>
              </View>
            ))}
          </View>
        )}
        onEndReached={fetchApiData}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          isLoading && (
            <ActivityIndicator
              size="large"
              color="red"
              style={{ margin: verticalScale(10) }}
            />
          )
        }
      />
    </View>
  );
};

export default FlatData;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: verticalScale(10),
    backgroundColor: '#f5f5f5',
  },
  row: {
    flexDirection: 'row',
    marginBottom: verticalScale(10),
  },
  card: {
    flex: 1,
    marginRight: verticalScale(6),
  },
  image: {
    height: verticalScale(250),
    justifyContent: 'space-between',
  },
  overlay: {
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingVertical: verticalScale(6),
    paddingHorizontal: verticalScale(10),
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  authorText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  favButton: {
    padding: verticalScale(2),
  },
});
