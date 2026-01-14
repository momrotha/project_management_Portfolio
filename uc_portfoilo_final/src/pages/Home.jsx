import Introduction from "../components/introduction/Introduction";
import Profile from "../components/profile/Profile";
// import WorkProcess from "../components/workProcess/WorkProcess";
import Portfolio from "../components/portfolio/Portfolio";

import Blog from "../components/blog/Blog";
// import Profession from "../components/profession/Profession";

import HappyClients from "../components/happyClients/HappyClients";
import Testimonial from "../components/testimonial/Testimonial";
import Contact from "../components/contact/Contact";
import "../../index.css";
import Education from "../components/education/Education";
import Experience from "../components/expereince/Expereince";
import Skill from "../components/skills/Skill";

const Home = () => {
  return (
    <div className="relative">
      <div className="introduction-profile-background">
        <div className="content">
          <Introduction />
          <Profile />
        </div>
      </div>
      {/* <div className="bg-soft-white pt-30">
        <WorkProcess />
      </div> */}
      <Portfolio />
      <div className="bg-gray-900">
        <Education/>
      </div>
      <div className="blog-background">
        <Blog />
      </div>
      <div className="bg-soft-white">
        <Skill/>
      </div>
      <div className="bg-soft-white">
        <Experience/>
      </div>
      <HappyClients />
      <Testimonial />
      <Contact />
    </div>
  );
};

export default Home;
