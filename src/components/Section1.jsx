import '../section1.css'
import Header from './Header.jsx'

function Section1(){

    return(
        <>
        <section className='section1'>
            <Header />
        </section>

        <section className="section1b">
            <div className="title-container">
                <h3>Experts in</h3>
                <div className="text-animation-container">
                    <p>Installing</p>
                    <div class="words">
                        <span class="word">Facade</span>
                        <span class="word">Window</span>
                        <span class="word">Door</span>
                        <span class="word">Glass</span>
                        <span class="word">Plafond</span>
                        <span class="word">Facade</span>
                    </div>
                </div>
            </div>
            <a class="btn-shine">Contact Us</a>
        </section>
        </>
    );


}

export default Section1