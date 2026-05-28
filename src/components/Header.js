
function Header() {
  return (
    <header id="header">
      <div className="container">
        {/* <img src={Logo} alt="logo" class="logo" /> */}
        <div className="logo--style" >
          <span>FLY</span>
          <span>Ticket</span>
        </div>
        <div className="flex items-center">
          <a className="text-white min-w-[50px] font-medium" href="/">
            Home
          </a>
          <button className="log-btn btn">Login</button>
        </div>
      </div>
    </header>
  );
}
export default Header;
