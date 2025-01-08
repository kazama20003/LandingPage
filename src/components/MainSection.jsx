import StarIcon from "../assets/icons/StarIcon";
import "../styles/components/MainSection.css";
import boy from "../assets/img/boy.png";
import girl from "../assets/img/girl.png";
import Contador from "./Contador";
import Lottie from "lottie-react";
import AnimationData from "../assets/img/Animation4.json";
import AnimationData2 from "../assets/img/Animation3.json";

function MainSection() {
  return (
    <>
      <section className="main-section-container" id="home">
        <div className="container-left">
          <div className="container-secundary">
            <div className="reviews">
              <div className="icons">
                <StarIcon color={"#FACA14"} />
                <StarIcon color={"#FACA14"} />
                <StarIcon color={"#FACA14"} />
                <StarIcon color={"#FACA14"} />
                <StarIcon color={"#FACA14"} />
              </div>
              <span>
                5.0( <Contador target={1000} /> reviews )
              </span>
            </div>
            <span className="tittle">
              Diseño y <span className="efecto-gradient">Desarrollo</span> para
              un impacto digital.
            </span>
            <span className="secundary-tittle">
              Hacemos realidad tus ideas con estrategias digitales efectivas.
            </span>

            <div className="buttons-container">
              <a href="https://wa.link/voe0dy">Contactanos</a>
            </div>

            <div className="analytics">
              <div className="circle-container">
                <img className="circle" src={boy} />
                <img className="circle img2" src={girl} alt="" />
                <img className="circle img3" src={boy} alt="" />
              </div>
              <span className="number">
                <Contador target={350} />
              </span>
              <span className="text">Clientes satisfechos</span>
            </div>
          </div>
        </div>
        <div className="container-right">
          <div className="lottie-container">
            <div className="lottie-1">
              <Lottie
                animationData={AnimationData}
                loop={true}
                // style={{ height: 600, width: 600  }}
              />
            </div>
            <div className="lottie-2">
              <Lottie
                animationData={AnimationData2}
                loop={true}
                // style={{ height: 600, width: 600  }}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default MainSection;
