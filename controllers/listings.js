const Listing = require("../models/listing");

module.exports.index = async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
};

module.exports.renderNewForm = (req, res) => {
  res.render("listings/new.ejs");
};

module.exports.showListing = async (req,res)=>{
    let {id} = req.params;

    let listing = await Listing.findById(id)
        .populate({path:"reviews",populate:{path:"author"}})
        .populate("owner");

    if(!listing){
        req.flash("error","Listing does not exist!");
        return res.redirect("/listings");
    }

    res.render("listings/show.ejs",{listing});
};


module.exports.createListing = async (req, res) => {

  const url = req.file.path;        // Cloudinary URL
  const filename = req.file.filename;

  const newListing = new Listing(req.body.listing);

  newListing.image = { url, filename };
  newListing.owner = req.user._id;

  await newListing.save();

  req.flash("success", "New listing Created!");
  res.redirect("/listings");
};

module.exports.renderEditForm = async (req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);

    if(!listing){
        req.flash("error","Listing does not exist!");
        return res.redirect("/listings");
    }

    res.render("listings/edit.ejs",{listing});
};

module.exports.updateListing = async (req, res) => {

    if (!req.body.listing) {
        throw new ExpressError(400, "Send valid data!");
    }

    const { id } = req.params;

    let listing = await Listing.findByIdAndUpdate(
        id,
        { ...req.body.listing },
        { new: true, runValidators: true }
    );

    if (req.file) {
        listing.image = {
            url: req.file.path,
            filename: req.file.filename
        };
        await listing.save();
    }

    req.flash("success","Listing Updated!");
    res.redirect(`/listings/${id}`);
};


module.exports.destroyListing = async (req, res) => {
  const { id } = req.params;

  await Listing.findByIdAndDelete(id);

  req.flash("success", "Listing Deleted!");

  res.redirect("/listings");
};
