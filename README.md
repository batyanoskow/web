# EcoCabins — лабораторні роботи з веб-технологій

Кожна лабораторна робота — окремий коміт з тегом `lab-1` … `lab-12`.
Зміни конкретної роботи видно в її коміті, або через порівняння тегів,
наприклад: `https://github.com/batyanoskow/web/compare/lab-1...lab-2`.

## Лабораторна робота 1 — Проста лендінг сторінка

- `frontend/index.html` — сторінка, зверстана семантичними тегами `header`, `nav`, `main`, `section`, `footer`.
- `frontend/styles/styles.scss` — стилі за шаблоном дизайну: шрифти Inter і Merriweather, палітра, розміри; іменування класів за BEM.
- `frontend/styles/styles.css` — скомпільований CSS з вендорними префіксами для Chrome, Safari та Edge.

Запуск: відкрити `frontend/index.html` у браузері (або через Live Server).

## Лабораторна робота 2 — Просунута лендінг сторінка

- Адаптивність від 320px до 2560px: контент обмежено центрованим контейнером 1200px, медіазапити на 900px, 700px і 420px (`_responsive.scss`).
- Хедер на малих екранах згортається в гамбургер-меню (`frontend/app.js`).
- Анімації (CSS transition): зміна фону кнопок, прозорість посилань меню, збільшення іконки «Watch the movie», поява фону хедера під час прокручування, перетворення гамбургера на хрестик, плавне випадання мобільного меню.
- SCSS розбито на логічні файли: `_variables`, `_base`, `_header`, `_hero`, `_materials`, `_innovative`, `_features`, `_footer`, `_responsive`.

## Лабораторна робота 3 — CRUD JS застосунок: View Page

- Секція каталогу в `frontend/index.html` (пункт меню «Models» веде до неї).
- `frontend/app.js` — дані будиночків у масиві, рендер через `map()` та `insertAdjacentHTML`.
- Пошук за назвою (`filter()`), сортування за назвою або ціною (`sort()`), підрахунок загальної ціни видимих будиночків (`reduce()`).
- Стилі каталогу в окремому файлі `_catalog.scss`.

## Лабораторна робота 4 — CRUD JS застосунок: Create/Edit

- Форми «Create a cabin» і «Edit cabin» поруч зі списком (`frontend/app.js`), кнопка «Edit» у кожного будиночка.
- Валідація HTML-атрибутами під формат даних: `required`, `minlength`/`maxlength` для назви й опису, `type="number"`, `min`, `max`, `step` для ціни.
- Якщо дані неправильні, JavaScript показує стилізоване модальне вікно з переліком помилок за кожним полем (бонус). Стилі вікна в `_modal.scss`.
- Оновлення та видалення через сервер у цій роботі не потрібні: зміни зберігаються в масиві на сторінці.

## Лабораторна робота 5 — CRUD JS застосунок: Backend

- REST API на Node.js + Express у папці `backend/`:
  - `GET /api/items` — список будиночків;
  - `POST /api/items` — створення;
  - `PUT /api/items/:id` — оновлення;
  - `DELETE /api/items/:id` — видалення.
  Дані перевіряються в `controllers/itemController.js`, зберігаються в `data/items.js`.
- `frontend/app.js` працює з API через `fetch()`; усі запити зібрано в об'єкті `api`.
- Сторінка `login.html` (`http://localhost:3000/login`): вхід адміністратора (`POST /api/auth/login`, облікові дані з `backend/.env`).
- Сторінка `admin.html` (`http://localhost:3000/admin`): створення, редагування та видалення будиночків. Головна сторінка показує каталог лише для перегляду.

Запуск:

```
cd backend
npm install
copy .env.example .env
npm start
```

Відкрити `http://localhost:3000` (або `frontend/index.html` через Live Server на порту 5500).

## Лабораторна робота 6 — React.js: Home page

- SPA на React + Vite: точка входу `frontend/react.html` → `frontend/src/main.jsx`. Файл `frontend/index.html` не змінювався, Vite спрямовує на React кореневий URL.
- Головна сторінка `src/pages/HomePage.jsx` зібрана з функціональних компонентів (один файл на компонент): `SiteHeader`, `SiteFooter`, `SiteLayout`, `HeroSection`, `MaterialsSection`, `InnovationSection`, `FeaturesSection`, `FeaturedItems`, `ItemCard`.
- Стилі: спільний SCSS лендінгу (`frontend/styles`) і стилі React-сторінок `src/styles/app.css`.
- Старі статичні сторінки та DOM-скрипт (`app.js`, `login.html`, `admin.html`) вилучено; бекенд віддає зібраний React-застосунок із `frontend/dist`.

Запуск:

```
cd frontend
npm install
npm run dev
```

Відкрити `http://localhost:5500`.

## Лабораторна робота 7 — React.js: сторінка Catalog

- Маршрутизація через `react-router-dom` (`HashRouter`, `Routes`, `Link`, `NavLink`) у `src/main.jsx` і `src/App.jsx`: головна `/#/` і каталог `/#/catalog`.
- Сторінка `src/pages/CatalogPage.jsx`: список будиночків рендериться через `array.map()`.
- Елементи інтерфейсу винесено в компоненти: `Button.jsx` (кнопки) і `SelectField.jsx` (випадний список сортування).
- Панель пошуку й фільтрів уже є на сторінці; вона запрацює в лабораторній 8.

## Лабораторна робота 8 — React.js: сторінка Item

- Сторінка товару `src/pages/ItemPage.jsx` (маршрут `/#/items/:id`), дані береться з контексту за `id` з `useParams()`.
- Товари зберігаються в контексті `src/context/ItemsContext.jsx` (`useState` + `useContext`).
- Головна: кнопка «View more cabins» показує більше будиночків (`useState`).
- Каталог: фільтри за мінімальною та максимальною ціною, пошук за назвою й описом, сортування; стан фільтрів у `useState`.
- «View more» у кожній картці веде на сторінку відповідного будиночка.

## Лабораторна робота 9 — React.js: підключення до REST API

- Усі HTTP-запити йдуть через axios і зібрані в папці `src/api/`: `client.js` (екземпляр axios) і `items.js` (`fetchItems`, `createItem`, `updateItem`, `deleteItem`).
- Каталог, головна та сторінка товару отримують будиночки з бекенду методом GET.
- Пошук і фільтри передаються як GET-параметри (`q`, `minPrice`, `maxPrice`, `sortBy`, `order`); фільтрування виконує `backend/controllers/itemController.js`.
- Поки відповіді немає, показується спінер `src/components/Loader.jsx`.
- Сторінка `src/pages/AdminPage.jsx` (`/#/admin`): створення, редагування та видалення через REST API. Доступ до неї обмежується в лабораторній 12.
- Локальні дані та контекст із лабораторної 8 вилучено, джерелом даних тепер є API.

Запуск обох серверів однією командою з кореня репозиторію:

```
npm install
npm install --prefix backend
npm install --prefix frontend
copy backend\.env.example backend\.env
npm run gaz
```

`npm run gaz` запускає Express API на `http://localhost:3000` і Vite на `http://localhost:5500` (запити `/api` проксуються на бекенд).

## Лабораторна робота 10 — React.js: Redux, сторінка кошика

- Redux розкладено по окремих файлах: дії `src/store/cartActions.js`, редуктор `src/store/cartReducer.js`, сховище `src/store/store.js`; `Provider` підключено в `src/main.jsx`.
- «Add to cart» на сторінці товару та в картках каталогу диспатчить дію `addToCart` у сховище.
- Сторінка `src/pages/CartPage.jsx` (`/#/cart`) бере всі товари зі сховища; зміна кількості та видалення реалізовані діями й редуктором.
- Дані зі сховища читаються хуком `useSelector`, дії відправляються через `useDispatch` (без `connect()`).
- У хедері іконка кошика з лічильником товарів.

## Лабораторна робота 11 (бонус) — React.js: Formik, Checkout і Success

- Сторінка оформлення `src/pages/CheckoutPage.jsx` (`/#/checkout`, кнопка «Continue to checkout» у кошику): форма Formik із 7 полів.
- Схема перевірки Yup: мінімальна довжина для імені, прізвища, адреси та міста; формат email; регулярні вирази для телефону (`/^\+?[0-9\s()-]{7,20}$/`, не текстове поле) і поштового індексу.
- Для кожного поля показується окрема причина помилки; повідомлення про помилку — окремий компонент `src/components/FormError.jsx`.
- Після успішного надсилання користувач переходить на `src/pages/SuccessPage.jsx` (`/#/success`), а кошик очищується дією `clearCart`.

## Лабораторна робота 12 (бонус) — React.js: сторінки реєстрації та входу

- Сторінки `src/pages/LoginPage.jsx` (`/#/login`) і `src/pages/RegisterPage.jsx` (`/#/register`) на спільному компоненті `src/components/AuthForm.jsx`.
- Без входу доступні лише ці дві сторінки. Решта маршрутів обгорнута в `src/components/ProtectedRoute.jsx`: він перевіряє значення в LocalStorage і, якщо воно порожнє чи недійсне, перенаправляє на `/login`. Під час завантаження сторінки значення додатково звіряється з сесією на сервері.
- Після входу або реєстрації email користувача зберігається в LocalStorage (`ecocabins_auth`). Якщо користувач уже увійшов, сторінки входу й реєстрації перенаправляють на головну.
- Кнопка «Log out» очищає LocalStorage і повертає на `/login`.
- Стан автентифікації — `src/context/AuthContext.jsx` (`useContext`), запити — `src/api/auth.js`.
- Бекенд (`backend/controllers/authController.js`): кінцеві точки `/api/auth/login`, `/register`, `/logout`, `/session`; паролі хешуються bcrypt і зберігаються в `backend/data/users.json` (файл не потрапляє в git); сесія — підписаний HttpOnly-cookie. Створювати, редагувати й видаляти будиночки (`/#/admin`) може лише адміністратор.

Запуск фінальної версії:

```
npm install
npm install --prefix backend
npm install --prefix frontend
copy backend\.env.example backend\.env
npm run gaz
```

У `backend/.env` задайте `TOKEN_SECRET` (щонайменше 32 випадкові символи) і за потреби `ADMIN_USERNAME` / `ADMIN_PASSWORD` (типово `admin` / `12345678`). Відкрийте `http://localhost:5500/#/login`.
