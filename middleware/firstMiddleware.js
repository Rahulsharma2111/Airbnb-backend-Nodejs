

const firstMid = (req, res, next) => {
    console.log("first middleware");
    const name=req.body.name;
    if (name=="Rahul sharma") {
        console.log("if statement ");
        next();
    } else {
        console.log("else condition");
        const studentData = res.status(500).json({"message":"middleware error"});
        console.log("in error " + studentData)
    }
    
}

const secondMid = (req, res, next) => {
    console.log("second middleware");
    const email=req.body.email;
    if (email=="rahul43@gmail.com") {
        console.log("if second statement ");
        next();
    } else {
        console.log("else second condition");
        const studentData = res.status(500).json({"message":"second middleware error"});
        console.log("in second error " + studentData)
    }
    
}

module.exports = { firstMid,secondMid };