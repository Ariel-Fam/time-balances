import { poppins } from "@/app/fonts/fonts";





function Header() {
    return ( 

        <div className=" flex flex-col items-center mt-10">
            <h1 className={`${poppins.className} text-4xl`} >Time Frame Breakdown</h1>
            <p className={`${poppins.className}`} >Select a duration</p>


            

        </div>
     );
}

export default Header;
