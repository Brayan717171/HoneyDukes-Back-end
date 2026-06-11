use db_honey_dukes;

show tables;
desc tbl_produto;

insert into tbl_produto(
		nome,
        descricao,
        quantidade_estoque,
        imagem_url,
        unidade_produto,
        quantidade_sabores,
        id_tamanho,
        id_tipo_produto
						)values(
		"NOME TESTE",
        "DESCRIÇAO TESTE",
        "0",
        "IMAGEM TESTE",
        1,
        1,
        1,
        1
);

select * from tbl_produto;
