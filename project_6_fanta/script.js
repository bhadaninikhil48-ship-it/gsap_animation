gsap.from(".one h1",{
    opacity:0,
    duration:0.8,
    x:-200
})

gsap.from(".one #fanta",{
    opacity:0,
    duration:0.8,
    y:-200,
    rotate:"-2%"
})

gsap.from(".one #slice",{
    opacity:0,
    duration:0.8,
    x:100,
    rotate:360,
})

gsap.from(".one #orange",{
    opacity:0,
    y:100,
    duration:0.8,
})

gsap.from(".one #leaf",{
    opacity:0,
    duration:1,
    x:100
    
})

gsap.from(".one #leaf2",{
    opacity:0,
    y:200,
    duration:0.8,
    
})

gsap.from(".one #leaf3",{
    opacity:0,
    y:200,
    duration:0.8,
    
})

let tl=gsap.timeline({
    scrollTrigger:{
        trigger:".two",
         scroller:"body",
        start:"0 50%",
        end:"50% 50%",
        scrub:2,
        markers:true,
    }
})

tl.to("#fanta",{
    top:"135%",
    left:"0%",
    yoyo:true,
    duration:0.1,
    
},"slice")

tl.to("#slice",{
    top:"163%",
    left:"19%",
    rotate:360,
    yoyo:true,
    duration:0.1,
    
},"slice")



tl.to("#orange",{
    top:"163%",
    right:"0%",
    yoyo:true,
    duration:0.1,
    
},"slice")

tl.to("#leaf2",{
    top:"130%",
    left:"0%",
    rotate:30,
    yoyo:true,
    duration:0.1,
    
},"slice")

tl.to("#leaf3",{
    top:"140%",
    left:"80%",
    rotate:150,
    yoyo:true,
    duration:0.1,
    
},"slice")


let tl2=gsap.timeline({
    scrollTrigger:{
        trigger:".three",
         scroller:"body",
        start:"0 50%",
        end:"40% 50%",
        scrub:2,
        markers:true,
    }
})

tl2.from(".ice",{
    opacity:0,
    duration:0.4,
    y:200

},"drink")

tl2.from("#cocacola",{
    opacity:0,
    duration:0.5,
    y:-100,
     rotate:"20deg"
},"drink")

tl2.from("#pepsi",{
    opacity:0,
    duration:0.5,
    y:-100,
    x:-100,
    rotate:"-20deg",
},"drink")

tl2.to("#fanta",{
    top:"208%",
    left:"32%",
    scale:"0.7"
},"drink")

tl2.to("#slice",{
    top:"218%",
    left:"42%",
    scale:"1",
    rotate:"50deg"
},"drink")


