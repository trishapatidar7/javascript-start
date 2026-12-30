//Immendiately Invokes Function Expression (IIFE)
//global pollution se bachne ke liye IIFE use krenge
(function chai()  {
    //named IIFE
   console.log(`DB Connected !!!`);
}) ();   // put ; at end

( (name) => {
    //unnamed IIFE
   console.log(`DB Connected ${name}!!!`);
})
('Trisha')
