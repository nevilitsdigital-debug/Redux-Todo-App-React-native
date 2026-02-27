import React from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from './src/redux/store';
import Navigation from './src/navigation/navigation';


const App = () => {
  return (
    <Provider store={store}>
      <PersistGate
        persistor={persistor}
      >
      <Navigation />
      </PersistGate>
    </Provider>
  );
};

export default App;
