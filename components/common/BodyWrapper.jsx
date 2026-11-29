import Footer from "./Footer/Footer";
import Navbar from "./Navbar/Navbar";

export default function BodyWrapper({ children }) {
  return (
    <>
      {/* <Navbar /> */}
      {children}
      <Footer />
    </>
  );
}
