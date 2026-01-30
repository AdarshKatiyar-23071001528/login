import React from 'react'

const Demo2 = () => {
  
  
  
  
    return (
        <div className="log">
              <div className='container'>
      <div className='form_box register'>
        <form action="">
            <h1>Registration</h1>
             <div className='input-box'>
                <input type="name" placeholder='username' required />
                <i class='bx bsx-user'></i>
            </div>

            <div className='input-box'>
                <input type="email" placeholder='useremail' required />
                <i class='bx bsx-envelope'></i>
            </div>
            
             <div className='input-box'>
                <input type="password" placeholder='password' required />
                <i class='bx bsx-lock-alt'></i>
            </div>
            {/* <div class="forgot-link">
                <a href='#'>Forgot Password</a>
            </div> */}
            <button type="submit" className='btn'>Register</button>
            <p>or register with social Platform</p>
            <div className='social-icons'>
                <a href="#"><i class='bx bxl-google'></i></a>
                <a href="#"><i class='bx bxl-facebook'></i></a>
                <a href="#"><i class='bx bxl-github'></i></a>
                <a href="#"><i class='bx bxl-linkedin'></i></a>
            </div>
            
        </form>
      </div>

       <div className="toggle-box">
            <div className="toggle-panel toggle-left" >
                <h1>Hello, Welcome</h1>
                <p>Don't have an account</p>
                <button class="btn register-btn">Register</button>
            </div>
            <div className="toggle-panel toggle-right" >
                <h1>Welcome Back</h1>
                <p>Already have an account</p>
                <button class="btn login-btn">Login</button>
            </div>
        </div>
    </div>
        </div>
  
  



)
}

export default Demo2
