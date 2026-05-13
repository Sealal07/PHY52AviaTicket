import React, {useState, useEffect} from "react";
import styles from './Search.module.css';

function Search({ placeholder, onSelect }){
    const [inputValue, setInputValue] = useState('');
    const [citis, setCitis] = useState([]);
    
    useEffect(()=>{
        const fetchCitis = async () => {
            if (inputValue.length > 1){
                let apiUrl = `http://autocomplete.travelpayouts.com/places2?term=${inputValue}&locale=ru&types[]=city`;
                const response = await fetch(apiUrl);
                if (response.ok) {
                    const data = await response.json();
                    setCitis(data);
                }
               
              }
            else if (inputValue.length <= 1){
                setCitis([]);
            }
        }
        fetchCitis();
    }, [inputValue]);

    const handleSelect = (cityCode, cityName) =>{
        setCitis([]);
        setInputValue(cityName);
        onSelect(cityCode); // передаем код родителю
    };

    return (
        <div className={styles.container}>
                <input 
                    type="text"
                    className={styles.input} 
                    placeholder={placeholder}
                    onChange={(e)=>{
                       setInputValue(e.target.value); 
                    }}
                />
                <ul>
                {inputValue.length > 1 && (
                    citis.map((city) => (
                        <li
                            key={city.code}
                            onClick={()=>handleSelect(city.code, city.name)}
                        >
                            <span>{city.name}</span>
                            <span>{city.code}</span>
                        </li>
                    ))
                )}
                </ul>
            </div>
    );
}
export default Search;