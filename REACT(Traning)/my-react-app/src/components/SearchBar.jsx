import { useState } from "react";

function SearchBar({ searchContact }) {

    const [search, setSearch] = useState("");

    const handleChange = (e) => {

        const value = e.target.value;

        setSearch(value);

        searchContact(value);

    };

    return (

        <div className="search-box">

            <h2>Search Contact</h2>

            <input
                type="text"
                placeholder="🔍 Search Contact..."
                value={search}
                onChange={handleChange}
            />

        </div>

    );

}

export default SearchBar;