import loginImg from "../assets/img/loginImg.png";
import Button from "../components/Elements/Button/Index";
import InputForm from "../components/Elements/Input/Index";
import logoSIER from "../assets/img/logoSIER.png";
import googleLogo from "../assets/img/googleLogo.png";

const LoginPage = () => {
  return (
    <div className="flex bg-linear-to-bl from-[#F8FAFD] to-[#F8FAFD] min-h-screen">
      <div className="flex flex-col p-4 min-h-screen items-center justify-center ml-24">
        <form action="">
          <img src={logoSIER} alt="Logo" className="h-16 mb-4" />
          <h1 className="text-2xl font-bold text-black flex justify-center mb-4">
            Login
          </h1>
          <p className="text-md text-center text-slate-500 mb-6 flex justify-center items-center">
            Log in and get ready to play! Access your favorite sports, book
            venues, and enjoy the Super Sport Arena experience.
          </p>
          <InputForm
            label="Email"
            name="email"
            type="email"
            placeholder="Enter email"
          />
          <InputForm
            label="Password"
            name="password"
            type="password"
            placeholder="Enter password"
          />
          <Button classname="bg-[#0297C7] text-white w-full" type="submit">
            Login
          </Button>
          <div className="flex flex-row justify-between mt-4 mb-4">
            <div className="gap-2 flex">
              <input type="checkbox" id="remember" name="remember" />
              <label htmlFor="remember" className="text-md text-slate-700">
                Remember me
              </label>
            </div>
            <a className="text-md font-medium text-[#0297C7]" href="#">
              Forgot your password?
            </a>
          </div>

          <div className="flex flex-row justify-between m-4">
            <div>
              <hr />
            </div>
            <p className="text-md text-slate-700 ">or Login with Google</p>
            <div>
              <hr />
            </div>
          </div>
          <Button
            classname="border border-gray-400 w-full"
            textColor="text-black"
          >
            <img src={googleLogo} alt="Google Logo" className="h-6 px-2" />
            Login with Google
          </Button>
          <div className="flex flex-row m-4 justify-center">
            <p>
              Didn't have an account?{" "}
              <a className="text-[#0297C7] font-medium" href="./SignUpPage">
                Sign up
              </a>
            </p>
          </div>
        </form>
      </div>

      <div className="flex items-center justify-center">
        <img src={loginImg} alt="Login" className="min-h-screen" />
      </div>
    </div>
  );
};

export default LoginPage;
