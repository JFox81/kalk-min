# JavaScript методы - объяснение

## Методы, используемые в вашем коде:

### 1. `document.getElementById(id)` - строка 2 и 4
```js
const exp = document.getElementById("exp");
```
**Что делает:** Находит HTML элемент по его id и возвращает его.
**Пример:** `document.getElementById("exp")` находит элемент с `id="exp"`.

### 2. `addEventListener(type, handler)` - строка 8
```js
exp.addEventListener("input", () => { ... });
```
**Что делает:** Добавляет обработчик события к элементу.
**Параметры:**
- `"input"` - тип события (срабатывает при изменении поля ввода)
- `() => { ... }` - функция-обработчик (что делать при событии)

**Другие типы событий:**
- `"click"` - клик мышью
- `"keydown"` - нажатие клавиши
- `"change"` - изменение значения
- `"focus"` - фокус на элементе

### 3. `.trim()` - строка 10
```js
let value = exp.value.trim();
```
**Что делает:** Удаляет пробелы в начале и конце строки.
**Примеры:**
- `"  hello  ".trim()` → `"hello"`
- `"  2+3  ".trim()` → `"2+3"`

### 4. `.test()` - строка 20 (регулярное выражение)
```js
/^[0-9+\-*/().\s]+$/.test(value)
```
**Что делает:** Проверяет, соответствует ли строка регулярному выражению.
**Возвращает:** `true` или `false`
**Пример:**
- `/^[0-9]+$/.test("123")` → `true`
- `/^[0-9]+$/.test("abc")` → `false`

### 5. `eval()` - строка 22
```js
let calculated = eval(value);
```
**Что делает:** Выполняет JavaScript код из строки (ОПАСНО использовать!).
**Пример:** `eval("2+3")` → `5`

---

## Другие полезные методы JavaScript:

### Строковые методы:

#### `.length` - длина строки
```js
"hello".length  // → 5
```

#### `.toUpperCase()` / `.toLowerCase()` - регистр
```js
"Hello".toUpperCase()  // → "HELLO"
"Hello".toLowerCase()  // → "hello"
```

#### `.replace(pattern, replacement)` - замена
```js
"hello world".replace("world", "JS")  // → "hello JS"
"2+3".replace(/\s/g, "")  // → "2+3" (удаляет все пробелы)
```

#### `.includes(substring)` - проверка наличия
```js
"hello".includes("ell")  // → true
"hello".includes("xyz")  // → false
```

#### `.substring(start, end)` - извлечение подстроки
```js
"hello".substring(1, 4)  // → "ell"
```

#### `.split(separator)` - разделение на массив
```js
"a,b,c".split(",")  // → ["a", "b", "c"]
```

### Числовые методы:

#### `parseInt(string, radix)` - целое число
```js
parseInt("123")     // → 123
parseInt("3.14")    // → 3
parseInt("abc")     // → NaN
```

#### `parseFloat(string)` - дробное число
```js
parseFloat("3.14")  // → 3.14
parseFloat("123")   // → 123
```

#### `.toString(radix)` - число в строку
```js
(123).toString()    // → "123"
(10).toString(2)   // → "1010" (в двоичной системе)
```

#### `Math.round()`, `Math.floor()`, `Math.ceil()` - округление
```js
Math.round(3.7)    // → 4
Math.floor(3.7)    // → 3
Math.ceil(3.2)     // → 4
```

### Массивы:

#### `.push()`, `.pop()` - добавление/удаление в конце
```js
let arr = [1, 2];
arr.push(3)    // → [1, 2, 3]
arr.pop()      // → 3, массив → [1, 2]
```

#### `.shift()`, `.unshift()` - начало массива
```js
let arr = [1, 2, 3];
arr.shift()      // → 1, массив → [2, 3]
arr.unshift(0)   // → [0, 2, 3]
```

#### `.forEach()` - перебор элементов
```js
[1, 2, 3].forEach(num => console.log(num * 2))
// Выведет: 2, 4, 6
```

#### `.map()` - преобразование массива
```js
[1, 2, 3].map(x => x * 2)  // → [2, 4, 6]
```

#### `.filter()` - фильтрация
```js
[1, 2, 3, 4].filter(x => x > 2)  // → [3, 4]
```

### DOM методы (работа с HTML):

#### `.querySelector()` - поиск по CSS селектору
```js
document.querySelector("#exp")        // элемент с id="exp"
document.querySelector(".calculator") // элемент с class="calculator"
```

#### `.querySelectorAll()` - все совпадения
```js
document.querySelectorAll("input")  // все input элементы
```

#### `.innerHTML` - содержимое HTML
```js
element.innerHTML = "<strong>Привет</strong>"
```

#### `.textContent` - текстовое содержимое
```js
element.textContent = "Привет"  // безопаснее чем innerHTML
```

#### `.setAttribute()` / `.getAttribute()` - атрибуты
```js
element.setAttribute("class", "active")
element.getAttribute("id")  // → "exp"
```

---

## Примеры использования в контексте калькулятора:

```js
// Проверка пустой строки
if (value === "" || value.length === 0) { ... }

// Удаление всех пробелов
value.replace(/\s/g, "")

// Проверка на число
!isNaN(parseFloat(value))

// Округление результата до 2 знаков
Math.round(result * 100) / 100
// или
result.toFixed(2)  // → строка "3.14"
```


