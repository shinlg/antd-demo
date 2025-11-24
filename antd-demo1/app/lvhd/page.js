

export default function Home() {

  return (
    <div className="bg-[#b6b7bc] w-[100%] h-screen flex justify-center">
        <div className="h-[58%] w-[62%] bg-white mt-[20px]">
            <div className="bg-[#800000] text-[#FFFFFF] text-[30px] font-bold flex items-center h-[39px] pl-[10px]">
                TETHYS
            </div>
            <div className="mt-[16px] ml-[16px]">
                <p className="">Log In</p>
                <p className="mt-[13px] mb-[13px]">Please enter your username and password. Forgot your password? Contact the analyst.</p>
            </div>
            <form className="border border-gray-300 w-[40%] h-[40%] ml-[16px] mt-[20px] pl-[16px] flex items-center">
                <div className="w-[100%]"> 
                <label for="username">Username:</label><br/>
                <input className="border border-gray-300 w-[80%] pl-[3px]" type="text" id="username" name="username"></input><br/>
                <label for="password">Password:</label><br/>
                <input className="border border-gray-300 w-[80%] pl-[3px] mt-[5px] mb-[5px]" type="password" id="password" name="password"></input><br/>               
                <input type="checkbox" id="checkbox" name="checkbox" value="checkbox"></input>
                <label for="checkbox">Keep me logged in</label>
                </div>
            </form>
            <button className="border border-gray-400 rounded-xs ml-[35%] mt-[20px] w-[65px] focus:bg-gray-100" type='submit'>Log In</button>
        </div>
    </div>
  );
}

