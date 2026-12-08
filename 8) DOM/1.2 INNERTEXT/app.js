let element = document.getElementById("demo");

        console.log("InnerText:", element.innerText);

        console.log("TextContent:", element.textContent);



// syntax:

// element.innerText;


// change value :

// element.innerText = "New Text";


// JavaScript DOM – innerText (Complete Notes)
// innerText is a DOM property in JavaScript used to get or set the visible text content of an HTML element.

// It is commonly used in DOM manipulation to read, update, and display webpage text.


// A. Syntax

// 1. Get text from an HTML element
// let result = document.getElementById("demo").innerText;

// console.log(result);


// 2. Set or change text
// document.getElementById("demo").innerText = "Hello JavaScript";


// B. Important properties of innerText

// 1. It is a DOM property, not a function.
// 2. It gets the visible text of an element.
// 3. It can change the text of an HTML element.
// 4. It returns text from child elements.
// 5. It generally ignores CSS-hidden text.
// 6. It does not return HTML tags.
// 7. It does not execute JavaScript code.
// 8. It considers CSS styling when retrieving text.
// 9. It can be used with headings, paragraphs, buttons, divs, spans, etc.
// 10. It can replace existing child elements when setting a new value.
// 11. It may trigger layout or rendering calculations when reading.
// 12. It returns a string.
   