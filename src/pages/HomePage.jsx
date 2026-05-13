import { useState } from "react";
import Button from "../components/Elements/Button/Index";
import InputForm from "../components/Elements/Input/Index";

const HomePage = () => {
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="w-full max-w-xs">
        <h1 className="text-3xl font-bold mb-2 text-blue-600 ">Login</h1>
        <p className="font-medium text-slate-500 mb-6">
          Log in and get ready to play! Access your favorite sports, book
          venues, and enjoy the Super Sport Arena experience.
        </p>
        <form action="">
          <InputForm
            label="Username"
            name="username"
            type="text"
            placeholder="Username"
          />
          <InputForm
            label="Email"
            name="email"
            type="email"
            placeholder="Example@gmail.com"
          />
          <InputForm
            label="Password"
            name="password"
            type="password"
            placeholder="********"
          />
          <Button type="submit" classname="bg-blue-600 text-white w-full">
            Login
          </Button>
        </form>
      </div>
    </div>
  );
};

export default HomePage;
