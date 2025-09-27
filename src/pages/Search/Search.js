import { useState } from "react";

function Search() {
    const [inputValue, setInputValue] = useState("");
    // state untuk h1
    const [title, setTitle] = useState("Test");

    // fungsi ketika tombol diklik
    const handleSubmit = () => {
        setTitle(inputValue); // ubah nilai h1 sesuai input
    };

    return (

        <div>
            <div>
                <input
                    type="text"
                    id="textInput"
                    placeholder="Search"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                />
            </div>

            <div>
                <input type="submit" 
                value="submit"onClick={handleSubmit} />
            </div>
            <div>
                <h1 id="title">{title}</h1>
            </div>


        </div>
    )


}
export default Search;