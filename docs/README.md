## API Reference

### Produtos

#### GET /produtos
- **Descrição da rota**: Obtem uma loista de produtos 
- **Reponse**: Array de produtos 

#### POST /produtos 
- **Descrição da rota**: Cria um novo produto
- **Body**: 
```
{
    "nomeProduto": "produtoExemplo",
    "precoProduto": 0.00
}
```
-**Response**: 
```
{
    "message": "produto cadastrado com sucesso"
}
```