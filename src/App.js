import './App.css';
import AppRoutes from './AppRoutes/AppRoutes';
import { Provider } from 'react-redux';
import store from './redux/store';

function App() {
  return (
    <div className="App">
      <Provider store={store}>
            <AppRoutes/>
      </Provider>
    </div>
  );
}

export default App;
