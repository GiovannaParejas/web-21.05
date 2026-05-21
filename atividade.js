const alunos = [
    {
        nome: 'Ana',
        idade: 20,
        curso: 'Engenaria de Software',
        nota: 8.5
    },
        {
        nome: 'julia',
        idade: 20,
        curso: 'Engenaria de Software',
        nota: 8.5
    },
        {
        nome: 'beatriz',
        idade: 20,
        curso: 'Engenaria de Software',
        nota: 8.5
    },
        {
        nome: 'chevte',
        idade: 20,
        curso: 'Engenaria de Software',
        nota: 8.5
    },

];

const listaAlunos = document.getElementById('lista-alunos');

alunos.forEach((aluno) => {
    const situacao = aluno.nota >= 7 ? 'aprovado' : 'Revisar conteúdo';

    listaAlunos.innerHTML += `
        <div class='card'>
            <h2>${aluno.nome}</h2>
            <p><strong>Idade: ${aluno.idade}</strong></p>
            <p><strong>Curso: ${aluno.curso}</strong></p>
            <p><strong>nota: ${aluno.nota}</strong></p>
            <p><strong>Situação: ${situacao}</strong></p>
        </div>
    
    `;
})