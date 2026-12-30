import type { modelScreen, dataModel} from "./TelaInicio";

type viewProperties = {
  setScreen: (setTela: modelScreen) => void;
  sendData: dataModel | null
};

const VisualizarPedido = ({ setScreen, sendData }: viewProperties) => {
  return (
    <div>
      <h1>Tela de Visualização do pedido</h1>

      {sendData ? (
        <div>
            <p>Nome do cliente: {sendData.name}</p>
            <p>Nome do produto: {sendData.product}</p>
            <p>Valor unitário: {sendData.price}</p>
            <p>Quantidade: {sendData.amount}</p>
        </div>
      ) : (
        <p>Sem Produto Salvo!</p>
      )}
      
      <div>
        <button onClick={() => setScreen("homeScreen")}>Voltar</button>
      </div>
    </div>
  );
};

export default VisualizarPedido;
