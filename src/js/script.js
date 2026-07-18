const ctaBtn = document.getElementById('cta-inscrever');

ctaBtn.addEventListener('click', () => {
  const secaoInscricao = document.getElementById('inscricao');
  secaoInscricao.scrollIntoView({ behavior: 'smooth' });

  const nomeInput = document.getElementById('nome');
  setTimeout(() => nomeInput.focus(), 400);
});


const cepInput = document.getElementById('cep');
const cepStatus = document.getElementById('cep-status');
const enderecoInput = document.getElementById('endereco');
const cidadeInput = document.getElementById('cidade');
const estadoInput = document.getElementById('estado');

function apenasNumeros(valor) {
  return valor.replace(/\D/g, '');
}

cepInput.addEventListener('input', () => {
  const numeros = apenasNumeros(cepInput.value).slice(0, 8);
  cepInput.value = numeros.length > 5
    ? `${numeros.slice(0, 5)}-${numeros.slice(5)}`
    : numeros;
});

cepInput.addEventListener('blur', buscarCep);
cepInput.addEventListener('keydown', (evento) => {
  if (evento.key === 'Enter') {
    evento.preventDefault();
    buscarCep();
  }
});

async function buscarCep() {
  const cep = apenasNumeros(cepInput.value);

  if (cep.length !== 8) {
    return;
  }

  cepStatus.textContent = 'Buscando endereço...';
  cepStatus.className = 'field-hint';

  try {
    const resposta = await fetch(`https://viacep.com.br/ws/${cep}/json/`);

    if (!resposta.ok) {
      throw new Error('Falha na requisição à API ViaCEP');
    }

    const dados = await resposta.json();

    if (dados.erro) {
      cepStatus.textContent = 'CEP não encontrado.';
      cepStatus.className = 'field-hint is-error';
      enderecoInput.value = '';
      cidadeInput.value = '';
      estadoInput.value = '';
      return;
    }

    enderecoInput.value = `${dados.logradouro || ''}${dados.bairro ? ' — ' + dados.bairro : ''}`;
    cidadeInput.value = dados.localidade || '';
    estadoInput.value = dados.uf || '';

    cepStatus.textContent = 'Endereço encontrado.';
    cepStatus.className = 'field-hint is-ok';
  } catch (erro) {
    console.error(erro);
    cepStatus.textContent = 'Não foi possível buscar o CEP agora. Preencha manualmente, se preferir.';
    cepStatus.className = 'field-hint is-error';
  }
}

const form = document.getElementById('form-inscricao');
const feedback = document.getElementById('form-feedback');

form.addEventListener('submit', (evento) => {
  evento.preventDefault();

  const nome = document.getElementById('nome').value.trim();
  const email = document.getElementById('email').value.trim();

  if (!nome || !email) {
    feedback.textContent = 'Preencha nome e e-mail para revelar sua inscrição.';
    feedback.className = 'form-feedback is-error';
    return;
  }

  feedback.textContent = `Inscrição revelada, ${nome.split(' ')[0]}! Em breve você recebe os detalhes da turma em ${email}.`;
  feedback.className = 'form-feedback is-ok';

  form.reset();
  cepStatus.textContent = '';
});