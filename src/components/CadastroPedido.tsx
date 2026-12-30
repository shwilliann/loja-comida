import { useState } from "react";
import type { modelScreen, dataModel } from "./TelaInicio";
 
type propertyRegistration = {
  setScreen: (setScreen: modelScreen) => void;
  setData: (data: dataModel) => void;
};

const CadastroPedido = ({ setScreen, setData }: propertyRegistration) => {
  const [name, setName] = useState("null");
  const [productName, setProductName] = useState("null");
  const [amount, setAmount] = useState("null");
  const [price, setPrice] = useState("null");

  const functionTosave = () => {
    salvar()
    setScreen("confirmed")
  }

  const salvar = () => {
    setData({
      name: name,
      product: productName,
      amount: amount,
      price: price,
    });
  };

  return (
    <div>
      <h1>Cadastro</h1>
      <div>
        <label htmlFor="formNome">Nome do cliente:</label>
        <input
          type="text"
          name="nome"
          id="formNome"
          placeholder="Digite o seu nome"
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="formNomeProd">Nome do produto:</label>
        <input
          type="text"
          name="nomeProduto"
          id="formNomeProd"
          placeholder="Digite o nome do produto"
          onChange={(e) => setProductName(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="formQuant">Quantidade:</label>
        <input
          type="text"
          name="quantidade"
          id="formQuant"
          placeholder="Digite a quantidade"
          onChange={(e) => setAmount(e.target.value)}
        />
      </div>
      <div>
        <label htmlFor="formPreco">Valor unitário:</label>
        <input
          type="text"
          name="preco"
          id="formPreco"
          placeholder="Digite o valor unitário"
          onChange={(e) => setPrice(e.target.value)}
        />
      </div>

      <div>
        <button onClick={functionTosave}>Finalizar Pedido</button>
        <button onClick={() => setScreen("homeScreen")}>Voltar</button>
      </div>
    </div>
  );
};

export default CadastroPedido;
