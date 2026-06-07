// const {}

const seqCon = require("../../config/db");
const User = require("../models/userModel");




const createUser = async (req, res)=>{

    // const {firstName, lastName}

    const create = User.create({
        user_id : "9328ihifiyhb",
        firstName : "Vee",
        lastName : "Ize",
        phone_number: "09077653738",
        date_of_birth: "2026-06-06 14:00:50",
        nationality: "Naija",
        gender: "female",
        email: "hsdikekjnmnmbdhbdsdh",
        isDisabled: false,
        address: "Maryland, lagos"
    });

    // res.send({
    //     status: true, 
    //     message: "created"
    // })
    res.status(200).json({
        status: true, 
        message: "created"
    })



};


module.exports = {
    createUser
}