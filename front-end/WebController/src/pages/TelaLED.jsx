import React , {useState}from 'react';
import { enderecoServidor } from '../../../utils';
import { useEffect } from 'react';


export default function TelaLED() {
    const [statusLed, setStatusLed] = useState("Desconhecido");

    const buscarstatus = async () => {
        try {
    const resposta = await fetch(` ${enderecoServidor}/api/status`);
     const dados = await resposta.json();
    setStatusLed(dados.status);

        } catch (error) {
            console.log('Erro ao buscar status:', error);
            
        }
    }

    const enviaComando = async (comando) => {
        try {
            const resposta = await fetch(`${enderecoServidor}/api/comando`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ comando }),
            });
            const dados = await resposta.json();
            console.log('Comando enviado:', dados.message);
            buscarstatus();
        }
        catch (error) {
            console.error('Erro ao enviar comando:', error);
            
        }
    }

    useEffect(() => {
        buscarstatus();
        const intervalo = setInterval(buscarstatus, 5000);
        return () => clearInterval(intervalo);
    })
    return (
        <div className="flex flex-col items-center justify-center bg-gray-100 p-6">
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Status do LED</h1>
            <div>
                <p className='bg-gray-400'>Starus Atual:<span className='font-bold'>{statusLed}</span></p>
            </div>
            <div className='flex gap-4'>
                <button onClick={() => enviaComando('LIGADO')} className='px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-semiboldrunded-lg transition'>Liga</button>
                <button onClick={() => enviaComando('DESLIGADO')} className='px-6 py-3 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-lg transition'>Desliga</button>
            </div>
        </div>
    )
}
