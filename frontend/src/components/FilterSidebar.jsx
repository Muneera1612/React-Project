import{useEffect, useState}from 'react';
function FilterSidebar({minPrice, maxPrice, onApply, onClear}){
    const[min, setMin]=useState(minPrice);
    const[max, setMax]=useState(maxPrice);
    const[error, setError]=useState('');
    useEffect(()=>{
        setMin(minPrice);
        setMax(maxPrice);
    }, [minPrice, maxPrice]);
    const handleApply=()=>{
        if(min !=='' && Number(min)<0){
            setError('Minimum price cannot be negative');
            return;
        }
        if(max!== ''&& Number(max)<0){
            setError('Maximum price cannot be negative');
            return;
        }
        if(min !== '' && max !== '' && Number(min)>Number(max)){
            setError('Minimum price cannot be greater than maximum price');
            return;
        }
        setError('');
            onApply(min, max);
    };
    const handleClear=()=>{
        setMin('');
        setMax('');
        setError('');
        onClear();
    };
    return(
        <aside className="filters" aria-label="Price filter">
            <h2 className="filters__title">Price (₹)</h2>
                <div className="filters__row">
                    <div className="field">
                        <label htmlFor="minPrice">Min</label>
                        <input 
                        id="minPrice"
                        type="number"
                        min="0"
                        placeholder="0"
                        value={min}
                        onChange={(event)=> setMin(event.target.value)}>
                        </input>
                    </div>
                    <div className="field">
                        <label  htmlFor="maxPrice">Max</label>
                        <input 
                        id="maxPrice"
                        type="number"
                        min="0"
                        placeholder="50000"
                        value={max}
                        onChange={(event)=>setMax(event.target.value)}></input>
                    </div>
                </div>
                {error && <p className="error-text">{error}</p>}
                <button type="button" className="btn btn-outline" onClick={handleApply}>Apply</button>
                <button type="button" className="btn btn-link" onClick={handleClear}>Clear filters</button>
            </aside>
        );
}
export default FilterSidebar;