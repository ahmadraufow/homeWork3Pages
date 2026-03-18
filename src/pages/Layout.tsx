
import { Link, Outlet } from "react-router-dom";

const Layout = () => {


  return (
    <>

  
<div className="flex max-w-6xl m-auto justify-center  gap-5 font-bold text-3xl ">
<Link to="/Zustand">
<p>Zustand</p>
</Link>
<Link to="/jatoi">
<p>Jatoi</p>
</Link>
<Link to="/redux">
<p>Redux</p>
</Link>
</div>



      <main>
        <Outlet />
      </main>

    </>
  );
};

export default Layout;
