import {useState, UseEffect, useEffect} from 'react';

function Animais() {
    const [listaObjetos, setListaObjetos] = useState([]);

    const recuperaAnimais = async () => {
        fetch(`http://localhost:3002/animais`)
        .then(response => response.json())
        .then(data => setListaObjetos(data))
        .catch(err => console.log('Erro: ' + err))
    }

    useEffect(() => {
        recuperaAnimais();
    }, []);

    return (
        <>
            <div style={{padding: "20px"}}>
                <h1>Animais</h1>
                {listaObjetos.length === 0 && <h1>Nenhum animal cadastrado!</h1>}
                {listaObjetos.length > 0 && (
                    <div className='table-responsive'>
                        <table className='table'>
                            <thead>
                                <tr>
                                    <th scope='col' style={{textAlign: 'center'}}>
                                        Ações
                                    </th>
                                    <th scope='col'>Código</th>
                                    <th scope='col'>Tipo</th>
                                    <th scope='col'>Raça</th>
                                    <th scope='col'>Nome</th>
                                    <th scope='col'>Idade</th>
                                </tr>
                            </thead>
                            <tbody>
                                {listaObjetos.map(objeto => (
                                    <tr key={objeto.codigo}>
                                        <td align='center'>
                                            <button className='btn btn-info'>
                                                <i className='bi bi-pencil-square'></i>
                                            </button>
                                            <button className='btn btn-danger' title='Remover'>
                                                <i className='bi bi-trash'></i>
                                            </button>
                                        </td>
                                        <th scope='row'>{objeto.codigo}</th>
                                        <td>{objeto.tipo}</td>
                                        <td>{objeto.raca}</td>
                                        <td>{objeto.nome}</td>
                                        <td>{objeto.idade}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </>
    )
}

export default Animais;