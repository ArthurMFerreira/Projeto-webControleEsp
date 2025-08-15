import { onMessage, publicar, TOPICO_STATUS, TOPICO_COMANDO_LED } from "../services/mqttClient.js";

let ultimoStatus = "Desconhecido"
let ultimoEstadoLed = "Desconhecido"

//registrar função de escuta para o tópico de status
onMessage(TOPICO_STATUS, (message) => { 
    ultimoStatus = message;
    console.log(`Mensagem recebido no: ${TOPICO_STATUS}: ${ultimoStatus}`);
});
//registrar função de escuta para o tópico de comando do led
onMessage(TOPICO_COMANDO_LED, (message) => {
    ultimoEstadoLed = message;
    console.log(`Mensagem recebido no: ${TOPICO_COMANDO_LED}: ${ultimoEstadoLed}`);
});

class RotaLed {
    static lerStatus(req, res) {
        try {
            console.log(`Status: ${ultimoStatus}`);
            res.status(200).json({ 
                status: ultimoStatus,
            ultimoEstadoLed: ultimoEstadoLed
            });
            
        } catch (error) {
            console.error('Erro ao obter status:', error);
            res.status(500).json({ message: 'Erro ao obter status' });
            
        }
    }
    static enviaComando (req, res) {
        const { comando } = req.body;
        try {
            // piblicar o topico assicado
            piblicar(TOPICO_STATUS, comando);
            const estadoLed =comando =="LIGADO" ? "1" : "0";
            publicar(TOPICO_COMANDO_LED, estadoLed);
            console.log(`Comando enviado: ${comando}`);
            res.status(200).json({ message: `Comando ${comando} enviado com sucesso` });

            
        } catch (error) {
            res.status(500).json({ message: 'Erro ao enviar comando' });
            
        }
    }
}
export default RotaLed;