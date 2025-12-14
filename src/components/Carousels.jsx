import Carousel from 'react-bootstrap/Carousel';

function CustomCarousel() {
  return (
    <Carousel>
      <Carousel.Item>
        <img
          className="d-block w-100"
          style={{ width: "100%", height: "100vh", objectFit: "cover" }}
          src="https://www.iplcricketmatch.com/wp-content/uploads/2024/01/SRH.jpg"
          alt="First slide"
        />
        <Carousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQs7WPR63rA29t2mfcHJeU5gE31bBw1MY3Og&s"
          alt="Second slide"
          style={{ width: "100%", height: "100vh", objectFit: "cover" }}
        />
        <Carousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </Carousel.Caption>
      </Carousel.Item>

      <Carousel.Item>
        <img
          className="d-block w-100"
          src="https://images.squarespace-cdn.com/content/v1/5a5dbe4632601eb31977f947/2e75f46f-bab0-42fe-bd9a-451d6082ce29/483624985_1367039500959897_4118385264063069323_n.jpg"
          alt="Third slide"
          style={{ width: "100%", height: "100vh", objectFit: "cover" }}
        />
        <Carousel.Caption>
          <h3>Third slide label</h3>
          <p>Praesent commodo cursus magna.</p>
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
  );
}

export default CustomCarousel;
