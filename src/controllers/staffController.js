const staffService = require("../services/staffService");
 
exports.register = async (req,res) => {
    try{
        const staff = await  staffService.registerStaff(req.body);
        res.status(201).json({success: true, message: "Staff registered successfully", data:staff});
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
}

exports.login = async (req,res) => {
    try{
       const { staff, token } = await staffService.loginStaff(req.body.email, req.body.password);
      res.cookie("token", token, { httpOnly: true });
      const { password, ...staffData } = staff.toObject();
     res.status(200).json({ success: true, data: staffData, message: "Login successful" });
    }
    catch(error){
       res.status(401).json({ message: error.message });
    }
}   

exports.me = async (req,res) => {
    try{
     const staff = await staffService.me(req.user.id);
     res.status(200).json({ success: true, data: staff });
    }
    catch(error){
        res.status(401).json({ message: error.message });
    }
}