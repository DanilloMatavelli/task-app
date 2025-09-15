import { useState, useEffect } from "react";
import styles from "./Clock.module.css"

function Relogio() {
    const [horaAtual, setHoraAtual] = useState(new Date())

    // useEffect é usado para configurar um intervalo que atualiza a hora a cada segundo
    useEffect(() => {
        const intervalo = setInterval(() => {
            setHoraAtual(new Date());
        }, 1000);

        return () => clearInterval(intervalo)

        // O array vazio garante que o efeito seja executado apenas uma vez (quando o componente monta)
    }, []); 

    return (
        <div className={styles.relogioContainer}>
             <p className={styles.data}>{horaAtual.toLocaleDateString('pt-BR')}</p>   
            <p className={styles.hora}>{horaAtual.toLocaleTimeString('pt-BR')}</p>    
        </div>

    );
}

export default Relogio

