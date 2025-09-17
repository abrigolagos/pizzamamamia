
import Header from '../components/Header.jsx';
import CardPizza from '../components/CardPizza.jsx';
import { pizzas } from '../pizzas.js';

const Home = () => {
  return (
    <>
      <Header />
      <main className="container-fluid my-5">
        <div className="row g-4">
          {pizzas.map((pizza) => (
            <div className="col-12 col-sm-6 col-lg-4" key={pizza.id}>
              <CardPizza
                name={pizza.name}
                price={pizza.price}
                ingredients={pizza.ingredients}
                img={pizza.img}
              />
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default Home;