import './App.css'

import './components/Header.jsx'
import './components/HelloUser.jsx'
import './components/ProductCard.jsx'
import './components/ProductList.jsx'
import './components/UserList.jsx'

import './data/UserData.js'
import './data/ProductsData.js'

import Header from './components/Header.jsx'
import HelloUser from './components/HelloUser.jsx'
import ProductCard from './components/ProductCard.jsx'
import ProductList from './components/ProductList.jsx'
import UserList from './components/UserList.jsx'

import UL from './data/UserData.js'
import PL from './data/ProductsData.js'


function App() {
  return (
    <div className="App">
      <h4>Вызов Header</h4>
      <Header/>

      <h4>Вызов HelloUser</h4>
      <HelloUser name="Имя"/>

      <h4>Вызов ProductCard</h4>
      <ProductCard title="Название_01" price={1000}/>
      <ProductCard title="Название_02" price={2000}/>

      <h4>Вызов UserList</h4>
      <h1>Список пользователей:</h1>
      <UserList users={UL} />

      <h4>Вызов ProductList</h4>
      <h1>Каталог всех товаров:</h1>
      <ProductList products={PL} />

    </div>
  );
}

export default App;
