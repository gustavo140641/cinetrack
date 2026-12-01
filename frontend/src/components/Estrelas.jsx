export default function Estrelas({ nota }) {
    let resultado = [];

    for (let i = 1; i <= 5; i++) {
        resultado.push(
            i <= nota ? "★" : "☆"
        );
    }

    return <span className="nota">{resultado.join(" ")}</span>;
}