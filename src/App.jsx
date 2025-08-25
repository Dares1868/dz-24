import React from "react";

export default function App() {
  return (
    <div className="container py-4">
      <header className="swapi-header text-center">
        <h1 className="display-4">SWAPI Interface</h1>
        <p className="lead">Оберіть категорію для перегляду даних</p>
      </header>
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Characters</h5>
              <p className="card-text">Персонажі з всесвіту Star Wars.</p>
              <button className="btn btn-primary" disabled>
                Переглянути
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Planets</h5>
              <p className="card-text">Планети з всесвіту Star Wars.</p>
              <button className="btn btn-primary" disabled>
                Переглянути
              </button>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card h-100">
            <div className="card-body">
              <h5 className="card-title">Starships</h5>
              <p className="card-text">Кораблі з всесвіту Star Wars.</p>
              <button className="btn btn-primary" disabled>
                Переглянути
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
