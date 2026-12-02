import {Routes, Route} from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HotelList from './pages/HotelList';
import HotelFormPage from './pages/HotelFormPage';
import HotelDetail from './pages/HotelDetail';
import NotFound from './pages/NotFound';

function App(){
  return(
    <div className="app">
      <Header></Header>
      <div className="app__content">
        <Routes>
          <Route path="/" element={<HotelList></HotelList>}></Route>
          <Route path="/hotels/new" element={<HotelFormPage></HotelFormPage>}></Route>
          <Route path="/hotels/:id/edit" element={<HotelFormPage></HotelFormPage>}></Route>
          <Route path="/hotels/:id" element={<HotelDetail></HotelDetail>}></Route>
          <Route paath="*" element={<NotFound></NotFound>}></Route>
        </Routes>
      </div>
      <Footer></Footer>
    </div>
  );
}
export default App;