// 
// l05.js
// Example Code from CSC 444, Lecture 05, Fall 2025
// Joshua A. Levine <josh@arizona.edu>
//
// This file is a first example of using d3.js.  An svg element is created
// within a div, and then some circles are created using d3 calls
// This script expects that d3.js is already loaded and that there is a div
// with id 'div1', both of which are handled in the file index.html
//


//basic selection operations to get the div and create an svg element

let div1 = d3.select("#div1")

let svg = div1.append("svg")

svg.attr("width", 500)
svg.attr("height", 500)

//create a single circle, note the chaining

let circ = svg.append("circle")
              .attr("cx", 50)
              .attr("cy", 100)
              .attr("r", 10)
              .style("fill", "blue")
              .style("stroke", "red")
              .style("stroke-width", "5px")


//A very un-d3-like way of initializing circles using for loops

for (let i=0; i<20; i++) {
  //this creates circles with x coordinates based on the loop index and y
  //coordinates based on random numbers
  svg.append("circle")
     .attr("cx", i*25)
     .attr("cy", () => Math.random()*500)
     //() => is a very compact anonymous function, equivalent to the commented
     //out line below 
     //.attr("cy", function() { return Math.random()*500; })
     .attr("r", 10)
     .style("fill", "green")
     .style("stroke", d3.rgb(0,0,0))
}

//This selects all 21 circles, and changes their radius and cy over a 5 second transition
d3.selectAll("circle")
  .transition()
  .duration(5000)
  .attr('r', 30)
  .attr("cy", () => Math.random()*500)





