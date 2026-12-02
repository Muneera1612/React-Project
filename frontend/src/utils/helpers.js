export const formatPrice = (amount)=> 
    new Intl.NumberFormat('en-IN',{
        style:'currency',
        currency:'INR',
        maximumFractionDigits:0,
    }).format(amount);

    export const truncate = (text = '', maxLength=150)=>
        text.length > maxLength ? `${text.slice(0,maxLength).trimEnd()}...`:text;