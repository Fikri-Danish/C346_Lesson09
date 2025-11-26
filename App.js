import {StyleSheet, Text, View, SectionList} from 'react-native';

const datasource = [
  {
    data: [{key: 'a'},{key: 'e'},{key: 'i'},{key: 'o'},{key: 'u'}],
    title: 'Vowels', bgcolor:"skyblue",
  },
  {
    data: [
      {key: 'b'},
      {key: 'c'},
      {key: 'd'},
      {key: 'f'},
      {key: 'g'},
      {key: 'h'},
      {key: 'j'},
      {key: 'k'},
      {key: 'l'},
      {key: 'm'},
      {key: 'n'},
      {key: 'p'},
      {key: 'q'},
      {key: 'r'},
      {key: 's'},
      {key: 't'},
      {key: 'v'},
      {key: 'w'},
      {key: 'x'},
      {key: 'y'},
      {key: 'z'}
    ],
    title: 'Consonants', bgcolor:"khaki"
  }
]

const renderItem = ({item}) => {
  return (
    <View style={styles.letter}>
      <Text style={styles.textStyle}>{item.key}</Text>
    </View>
  );
}

function MyApp() {
  return (
    <View>
      <SectionList
        sections={datasource}
        renderItem={renderItem}
        renderSectionHeader={({section: {title, bgcolor}}) => (
          <Text style={[styles.headerText, {backgroundColor: bgcolor}]}>{title}</Text>
        )}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  letter: {
    borderWidth: 1,
  },
  textStyle: {
    fontSize: 15,
    margin: 10,
    textAlign: 'left',
  },
  headerText: {
    fontSize: 20,
    textAlign: 'center',
    margin: 10,
    fontWeight: 'bold',
  }
});

export default MyApp;