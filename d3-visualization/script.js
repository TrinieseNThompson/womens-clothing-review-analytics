import * as d3 from "https://esm.sh/d3@7";

const svg = d3.select("svg");

d3.json(
"https://raw.githubusercontent.com/TrinieseNThompson/womens-clothing-review-analytics/refs/heads/main/clothing_reviews.json"
).then(data => {

  let first20 = data.slice(0,20);

  svg.selectAll("circle")
     .data(first20)
     .enter()
     .append("circle")
     .attr("cx",(d,i)=>i*35+40)
     .attr("cy",150)
     .attr("r",d=>d.Rating*5)
     .attr("fill",(d)=>
        d.Rating >= 5 ? "green" :
        d.Rating >= 4 ? "blue" :
        "orange")
     .transition()
     .duration(2000)
     .attr("cy",100);

  svg.selectAll(".ageText")
     .data(first20)
     .enter()
     .append("text")
     .attr("class","ageText")
     .attr("x",(d,i)=>i*35+30)
     .attr("y",220)
     .text(d=>d.Age)
     .attr("font-size","12px")
     .attr("fill","black");

  svg.append("text")
     .attr("x",20)
     .attr("y",30)
     .attr("font-size","20px")
     .text("Women's Clothing Reviews");

});
