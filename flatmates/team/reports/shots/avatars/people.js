// The same six people for every style: a spread of skin tones, hair, headwear, beards and glasses, aged 20 to 35.
// Every choice here is one the app's studio offers today. "extra" (small things to carry) exists only in "relaxed".
(function(root){
  const P = [
    { skin:"s2", hair:"long", hairColour:"#3A2A20", eyes:"lash", brows:"soft", mouth:"smile", earrings:"hoops", outfit:"kurta", top:"#D9A441", bottoms:"jeans", bottomsColour:"#3F5688", shoes:"sandals", shoesColour:"#A6764A", rhythm:"early-bird", prop:"bookworm", extra:[["tote", "#EFE4D0"]] },
    { skin:"s5", hair:"short", hairColour:"#1C1917", beard:"full", glasses:"square", eyes:"dot", brows:"thick", mouth:"grin", outfit:"shirt", top:"#E8E2D6", bottoms:"trousers", bottomsColour:"#5E6B4E", shoes:"loafers", shoesColour:"#6B4A32", rhythm:"night-owl", prop:"chef", extra:[["watch", "#2B2F36"]] },
    { skin:"s4", hair:"none", cover:{ kind:"hijab", colour:"#B9A7E6" }, eyes:"lash", brows:"soft", mouth:"smile", outfit:"kurta", top:"#2F7F78", bottoms:"wide", bottomsColour:"#EDE3D2", shoes:"sneakers", shoesColour:"#F4F2EE", rhythm:"midnight", prop:"host", extra:[["tote", "#E9DDF5"]] },
    { skin:"s3", hair:"short", hairColour:"#1C1917", cover:{ kind:"turban", colour:"#8C2F39" }, beard:"short", eyes:"happy", brows:"straight", mouth:"laugh", outfit:"hoodie", top:"#8D97A6", bottoms:"joggers", bottomsColour:"#2E3440", shoes:"sneakers", shoesColour:"#E2461B", rhythm:"neutral", prop:"foodie", extra:[["headphones", "#2B2F36"]] },
    { skin:"s6", hair:"afro", hairColour:"#1C1917", eyes:"big", brows:"raised", mouth:"grin", earrings:"studs", outfit:"tee", top:"#F08A6B", bottoms:"shorts", bottomsColour:"#3E4A63", shoes:"sneakers", shoesColour:"#F4F2EE", rhythm:"early-bird", prop:"go-getter", extra:[["headphones", "#F4F2EE"], ["watch", "#2B2F36"]] },
    { skin:"s1", hair:"bun", hairColour:"#8A4B2A", glasses:"round", eyes:"dot", brows:"soft", mouth:"calm", earrings:"studs", outfit:"jacket", top:"#5B7FB5", bottoms:"skirt", bottomsColour:"#2C3138", shoes:"boots", shoesColour:"#3A2F2A", rhythm:"night-owl", prop:"pet-parent", extra:[["tote", "#F2D9C7"]] }
  ];
  root.FMPeople = P; if(typeof module !== "undefined") module.exports = P;
})(typeof window !== "undefined" ? window : globalThis);
