import { useState } from "react";
import CadastroPedido from "./CadastroPedido";
import VisualizarPedido from "./VisualizarPedido";

export type modelScreen = "homeScreen" | "registrationScreen" | "viewScreen" | "confirmed";

export type dataModel = {
    name: string
    product: string
    amount: string
    price: string
}

const TelaInicio = () => {
  const [screen, setScreen] = useState<modelScreen>("homeScreen");
  const [data, setData] = useState<dataModel | null>(null)

  return (
    <div>
      <div>
        {screen === "homeScreen" && (
          <div>
            <h1>Sistema de Pedidos</h1>
            <div>
              <button onClick={() => setScreen("registrationScreen")}>Fazer Pedido</button>
              <button onClick={() => setScreen("viewScreen")}>Visualizar pedido salvo</button>
            </div>
          </div>
        )}

        {screen === "registrationScreen" && (<CadastroPedido setScreen={setScreen} setData={setData}/>)}
        {screen === "viewScreen" && (<VisualizarPedido setScreen={setScreen} sendData={data}/>)}
        {screen === "confirmed" && (
            <div>
                <h1>Pedido realizado com sucesso!</h1>
                <div>
                    <button onClick={() => setScreen("viewScreen")}>Visualizar pedido</button>
                    <button onClick={() => setScreen("homeScreen")}>Voltar</button>
                </div>
            </div>
        )}

      </div>
    </div>
  );
};
export default TelaInicio;
