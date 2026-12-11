function functionCall() {
    // const newsFeedContents = 'ernofeed.xml';
    const newsFeedContents = 'http://localhost:5000';
    fetch(
        newsFeedContents
    )
        .then(response => response.json())

        // DOMparser is the interface which parses 
        // a string having XML 
        // and return XML document
            // .then(str => new window.DOMParser()
            //     .parseFromString(str, "text/json"))
        .then(data => {

            //Returns collection of child elements
            // of the matched selector.
            console.log(data[0]["items"]);
            const items = data[0]["items"];

            let htmlOutput = ``;
            /* The concatenation of htmlOutput 
               string is applied for each item 
               element of array. querySelector 
               fetches first element of the descendant */

            items.forEach(itemElement => {
                htmlOutput += `
                    <div>
                        <h3>                                               
                            <a href=
                            "${itemElement["link"]}" 
                                   target="_blank" rel="noopener">                                
                                 ${itemElement["title"]}
                                <button style=
                                "border-radius:8px;
                                background-color:rgb(32, 94, 170);
                                color:white;border:none">
                                     RSS
                                </button>
                            </a>                            
                        </h3>
                        <p>
                           ${itemElement["content"]}
                        <p>                        
                    </div>
                    `;
            });

            // Returns the htmlOutput string
            // in the HTML body element
            // Check whether your query returns null
            var input = 
                document.getElementById("RSSfeedID");
            if (input) {
                input.innerHTML = htmlOutput;
            }
            document.body.style.backgroundColor = "rgb(203, 245, 245)";
        });
}