document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('form-conversor');
  const resultadoSpan = document.getElementById('resultado-valor');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Captura dos valores
    const cotacao = parseFloat(document.getElementById('cotacao-dia').value);
    const valorEstrangeiro = parseFloat(document.getElementById('valor-venda').value);
    const nomeMoeda = document.getElementById('nome-moeda').value;

    // Cálculo: Valor em Reais = Valor na moeda * cotação
    const resultadoFinal = valorEstrangeiro * cotacao;

    // Formatação para moeda brasileira (R$)
    const valorFormatado = resultadoFinal.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    });

    // Exibição do resultado
    resultadoSpan.innerText = valorFormatado;

    // Opcional: Log no console para conferência
    console.log(`Conversão de ${nomeMoeda}: ${valorEstrangeiro} * ${cotacao} = ${resultadoFinal}`);
  });
});