const User = require("../models/user.js");

module.exports.renderSignupForm = (req,res)=>{
    res.render("users/signup.ejs");
};

module.exports.signup = async(req,res,next)=>{
    try{
        let {username,email,password} = req.body;
        const newUser = new User({email,username});
        const registeredUser = await User.register(newUser,password);

        req.login(registeredUser,(err)=>{
            if(err){ return next(err); }

            req.session.save(()=>{   // ⭐ ADD THIS
                req.flash("success","Registeration Successfull");
                res.redirect("/listings");
            });

        });
    }catch(e){
        req.flash("error",e.message);
        res.redirect("/signup");
    }
};


module.exports.renderLoginForm = (req,res)=>{
    res.render("users/login.ejs");
};

module.exports.login = async (req, res) => {
    req.flash("success","Welcome back to Wanderlust!");

        const redirectUrl = res.locals.redirectUrl || "/listings";
        delete req.session.redirectUrl;

        req.session.save(()=>{
            res.redirect(redirectUrl);
    });
};


module.exports.logout = (req,res,next)=>{
    req.logout((err)=>{
        if(err){
          return next(err);
        }
        req.flash("success","you are logged out now!");
        res.redirect("/listings");
    })
};