async function Search(Word) {
    Word = Word.toLowerCase();

    Response = await fetch("https://lang.bloxxer.dev/api/getTranslation.js?t="+Date.now());
    Response = await Response.json();

    console.log(Response);

    Discovered = null;

    Response.forEach(element => {
        if (element.english_word.toLowerCase() == Word) {
            console.log("MATCH :D")
            Discovered = element.gibberish_word;
        }
    });

    console.log(Discovered);

    if (Discovered != null) {
        SearchResult.innerHTML = Discovered;
    } else {
        SearchResult.innerHTML = "That word hasn't been defined yet!";
        TranslateWord = Word;

        TranslateButton.removeAttribute("Hidden");
        TranslateInputBox.removeAttribute("Hidden");
    }
}

const SearchInputBox = document.getElementById("SearchInputBox");
const SearchButton = document.getElementById("SearchButton");
const SearchResult = document.getElementById("SearchResult");
const TranslateInputBox = document.getElementById("TranslateInputBox");
const TranslateButton = document.getElementById("TranslateButton");

TranslateWord = "";

SearchButton.addEventListener("click", event => {
    Search(SearchInputBox.value);
})

async function Add() {
    if (TranslateWord == "") {
        return
    }
    Response = await fetch("/api/addTranslation.js", {
        method: "POST",
        body: JSON.stringify({
            "english_word": TranslateWord,
            "gibberish_word": TranslateInputBox.value.toLowerCase(),
        }),
        headers: {
            "Content-type": "application/json; charset=UTF-8"
        }
    })

    Response = await Response.json();
    SearchResult.innerHTML = Response.error || "Added successfully";
    
    TranslateButton.setAttribute("Hidden", true);
    TranslateInputBox.setAttribute("Hidden", true);
}

TranslateButton.addEventListener("click", event => {
    Add();
})
