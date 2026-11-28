# For cross-check

## ваше имя или GitHub-логин и имя или GitHub-логин напарника

Имя: Иванов Владислав, [github IvanovVlad](https://github.com/IvanovVlad)

## что делает приложение и какие задачи вы выполняли

В процессе решения задачи был разработан учебный проект, интернет-магазин "Bazaario". Проект был вдохновлён маркетплейсами, конкретно Amazon.

Бэкенд часть отсутствует, в качестве api были созданы json файлы product.json для объявления списка продуктов магазина, reviews.json для отзывов пользователей. Пользовательские данные (корзина, избранное) хранятся в localStorage под одним ключом `user`. Стек: TypeScript, Vite без фреймворка, Vitest, SCSS, ESLint, Prettier, Husky» (попутно рассказать что это и для чего).

Страницы приложения (можно показывать в процессе объяснения):

1. **Главная:** карусель с постерами и ряды товаров.
2. **Каталог:** поиск, фильтры по категории, цене и рейтингу, сортировка, пагинация.
3. **Страница товара:** отзывы и рекомендации.
4. **Корзина:** содержит выбранные товары, поле ввода промокода, кнопку заказа.
5. **Избранное:** добавить сердечком в каталоге и открыть страницу избранного.
6. **UI-kit** страница использовалась при разработке, превью компонентов.

Мои задачи на основе коммитов:

| Область                      | Что сделано                                                                                                                                                                              | Pull request                                          | Закрытые issue                                                                                                                                                                                                                                                                        |
| ---------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Инфраструктура               | CI workflow на GitHub Actions, таймауты для jobs, правки prettier                                                                                                                        | [#61](https://github.com/AlexJsNett/bazaario/pull/61) | нет                                                                                                                                                                                                                                                                                   |
| UI-kit: badge, rating, price | Компоненты `badge`, `price`, `rating`; переход на `DESIGN.md`; цена принимает число, скидка считается автоматически; опция `reviewsCount`; утилита `formatNumber`; описания в README     | [#63](https://github.com/AlexJsNett/bazaario/pull/63) | [#56](https://github.com/AlexJsNett/bazaario/issues/56) [UI] Badge, Rating and Price                                                                                                                                                                                                  |
| Роутер и layout              | Роутер на hash-навигации, базовый layout, вынос `goTo`, исправление удаления query-параметров, правки `AGENTS.md` и README                                                               | [#68](https://github.com/AlexJsNett/bazaario/pull/68) | [#29](https://github.com/AlexJsNett/bazaario/issues/29) [UI] Router and page skeletons                                                                                                                                                                                                |
| Данные                       | Mock API: `products.json`, картинки в webp, функция загрузки товаров                                                                                                                     | [#69](https://github.com/AlexJsNett/bazaario/pull/69) | [#30](https://github.com/AlexJsNett/bazaario/issues/30) [Logic] Data: Product type and 24+ products in 6+ categories                                                                                                                                                                  |
| Карточка товара              | UI-kit карточки товара и кнопка избранного                                                                                                                                               | [#73](https://github.com/AlexJsNett/bazaario/pull/73) | [#27](https://github.com/AlexJsNett/bazaario/issues/27) [UI] UI kit: ProductCard                                                                                                                                                                                                      |
| Корзина                      | Логика (`addToCart`, `changeQuantity`, `calculateTotal`, промокоды) с тестами; компоненты `cart`, `cart-item`, `cart-list`, `cart-summary`, `quantity-stepper`; страница корзины; отзывы | [#72](https://github.com/AlexJsNett/bazaario/pull/72) | [#31](https://github.com/AlexJsNett/bazaario/issues/31) [Logic] Cart: add, remove, change quantity<br>[#32](https://github.com/AlexJsNett/bazaario/issues/32) [Logic] Cart: calculateTotal with promo code<br>[#39](https://github.com/AlexJsNett/bazaario/issues/39) [UI] Page: Cart |
| Избранное                    | Страница избранного                                                                                                                                                                      | [#74](https://github.com/AlexJsNett/bazaario/pull/74) | [#40](https://github.com/AlexJsNett/bazaario/issues/40) [UI] Page: Favorites                                                                                                                                                                                                          |
| Главная                      | Карусель, постеры, ряды товаров, `getProductsByIds`                                                                                                                                      | [#81](https://github.com/AlexJsNett/bazaario/pull/81) | [#38](https://github.com/AlexJsNett/bazaario/issues/38) [UI] Page: Home (Amazon-like) (в PR написано `Close #38`)                                                                                                                                                                     |

## ссылку на деплой, общий репозиторий и доску задач

Деплой: https://alexjsnett.github.io/bazaario/#/about, общий репозиторий: https://github.com/AlexJsNett/bazaario, доска задач: https://github.com/users/AlexJsNett/projects/3

## ссылку на ваше интервью в роли кандидата

https://youtu.be/vekFP6lDw-w
