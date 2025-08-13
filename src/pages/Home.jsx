import yellow from '../assets/image/yellow-img.png'
import black from '../assets/image/black-img.png'
import minipizza from '../assets/image/mini-piza.png'
import Pizza from './Pizza'
import Promotions from './Promotions'
import Contact from './Contact'

const newProducts = [
  { id: 45, name: "Карбонара", price: "от 120 ₽", image: minipizza },
  { id: 46, name: "Карбонара", price: "от 130 ₽", image: minipizza },
  { id: 47, name: "Карбонара", price: "от 140 ₽", image: minipizza },
  { id: 48, name: "Карбонара", price: "от 150 ₽", image: minipizza }
]

const Home = () => {
  return (
    <section>
      <div className='container'> 
        <div className="flex justify-between  items-center ">
      <img className="w-150 rounded-xl shadow- transform transition-transform duration-700 hover:scale-105 hover:translate-y-2" src={yellow} alt="Fibo Pasta Yellow"/>
      <img className="w-150 rounded-xl shadow-0 transform transition-transform duration-700 hover:scale-105 hover:-translate-y-2" src={black} alt="Fibo Pasta Dark"/>
    </div>
        <div className='mt-13'>
          <h2 className='font-bold text-2xl mb-9'>Навинки</h2>
          <div className='flex gap-[30px] flex-wrap'>
            {newProducts.map(item => (
              <div key={item.id} className='flex text-center w-[255px] h-[99px] bg-white rounded-lg shadow-lg p-2  shadow-0 transform transition-transform duration-700 hover:scale-105 hover:-translate-y-2  '>
                <img src={item.image} alt={item.name} />
                <div className='text-start my-auto ml-4 w-[107px]'>
                  <h3 className='font-bold text-[18px] leading-[100%]'>{item.name}</h3>
                  <h3 className='font-extrabold text-[16px] leading-[100%] text-yellow-400 mt-2'>
                    {item.price}

                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <Pizza />
      <Promotions />
      <Contact />
    </section>
  )
}

export default Home

// import React from "react";

// export default function MovingImages() {
//   return (
    
//   );
// }
