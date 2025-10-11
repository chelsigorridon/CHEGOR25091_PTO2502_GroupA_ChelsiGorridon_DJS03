
/**
 * Header component displays the main title of the Podcast App.
 * 
 * This component serves as the top section of the application UI,
 * introducing the app's name and maintaining consistent styling.
 *
 * @component
 *
 * @example
 * return (
 *   <Header />
 * )
 */

 function Header () {
  return (
    <header className="App-header"
      style={{
        padding: "1rem",
        textAlign: "left",
        textSizeAdjust: "auto",
      }}
    >
      <h1>PODCAST APP</h1>
    </header>
  );
}
export default Header;