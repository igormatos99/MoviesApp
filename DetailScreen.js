import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Title, Paragraph, Button, Card } from 'react-native-paper';

const DetailsScreen = ({ route, navigation }) => {
  const { movie } = route.params;

  return (
    <ScrollView style={styles.container}>
      <Card>
        <Card.Cover source={{ uri: movie.Poster }} style={styles.poster} />
        <Card.Content>
          <Title style={styles.title}>{movie.Title}</Title>
          <Paragraph>Tipo: {movie.Type}</Paragraph>
          <Paragraph>Ano de Lançamento: {movie.Year}</Paragraph>
          <Paragraph>ID (IMDB): {movie.imdbID}</Paragraph>
        </Card.Content>
        <Card.Actions>
          <Button mode="contained" onPress={() => navigation.goBack()}>
            Voltar
          </Button>
        </Card.Actions>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 10 },
  poster: { height: 400 },
  title: { marginTop: 10, fontSize: 24 }
});

export default DetailsScreen;