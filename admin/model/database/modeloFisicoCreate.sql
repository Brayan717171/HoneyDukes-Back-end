create database db_honey_dukes;
use db_honey_dukes;

 
create table tbl_tipo_produto (
    id int not null auto_increment primary key,
    tipo varchar(50) not null
);

create table tbl_categoria (
    id int not null auto_increment primary key,
    nome varchar(150) not null,
    descricao text
);

create table tbl_tamanho (
    id int not null auto_increment primary key,
    tamanho varchar(10) not null,
    medida varchar(20) not null,
    preco decimal(7,2)
);

create table tbl_sabor (
    id int not null auto_increment primary key,
    nome varchar(50)
);


create table tbl_admin (
    id int not null auto_increment primary key,
    nome varchar(150),
    email varchar(255),
    senha varchar(255),
    data_cadastro datetime
);

create table tbl_produto (
    id int not null auto_increment primary key,
    nome varchar(150) not null,
    descricao text,
    quantidade_estoque int not null,
    imagem_url varchar(255) not null,
    unidade_produto int not null,
    quantidade_sabores int not null,

    id_tamanho int not null,
    id_tipo_produto int not null,

    foreign key (id_tamanho)
        references tbl_tamanho(id),

    foreign key (id_tipo_produto)
        references tbl_tipo_produto(id)
);

create table tbl_produto_categoria (
    id int not null auto_increment primary key,

    id_produto int not null,
    id_categoria int not null,

    foreign key (id_produto)
        references tbl_produto(id),

    foreign key (id_categoria)
        references tbl_categoria(id)
);

create table tbl_produto_sabor (
    id int not null auto_increment primary key,

    id_sabor int not null,
    id_produto int not null,

    foreign key (id_sabor)
        references tbl_sabor(id),

    foreign key (id_produto)
        references tbl_produto(id)
);



-- =========================
-- tbl_tipo_produto
-- =========================
insert into tbl_tipo_produto (id, tipo) values
(1, 'doce'),
(2, 'chocolate'),
(3, 'bebida'),
(4, 'bala');

-- =========================
-- tbl_categoria
-- =========================
insert into tbl_categoria (id, nome, descricao) values
(1, 'chocolates', 'produtos à base de chocolate'),
(2, 'balas', 'balas, confeitos e doces mastigáveis'),
(3, 'bebidas', 'bebidas mágicas e temáticas'),
(4, 'produtos mágicos', 'produtos com identidade mágica da loja'),
(5, 'edição limitada', 'produtos especiais ou sazonais');

-- =========================
-- tbl_tamanho
-- =========================
insert into tbl_tamanho (id, tamanho, medida, preco) values
(1, 'p', '50g', 8.90),
(2, 'm', '100g', 14.50),
(3, 'g', '200g', 24.90),
(4, 'un', '1 un', 6.50),
(5, 'garrafa', '500 ml', 6.90);

-- =========================
-- tbl_sabor
-- =========================
insert into tbl_sabor (id, nome) values
(1, 'morango'),
(2, 'limão'),
(3, 'caramelo'),
(4, 'chocolate'),
(5, 'baunilha'),
(6, 'abóbora'),
(7, 'tutti-frutti'),
(8, 'menta');


-- =========================
-- tbl_admin
-- =========================
insert into tbl_admin (id, nome, email, senha, data_cadastro) values
(1, 'admin principal', 'admin@honeydukes.com', '123456', '2026-06-01 09:00:00');


UPDATE tbl_admin 
SET email = 'honetDukes@gmail.com', 
    senha = 'honeyDukes123' 
WHERE id = 1;
-- =========================
-- tbl_produto
-- =========================
insert into tbl_produto (
    id,
    nome,
    descricao,
    quantidade_estoque,
    imagem_url,
    unidade_produto,
    quantidade_sabores,
    id_tamanho,
    id_tipo_produto
) values
(1, 'feijõezinhos de todos os sabores', 'caixa com feijõezinhos de sabores variados e imprevisíveis.', 120, 'https://exemplo.com/imagens/feijoezinhos.jpg', 1, 4, 2, 4),
(2, 'sapo de chocolate', 'clássico doce mágico em formato de sapo de chocolate.', 80, 'https://exemplo.com/imagens/sapo_chocolate.jpg', 1, 1, 4, 2),
(3, 'fizzing whizzbees', 'doce efervescente com sensação borbulhante.', 60, 'https://exemplo.com/imagens/fizzing_whizzbees.jpg', 1, 2, 1, 1),
(4, 'bala explosiva', 'bala cítrica com toque intenso e surpreendente.', 45, 'https://exemplo.com/imagens/bala_explosiva.jpg', 1, 3, 1, 4),
(5, 'suco de abóbora', 'bebida temática sabor abóbora, muito popular no mundo bruxo.', 35, 'https://exemplo.com/imagens/suco_abobora.jpg', 1, 1, 5, 3),
(6, 'chiclete de menta encantado', 'chiclete refrescante com sabor duradouro de menta.', 70, 'https://exemplo.com/imagens/chiclete_menta.jpg', 1, 1, 4, 1);

-- =========================
-- tbl_produto_categoria
-- =========================
insert into tbl_produto_categoria (id, id_produto, id_categoria) values
(1, 1, 2),
(2, 1, 4),
(3, 2, 1),
(4, 2, 4),
(5, 3, 2),
(6, 3, 4),
(7, 4, 2),
(8, 4, 5),
(9, 5, 3),
(10, 5, 4),
(11, 6, 2),
(12, 6, 4);

-- =========================
-- tbl_produto_sabor
-- =========================
insert into tbl_produto_sabor (id, id_sabor, id_produto) values
(1, 1, 1),
(2, 2, 1),
(3, 3, 1),
(4, 7, 1),
(5, 4, 2),
(6, 3, 3),
(7, 5, 3),
(8, 1, 4),
(9, 2, 4),
(10, 8, 4),
(11, 6, 5),
(12, 8, 6);



-- =====================================================
-- produtos e suas categorias

select
    tbl_produto.id,
    tbl_produto.nome,
    tbl_categoria.nome as nome_categoria,
    tbl_categoria.descricao as descricao_categoria
from tbl_produto
inner join tbl_produto_categoria
    on tbl_produto.id = tbl_produto_categoria.id_produto
inner join tbl_categoria
    on tbl_produto_categoria.id_categoria = tbl_categoria.id
order by tbl_produto.nome, tbl_categoria.nome;

-- =====================================================
-- produtos e seus sabores

select
    tbl_produto.id,
    tbl_produto.nome,
    tbl_sabor.nome as nome_sabor
from tbl_produto
inner join tbl_produto_sabor
    on tbl_produto.id = tbl_produto_sabor.id_produto
inner join tbl_sabor
    on tbl_produto_sabor.id_sabor = tbl_sabor.id
order by tbl_produto.nome, tbl_sabor.nome;


-- =====================================================
-- visão completa do produto com tipo e tamanho

select
    tbl_produto.id as id_produto,
    tbl_produto.nome as nome_produto,
    tbl_produto.descricao as descricao_produto,
    tbl_produto.quantidade_estoque,
    tbl_produto.imagem_url,
    tbl_produto.unidade_produto,
    tbl_produto.quantidade_sabores,
    tbl_tipo_produto.tipo as tipo_produto,
    tbl_tamanho.tamanho,
    tbl_tamanho.medida,
    tbl_tamanho.preco
from tbl_produto
inner join tbl_tipo_produto
    on tbl_produto.id_tipo_produto = tbl_tipo_produto.id
inner join tbl_tamanho
    on tbl_produto.id_tamanho = tbl_tamanho.id
order by tbl_produto.id;

-- =====================================================
-- produtos com estoque baixo

select
    tbl_produto.id,
    tbl_produto.nome,
    tbl_produto.quantidade_estoque
from tbl_produto
where tbl_produto.quantidade_estoque < 50
order by tbl_produto.quantidade_estoque asc;


-- =====================================================
-- filtrar produtos por categoria

select
    tbl_produto.id,
    tbl_produto.nome,
    tbl_categoria.nome as categoria
from tbl_produto
inner join tbl_produto_categoria
    on tbl_produto.id = tbl_produto_categoria.id_produto
inner join tbl_categoria
    on tbl_produto_categoria.id_categoria = tbl_categoria.id
where tbl_categoria.nome = 'chocolates';

-- =====================================================
-- filtrar produtos por tipo

select
    tbl_produto.id,
    tbl_produto.nome,
    tbl_tipo_produto.tipo
from tbl_produto
inner join tbl_tipo_produto
    on tbl_produto.id_tipo_produto = tbl_tipo_produto.id
where tbl_tipo_produto.tipo = 'chocolate';

-- =====================================================
-- filtrar produtos por sabor

select
    tbl_produto.id,
    tbl_produto.nome,
    tbl_sabor.nome as sabor
from tbl_produto
inner join tbl_produto_sabor
    on tbl_produto.id = tbl_produto_sabor.id_produto
inner join tbl_sabor
    on tbl_produto_sabor.id_sabor = tbl_sabor.id
where tbl_sabor.nome = 'morango';

-- =====================================================
-- filtrar produtos por faixa de preço

select
    tbl_produto.id,
    tbl_produto.nome,
    tbl_tamanho.preco
from tbl_produto
inner join tbl_tamanho
    on tbl_produto.id_tamanho = tbl_tamanho.id
where tbl_tamanho.preco between 10 and 20;

-- =====================================================
-- filtrar produtos por tamanho

select
    tbl_produto.id,
    tbl_produto.nome,
    tbl_tamanho.tamanho,
    tbl_tamanho.medida
from tbl_produto
inner join tbl_tamanho
    on tbl_produto.id_tamanho = tbl_tamanho.id
where tbl_tamanho.tamanho = 'p';

-- =====================================================
-- filtrar produtos em estoque

select
    id,
    nome,
    quantidade_estoque
from tbl_produto
where quantidade_estoque > 0;

-- =====================================================
-- filtrar produtos esgotados

select
    id,
    nome
from tbl_produto
where quantidade_estoque = 0;

-- =====================================================
-- filtrar produtos com mais de um sabor

select
    id,
    nome,
    quantidade_sabores
from tbl_produto
where quantidade_sabores > 1;

-- =====================================================
-- filtrar por produtos mais caros

select
    tbl_produto.id,
    tbl_produto.nome,
    tbl_tamanho.preco
from tbl_produto
inner join tbl_tamanho
    on tbl_produto.id_tamanho = tbl_tamanho.id
order by tbl_tamanho.preco desc;

DELIMITER $$

CREATE TRIGGER trg_before_delete_produto
BEFORE DELETE ON tbl_produto
FOR EACH ROW
BEGIN
    -- Remove os registros na tabela de junção produto_categoria
    DELETE FROM tbl_produto_categoria
    WHERE id_produto = OLD.id;

    -- Remove os registros na tabela de junção produto_sabor
    DELETE FROM tbl_produto_sabor
    WHERE id_produto = OLD.id;
END$$


DELIMITER ;
DELETE FROM tbl_produto WHERE id = 1;

select * from tbl_produto where id= 1;