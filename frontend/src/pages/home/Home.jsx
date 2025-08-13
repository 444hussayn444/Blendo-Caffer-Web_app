import HomeComp from "../../componenets/HomeComp";
import "./home.css";
import DAS from "../../assets/logo.png";
import Slider from "../../componenets/Slider";
import Footer from "../../componenets/Footer";
const Home = () => {
  return (
    <>
      <div className="home">
        <HomeComp />
        <div className="info-container">
          <div className="location">
            <p>العنوان: محرم بك، إسكندرية من 10 صباحًا لحد ما آخر زبون يمشي</p>
            <p> تابعنا على إنستجرام: @blendo.eg (لو عندكم سوشيال ميديا)</p>
          </div>
          <div className="logoan a">
            <img style={{borderRadius:"100%"}} src={DAS} alt="logo" />
          </div>
          <ul className="some-desc">
            <li className="a"> واي فاي سريع.</li>
            <li className="a"> أماكن شحن لكل الأجهزة.</li>
            <li className="a"> قهوة متحمصة بعناية.</li>
            <li className="a"> سناكس وحلويات هتحلي يومك.</li>
            <li className="a"> مزيكا هادية وأجواء دافية.</li>
            <li className="a"> فريق ودود وخدمة من القلب.</li>
            <li className="a"> أسعار تناسب الطلبة وكل الناس.</li>
          </ul>
        </div>
      </div>
      <Slider />
      <Footer />
    </>
  );
};

export default Home;
