import { useState } from 'react';
import './App.css';

// Pega aquí tu carta de 2769 caracteres. 
// Los saltos de línea que dejes aquí se convertirán en párrafos automáticamente.
const cartaCompleta = `Hola Yadira, antes que nada espero te encuentres bien.
Quiero empezar agradeciéndote el gesto de la pagina y la carta; te quedo muy bien y me alegra que estés practicando este tema de crear las paginas y publicarlas.

Bueno, escribo esto por que desde un inicio me sentía con la necesidad de hacerlo, ya que las cosas no quedaron muy claras.
Empezando desde el punto del por que no te escribí si te dije que iba a pensar las cosas, la razón principal por que eso no paso fue que desde la despedida de ese ultimo dia que nos vimos yo lo sentí como una ruptura,
por que el hecho de que me insultaras diciéndome que me fuera a la mierda y que era un cobarde cruzo una linea de respeto en la relación donde parte un punto de ruptura.
Y no lo digo por que me quiera hacer el ofendido, simplemente para mi el insultar a tu pareja es algo ya mayor y mas de forma directa y desde el enojo.
Estuve procesándolo por muchos días, negándolo y después de semanas lo acepte de que fue una ruptura, no explícitamente, pero si implícitamente.
Yo se que te dije que necesitaba pensar las cosas, por que no quería tomar una decisión estando con algo de enojo, no quería repetir lo de la otra vez, sin embargo, siempre vi un rechazo cuando te lo hacia saber.

También se que cometi muchos errores y que debi de haberlos trabajado de una mejor forma, pero como lo comente ese dia, los dos decíamos que estábamos trabajando en ello, pero ninguno de los dos lo veía aun y cuando de verdad los dos lo hayamos trabajado.
No escribo esto con un afán de repartir culpas entre los dos, escribo simplemente para agradecerte por lo vivido y expresar el por que de las cosas.
Lamento que las cosas hayan tenido que terminar de esta forma, a lo mejor no es nuestro momento, si en algún punto la vida nos vuelve a poner en los caminos agradecido de que asi fuera, si no, algo teníamos que aprender de nosotros.
No voy a negar que siento un dolor muy grande en mi pecho, que hay veces que pienso en ti, que te extraño, pero la situación se derivo a esto.

Quiero agradecerte por todo lo compartido en la relación, por todos esos buenos momentos, por las enseñanzas que me diste y sobre todo por ser mi maestra en esta etapa de mi vida.
Siempre te guardare mucho cariño y siempre estarás en mi corazón por que te ame y te amo mucho. 

Espero que te vaya muy bien en la vida, eres una grandiosa Mujer, capaz, inteligente, bonita, carismática.
Lograras grandes cosas en esta vida, por que siempre lo has hecho y siempre las harás. Tienes una determinación muy grande que pocas personas tienen y eso lo admiro mucho de ti.

Tendras siempre un lugar en mi corazón Yadira, me llevo muchas cosas de ti.

Y con el dolor de mi corazon, con el amor que te tengo,

Te deseo lo mejor Yadi.

Con Mucho Cariño,
Alex.`;

function App() {
  const [abierta, setAbierta] = useState(false);

  return (
    <main className="container">
      {!abierta ? (
        <div className="sobre-preview" onClick={() => setAbierta(true)}>
          <div className="icono">✉️</div>
          <h2>Tienes una carta nueva</h2>
          <p className="preview-texto">
            "Lamento Haber tardado en dar una respuesta."
          </p>
          <button className="btn-abrir">Haz clic para abrir</button>
        </div>
      ) : (
        <article className="carta-abierta">
          <button 
            className="btn-cerrar" 
            onClick={() => setAbierta(false)}
            aria-label="Cerrar carta"
          >
            ✕
          </button>
          
          <div className="contenido-carta">
            {cartaCompleta.split('\n').map((parrafo, index) => (
              // Solo renderiza párrafos que no estén vacíos
              parrafo.trim() !== '' && <p key={index}>{parrafo}</p>
            ))}
          </div>
        </article>
      )}
    </main>
  );
}

export default App;