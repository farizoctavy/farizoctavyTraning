import loginImg from "../assets/img/loginImg.png";
import Button from "../components/Elements/Button/Index";
import InputForm from "../components/Elements/Input/Index";
import logoSIER from "../assets/img/logoSIER.png";
import googleLogo from "../assets/img/googleLogo.png";
import BackgroundLogin from "../assets/img/BackgroundLogin.png";

const SignUpPage = () => {
  return (
    <div
      className="flex bg-linear-to-bl min-h-screen"
      style={{
        backgroundImage: `url(${BackgroundLogin})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="flex flex-col p-4 min-h-screen items-center justify-center ml-24">
        <form action="">
          <h1 className="text-2xl font-bold text-black flex justify-center mb-4">
            Create Your Account
          </h1>
          <p className="text-md text-center text-slate-500 mb-6 flex justify-center items-center">
            Sign up today and experience a faster and more joyful way to book
            your favorite sports!
          </p>
          <InputForm
            label="Full Name"
            name="fullName"
            type="text"
            placeholder="Enter full name"
          />
          <div className="flex flex-row gap-4 w-full">
            <InputForm
              label="Phone Number"
              name="phone"
              type="text"
              placeholder="Enter phone number"
              className="w-full"
            />
            <InputForm
              label="Email"
              name="email"
              type="email"
              placeholder="Example@gmail.com"
              className="w-full"
            />
          </div>
          <InputForm
            label="Password"
            name="password"
            type="password"
            placeholder="At least 8 characters"
          />
          <InputForm
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            placeholder="At least 8 characters"
          />

          <Button classname="bg-[#0297C7] text-white w-full" type="submit">
            Sign Up
          </Button>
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
            textColor="text-slate-700"
          >
            <img src={googleLogo} alt="Google Logo" className="h-6 px-2" />
            Login with Google
          </Button>
          <div className="flex flex-row m-4 justify-center">
            <p>
              Already have an account?{" "}
              <a className="text-[#0297C7] font-medium" href="/LoginPage">
                Login
              </a>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};
export default SignUpPage;
