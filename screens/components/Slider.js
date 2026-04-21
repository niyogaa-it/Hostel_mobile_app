import React, { Component } from 'react';
import {
  StyleSheet,
  View,
  FlatList,
  ScrollView,
  Dimensions,
  Image,
} from 'react-native';

const { width } = Dimensions.get( 'window' );
const height = width * 0.4552;
import baseUrl from '../../mics/helpers';

export default class App extends Component {
  constructor( props ) {
    super( props );

    this.state = {
      search: '',
      sliderIndex: 0,
      maxSlider: 3,
      banners: [],
    };
  }

  setRef = ( c ) => {
    this.listRef = c;
  };

  scrollToIndex = ( index, animated ) => {
    this.listRef && this.listRef.scrollToIndex( { index, animated } );
  };
  abrotController = new AbortController();

  componentDidMount() {
    /*
    return fetch(baseUrl + '/api/User/slider.php',
      {
        headers: {
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          Pragma: 'no-cache',
          Expires: 0,
        },
      },
      { signal: this.abrotController.signal },
    )
      .then((response) => response.json())
      .then((responseJson) => {
        
        this.setState({
          isLoading: true,
          slideData: responseJson.data,
          sourceStatus: responseJson.status,
        });
       
        if (this.state.sourceStatus == true) {
          var slide = new Array();

          for (var key in this.state.slideData) {
            slide.push({
              _id: key,
              imageUrl:
                'http://www.franklingirlscollege.com' +
                this.state.slideData[key],
            });
          }
        
          const static_slider = [
            {
             "_id": "slide_1",
             "imageUrl": require("../../assets/slider/slide_1.jpeg"),
           }, 
           {
             "_id": "slide_2",
             "imageUrl": require("../../assets/slider/slide_2.jpeg"),
           }, 
           {
             "_id": "slide_3",
             "imageUrl": require("../../assets/slider/slide_3.jpeg"),
           }, 
           {
             "_id": "slide_4",
             "imageUrl": require("../../assets/slider/slide_4.jpeg"),
           },    
         ];
         //console.log(static_slider);
          this.setState({
            isLoading: false,
            banners: static_slider,
          });
          setInterval(
            function () {
              const { sliderIndex, maxSlider } = this.state;
              let nextIndex = 0;

              if (sliderIndex < maxSlider) {
                nextIndex = sliderIndex + 1;
              }

              this.scrollToIndex(nextIndex, true);
              this.setState({ sliderIndex: nextIndex });
            }.bind(this),
            3000,
          );
        }
      })
      .catch((error) => {
        console.error(error);
      });
*/
    this.setState( {
      isLoading: true,
      
    } );

    const static_slider = [
      {
        "_id": "slide_1",
        "imageUrl": require( "../../assets/slider/slide_1.jpeg" ),
      },
      {
        "_id": "slide_2",
        "imageUrl": require( "../../assets/slider/slide_2.jpeg" ),
      },
      {
        "_id": "slide_3",
        "imageUrl": require( "../../assets/slider/slide_3.jpeg" ),
      },
      {
        "_id": "slide_4",
        "imageUrl": require( "../../assets/slider/slide_4.jpeg" ),
      },
    ];
    //console.log(static_slider);
    this.setState({
      isLoading: false,
      banners: static_slider,
    });

    setInterval(
      function () {
        const { sliderIndex, maxSlider } = this.state;
        let nextIndex = 0;

        if ( sliderIndex < maxSlider ) {
          nextIndex = sliderIndex + 1;
        }

        this.scrollToIndex( nextIndex, true );
        this.setState( { sliderIndex: nextIndex } );
      }.bind( this ),
      3000,
    );
  }

componentwillUnmount() {
  this.abrotController.abort();
}

render() {
  return (
    <View style={ styles.container }>
      <ScrollView>
        <FlatList
          ref={ this.setRef }
          data={ this.state.banners }
          horizontal
          showsHorizontalScrollIndicator={ false }
          onScrollToIndexFailed={ info => {
            const wait = new Promise( resolve => setTimeout( resolve, 700 ) );
            wait.then( () => {
              this.setRef.current?.scrollToIndex( { index: info.index, animated: true / false } );
            } );
          } }
          pagingEnabled
          keyExtractor={ ( item ) => item._id }
          renderItem={ ( { item, i } ) => (
            <View key={ i } style={ { height, width } }>
              <Image
                style={ { height, width } }
                source={ item.imageUrl }
              />
            </View>
          ) }
          onMomentumScrollEnd={ ( event ) => {
            let sliderIndex = event.nativeEvent.contentOffset.x
              ? event.nativeEvent.contentOffset.x / width
              : 0;
            this.setState( { sliderIndex } );
          } }
        />
        <View style={ styles.sliderContainer }>
          { this.state.banners.map(
            function ( item, index ) {
              return (
                <View key={ index } style={ styles.sliderBtnContainer }>
                  <View style={ styles.sliderBtn }>
                    { this.state.sliderIndex == index ? (
                      <View style={ styles.sliderBtnSelected } />
                    ) : null }
                  </View>
                </View>
              );
            }.bind( this ),
          ) }
        </View>
      </ScrollView>
    </View>
  );
}
}

const styles = StyleSheet.create( {
  container: {
    maxHeight: 450,
  },
  scrollContainer: {
    //flex: 1,
    justifyContent: 'center',
    alignSelf: 'center',
  },
  sliderContainer: {
    //flex:1,
    flexDirection: 'row',
    //position: 'absolute',
    marginTop: 5,
    alignSelf: 'center',
  },
  sliderBtn: {
    height: 10,
    width: 28,
    borderRadius: 15,
    borderWidth: 10,
    borderColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  sliderBtnSelected: {
    width: 32,
    borderRadius: 15,
    borderWidth: 10,
    borderColor: '#601d6a',
  },
  sliderBtnContainer: {
    flexDirection: 'row',
    marginBottom: 15,
  },
} );
