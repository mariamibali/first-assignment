import styles from "./page.module.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

const navList = ["Home", "About", "Contact", "Cart"];
const socLinks = ["Facebook", "Linkedin", "Viber", "YouTube", "Email"];

export default function Home() {
  return (
    <div>
      <div>
        <Navbar title={"Navigation"} navList={navList} />
      </div>
      <div>
        <Footer title={"Contact Us"} socLinks={socLinks} />
      </div>
    </div>
  );
}
