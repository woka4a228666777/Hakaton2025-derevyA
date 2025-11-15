import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Компонент для сброса позиции скролла при смене маршрута
 * Устанавливает скролл в начало страницы при каждом изменении пути
 */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Прокручиваем страницу в начало при каждом изменении пути
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;