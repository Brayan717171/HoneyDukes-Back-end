create database db_honey_dukes;
use db_honey_dukes;

create table tbl_tipo_produto (
    id int auto_increment primary key,
    tipo varchar(50) not null
);

create table tbl_categoria (
    id int auto_increment primary key,
    nome varchar(150) not null,
    descricao text
);

create table tbl_tamanho (
    id int auto_increment primary key,
    tamanho varchar(10),
    medida varchar(20),
    preco decimal(7,2)
);

create table tbl_sabor (
    id int auto_increment primary key,
    nome varchar(50)
);

create table tbl_ingredientes (
    id int auto_increment primary key,
    nome varchar(25),
    descricao text,
    alerta_alergenico varchar(70)
);

create table tbl_admin (
    id int auto_increment primary key,
    nome varchar(150),
    email varchar(255),
    senha varchar(255),
    data_cadastro datetime
);

create table tbl_produto (
    id int auto_increment primary key,
    nome varchar(150),
    descricao text,
    quantidade_estoque int,
    imagem_url varchar(255),
    unidade_produto int,
    quantidade_sabores int,

    id_tamanho int not null,
    id_tipo_produto int not null,

    foreign key (id_tamanho)
        references tbl_tamanho(id),

    foreign key (id_tipo_produto)
        references tbl_tipo_produto(id)
);

create table tbl_produto_categoria (
    id int auto_increment primary key,

    id_produto int not null,
    id_categoria int not null,

    foreign key (id_produto)
        references tbl_produto(id),

    foreign key (id_categoria)
        references tbl_categoria(id)
);

create table tbl_produto_sabor (
    id int auto_increment primary key,

    id_sabor int not null,
    id_produto int not null,

    foreign key (id_sabor)
        references tbl_sabor(id),

    foreign key (id_produto)
        references tbl_produto(id)
);

create table tbl_produto_ingredientes (
    id int auto_increment primary key,

    id_produto int not null,
    id_ingredientes int not null,

    foreign key (id_produto)
        references tbl_produto(id),

    foreign key (id_ingredientes)
        references tbl_ingredientes(id)
);

create table tbl_admin_produto (
    id int auto_increment primary key,

    id_produto int not null,
    id_admin int not null,

    foreign key (id_produto)
        references tbl_produto(id),

    foreign key (id_admin)
        references tbl_admin(id)
);

show tables;
