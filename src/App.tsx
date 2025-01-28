// Components
import NavBar from "./components/NavBar/NavBar"
import Hero from "./pages/Hero/Hero"
import Work from "./pages/Work/Work"
import About from "./pages/About/About"
import Contact from "./pages/Contact/Contact"
import Footer from "./components/Footer/Footer"
import Lenis from "lenis"
// import BackgroundGradient from "./components/BackgroundGradient/BackgroundGradient"

// Styles
import "./global.css"

// Assets

export default function App() {

    return (
        <>
            {/* <NavBar /> */}
            <main>
                <Hero />
                <Work />
                <About />
                <Contact />
            </main>
            {/* <Footer /> */}
        </>
    )
}