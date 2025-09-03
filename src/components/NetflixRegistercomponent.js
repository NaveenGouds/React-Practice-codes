  export function NetflixRegisterComponent ()
 {
        return(
    <div >
        <p className="text-center">Ready to watch? Enter your email to create or register your membership.</p>
        <div className="input-group input-group-lg">
            <input type="email" className="form-control" placeholder="Email address" />
            <button className="btn btn-danger">
                Get Started
                <span className="bi bi-chevron-right"></span>
            </button>
        </div>
    </div>
    );
 }