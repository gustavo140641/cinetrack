export default function Badge({ status }) {
    let rotulo;

    if (status === "assistido") {
        rotulo = "Assistido";
    } else if (status === "assistindo") {
        rotulo = "Assistindo";
    } else if (status === "quero") {
        rotulo = "Quero assistir";
    } else {
        rotulo = status;
    }

    return <span className={`badge ${status}`}>{rotulo}</span>;
}