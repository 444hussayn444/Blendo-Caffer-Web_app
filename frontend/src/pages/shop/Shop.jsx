import "./shop.css";
import { useSelector, useDispatch } from "react-redux";
import { get_products } from "../../redux/actions/actions";
import { useEffect, useState } from "react";
import Footer from "../../componenets/Footer";
const Shop = () => {
  const { loading, products, error } = useSelector((state) => state.products);
  const { filterd } = useSelector((state) => state.filterd);
  const dispatch = useDispatch();

  // the dispatcher to get the products - FILE: actions.js
  useEffect(() => {
    get_products(dispatch);
  }, []);

  if (error) {
    console.log(error);
  }
  console.log(products);
  
  // 100vh : classname state
  const [isValid, setIsValid] = useState(false);


  // return products and in case there is filteration:-
  //                 it's going to return the filterd producst

  function Prod_Comp() {
    return filterd !== ""
      ? products
          .filter((pro) => {
            setIsValid(true);
            return (
              pro.title.toLowerCase().includes(filterd) ||
              pro.description.toLowerCase().includes(filterd)
            );
          })
          .map((pro) => {
            setIsValid(false);
            return <p>{pro.title}</p>;
          })
      : products.map((pro) => {
          setIsValid(false);
          return <p>{pro.title}</p>;
        });
  }

  // relative_x for position relative and lod for 100vh style

  return (
    <>
      <div
        className={
          loading || isValid ? "relative_x shop lod" : "relative_x shop"
        }>
        {loading ? (
          <p>"loading.."</p>
        ) : (
          <div className="products">
            <Prod_Comp />
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default Shop;
