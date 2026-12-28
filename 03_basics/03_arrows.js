const user = {
    username: "Trisha",
    price: 999,

    welcomeMessage: function() {
        console.log(`${this.username}, welcome!!!`);
        //welcomrMessage is a function
    }
}
user.welcomeMessage()
user.username = "sam"
user.welcomeMessage()
//output of user