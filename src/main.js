import './style.css'

document.querySelector('#app').innerHTML = `
  <div class="app-container">
    <h1>Мой первый проект на Vite</h1>
    
    <div class="card">
      <img 
        src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop" 
        alt="Красивый горный пейзаж" 
        class="card-image"
      />
      <div class="card-content">
        <h2 class="card-title">Горные вершины</h2>
        <p class="card-description">
          Величественные горы под облаками создают невероятную атмосферу 
          спокойствия и красоты природы.
        </p>
        <button class="card-button">Узнать больше</button>
      </div>
    </div>
  </div>
`