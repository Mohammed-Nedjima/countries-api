import ModeToggle from "./ModeToggle";
const Header = () => {
  return (
    <header className="bg-card py-4 shadow-lg dark:bg-card dark:text-card-foreground">
      <div className="flex items-center justify-between custom-container">
        <h1 className="text-2xl font-bold">Where in the world?</h1>
        <ModeToggle />
      </div>
    </header>
  );
};

export default Header;
