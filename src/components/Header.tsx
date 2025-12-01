import { categories } from "../constants/categories";
import { themes } from "../constants/themes";
import Dropdown from "./Dropdown";
// import ThemeController from "./ThemeController"

type HeaderPropTypes = {
  currentTheme: string;
  currentCategory: string;
  handleThemeChange: (theme: string) => void;
  handleCategoryChange: (category: string) => void;
};

const Header = ({
  currentTheme,
  currentCategory,
  handleThemeChange,
  handleCategoryChange
}: HeaderPropTypes) => {
  return (
    <div className="fixed z-10">
      <Dropdown
        title="Theme"
        name="theme-dropdown"
        selectedItem={currentTheme}
        handleItemChange={handleThemeChange}
        items={themes}
      />
      <Dropdown
        title="Category"
        name="category-dropdown"
        selectedItem={currentCategory}
        handleItemChange={handleCategoryChange}
        items={categories}
      />
    </div>
  );
};

export default Header;
