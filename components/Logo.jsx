import Image from "next/image";




function Logo() {
    return ( 
    <div className="flex flex-col items-center mt-10 ">

        <Image
        src="/space_pointer.png"
        height={400}
        width={400}
        quality={99}
        alt="img"
        
    
        />

    </div> 
    );
}

export default Logo;