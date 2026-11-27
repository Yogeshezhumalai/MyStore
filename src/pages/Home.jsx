import './Home.css';
function Home(){
    return(
        <div className="home-container">
            <div class="home-content">
                <h1>welcome to Electron</h1>
                <p>
                    discover the latest electronics, smart
                    and accessoris at affodable price.
                    shop now. 
                </p>
                <button>shop now</button>
            </div>
            <div class="home-image">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPu9hI8As4PqOW0hEQhwFoCV7xddCcAVu4GiwyJSQAxg&s=10" 
                     alt="Shopping collection"   
                 />
            </div>
        </div>
    )
}

export default Home