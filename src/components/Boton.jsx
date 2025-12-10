const Boton = () => {
    const handleClick = () => {
        alert('¡Botón clickeado!');
    }
    return (
        <button onClick={handleClick}>Haz clic aquí</button>
    );
}

export default Boton;