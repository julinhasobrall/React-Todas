import Sidebar from "../components/Sidebar";
import Card from "../components/Card";

function Ex10() {
    return (
        <div className="dashboard">
            <Sidebar />

            <main>
                <h2>Dashboard</h2>

                <div className="cards">
                    <Card titulo="Usuários" texto="120" />
                    <Card titulo="Vendas" texto="R$ 3.500" />
                    <Card titulo="Acessos" texto="1.200" />
                </div>
            </main>
        </div>
    );
}

export default Ex10;
