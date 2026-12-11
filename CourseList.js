function CourseList() {
    const plantsArray = [
        {
            plants: [
                {
                    name: "Introduction to:",
                    image: "https://github.com/gkell87/base_app/blob/main/src/assets/html.png?raw=true",
                },
                {
                    name: "Introduction to:",
                    image: "https://github.com/gkell87/base_app/blob/main/src/assets/htmlpng.png?raw=true",
                }
                ,
                {
                    name: "Introduction to",
                    image: "https://www.clipartmax.com/png/small/150-1504620_javascript-logo.png",
                }
                ,
                {
                    name: "Introduction to:",
                    image: "https://github.com/gkell87/base_app/blob/main/src/assets/html.png?raw=true",
                }
                 ,
                {
                    name: "Introduction to:",
                    image: "https://github.com/gkell87/base_app/blob/main/src/assets/html.png?raw=true",
                }
                 ,
                {
                    name: "Introduction to:",
                    image: "https://github.com/gkell87/base_app/blob/main/src/assets/html.png?raw=true",
                }
            ]
        },
    ];


  return (
  <div className="landing-page-container">
  <h2>Coursera IBM Full Stack Devlepment Course </h2>
  <div style={styleObjUl}>
  </div>
          <div className="product-grid">
            {plantsArray.map((item)=><div className='mainCategoryDiv'> <h1>{item.category}</h1> 
                 <div className="product-list">
                 {item.plants.map((plant)=>
                     <div className='product-card'>
                         <h2 style={{color: '#02040d'}}>{plant.name}</h2>
                         <img className='product-image' src={plant.image} alt={plant.name} height="150" width="150"/>
                     </div>)}
                      </div>
                 </div>)}
          </div>
        </div>
  )
}

export default CourseList;
