import { useState } from "react";
import usePosts from "../hooks/usePosts";

function GestorPosts() {
  const {
    posts,
    cargando,
    error,
    agregarPost,
    eliminarPost
  } = usePosts();

  const [titulo, setTitulo] = useState("");
  const [contenido, setContenido] = useState("");
  const [autor, setAutor] = useState("");
  const [busqueda, setBusqueda] = useState("");

  async function manejarEnvio(evento) {
    evento.preventDefault();

    if (titulo.trim() === "" || contenido.trim() === "") {
      alert("Debe completar el título y el contenido.");
      return;
    }

    if (titulo.length < 5) {
    alert("El título debe tener mínimo 5 caracteres.");
    return;
    }
    if (contenido.length < 10) {
    alert("El contenido debe tener mínimo 10 caracteres.");
    return;
}

    await agregarPost(titulo, contenido, autor);

    setTitulo("");
    setContenido("");
    setAutor("");
  }

  const postsFiltrados = posts.filter((post) =>
  post.title.toLowerCase().includes(busqueda.toLowerCase())
);

  if (cargando) {
    return (
      <section className="card">
        <p>Cargando publicaciones...</p>
      </section>
    );
  }

  return (
    <section className="card">
      <h2>Gestor de publicaciones</h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={manejarEnvio} className="formulario">
        <label htmlFor="titulo">Título:</label>
        <input
          id="titulo"
          type="text"
          value={titulo}
          onChange={(e) => setTitulo(e.target.value)}
          placeholder="Ingrese el título"
        />
        <label htmlFor="autor">Autor:</label>
        <input
        id="autor"
        type="text"
        value={autor}
        onChange={(e) => setAutor(e.target.value)}
        placeholder="Ingrese el nombre del autor"
        />

        <label htmlFor="contenido">Contenido:</label>
        <textarea
          id="contenido"
          value={contenido}
          onChange={(e) => setContenido(e.target.value)}
          placeholder="Ingrese el contenido"
          rows="4"
        />

        <button type="submit">Crear publicación</button>
      </form>

      <hr />

        <div style={{ marginBottom: "20px" }}>
        <label htmlFor="buscador">Buscar publicación por título:</label>
        <input
            id="buscador"
            type="text"
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Escribe para buscar..."
        />
        </div>


      <h3>Publicaciones registradas</h3>
      <p>Total de publicaciones: {posts.length}</p>

      {postsFiltrados.length === 0 ? (
        <p>No existen publicaciones.</p>
      ) : (
        <div className="lista-posts">
          {postsFiltrados.map((post) => (
            <article className="post" key={post.id}>
              <h4>{post.title}</h4>
            <p><strong>Por:</strong> {post.autor || "Autor Anónimo"}</p>
              <p>{post.body}</p>

              <button
                className="btn-eliminar"
                onClick={() => {
                    const confirmar = confirm("¿Está seguro que desea eliminar esta publicación?");
                    if (confirmar) {
                        eliminarPost(post.id);
                    }
                }}
              >
                Eliminar
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default GestorPosts;
