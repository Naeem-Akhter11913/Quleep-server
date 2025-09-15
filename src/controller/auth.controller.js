// const bcrypt = require('bcrypt');
// const jwt = require('jsonwebtoken');
// const validateInput = require('../utils/authValidator');
// const { REFERECE_TOKEN_SECRET_KEY, REFRESH_TOKEN_EXPIRY, ACCESS_TOKEN_SECRET_KEY, ACCESS_TOKEN_EXPIRY } = require('../config/config');
// const generateToken = require('../utils/token.generator');

// const userSchema = require('../schema/user.schema');

// const registerUser = async (req, res) => {
//     const { name, email, password } = req.body;

//     try {
//         const nameValidation = validateInput("name", name);
//     if (!nameValidation.isValid) {
//         return res.status(400).json({
//             success: false,
//             message: nameValidation.errors.name
//         })
//     }

//     // Validate email
//     const emailValidation = validateInput("email", email);
//     if (!emailValidation.isValid) {
//         return res.status(400).json({
//             success: false,
//             message: emailValidation.errors.email
//         })
//     }

//     // Validate password
//     const passwordValidation = validateInput("password", password);
//     if (!passwordValidation.isValid) {
//         return res.status(400).json({
//             success: false,
//             message: passwordValidation.errors.password
//         })
//     }

//     // Check if user already exists
//     const existingUser = await userSchema.findOne({ email });
//     if (existingUser) {
//         return res.status(409).json({
//             success: false,
//             message: "User already exists"
//         })
//     }

//     // Hash the password
//     const hashedPassword = await bcrypt.hash(password, 10);

//     // Create and save the user
//     const newUser = new userSchema({
//         name,
//         email,
//         password: hashedPassword,
//     });

//     await newUser.save();
//     res.status(201).json({ status: 201, message: 'User registered successfully' });
//     } catch (error) {
//         res.status(500).send({
//             message: error.message
//         })
//     }
// };


// const loginUser = async (req, res) => {
//     let { email, password } = req.body;

//     try {
//         if (!validateInput("email", email)) {
//         return res.status(400).json({
//             success: false,
//             message: "Invalid email"
//         });
//     }


//     if (!validateInput("password", password)) {
//         return res.status(400).json({
//             success: false,
//             message: "Invalid password"
//         })
//     }

//     const user = await userSchema.findOne({ email });

//     if (!user) {
//         return res.status(404).json({
//             success: false,
//             message: "User not found"
//         })
//     }
//     const isPasswordCorrect = await bcrypt.compare(password, user.password);

//     if (!isPasswordCorrect) {
//         return res.status(400).json({
//             success: false,
//             message: "Password miss matched"
//         })
//     }
//     let { name, email: userEmail, _id } = user;

//     const payload = {
//         name, email: userEmail, _id
//     }

//     const referenceToken = generateToken(payload, REFERECE_TOKEN_SECRET_KEY, REFRESH_TOKEN_EXPIRY);
//     const accessToken = generateToken(payload, ACCESS_TOKEN_SECRET_KEY, ACCESS_TOKEN_EXPIRY)

//     res.cookie('token', referenceToken, {
//         httpOnly: true,
//         secure: true,
//         sameSite: 'Strict',
//         maxAge: 7 * 24 * 60 * 60 * 1000
//     });
//     res.status(200).json({
//         success: true,
//         accessToken,
//         user: payload,
//         message: 'User logged in successfully'
//     });
//     } catch (error) {
//         res.status(500).json({
//             message: error.message
//         })
//     }
// }

// const logoutUser = (req, res) => {
//     res.clearCookie("token", {
//         path: "/",
//         secure: true,
//         httpOnly: true,
//         sameSite: "None",
//     });
//     res.status(200).send({
//         status: 200,
//         message: "Logged out successfully",
//     });

// }

// const generateReferenceToken = async (req, res) => {
//     try {


//     const token = req.cookies.token;
//     if (!token) {
//         return res.status(401).send({
//             status: true,
//             message: "Illigle hitting"
//         });
//     }

//     const userDetails = await jwt.decode(token);

//     if (!userDetails) {
//         return res.status(401).send({
//             status: true,
//             message: "Your session is expired!. Please Login"
//         })
//     }

//     const { iat, exp, ...rest } = userDetails;

//     const accessToken = generateToken(rest, ACCESS_TOKEN_SECRET_KEY, ACCESS_TOKEN_EXPIRY);

//     res.status(200).send({
//         status: true,
//         accessToken,
//         user: userDetails,
//         message: "Token generated success"
//     })
//     } catch (error) {
//      res.status(500).json({
//             message: error.message
//         })    
//     }
// }


// module.exports = {
//     registerUser,
//     loginUser,
//     logoutUser,
//     generateReferenceToken
// }


const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const validateInput = require('../utils/authValidator');
const { REFRESH_TOKEN_SECRET_KEY, REFRESH_TOKEN_EXPIRY, ACCESS_TOKEN_SECRET_KEY, ACCESS_TOKEN_EXPIRY, REFERECE_TOKEN_SECRET_KEY } = require('../config/config');
const generateToken = require('../utils/token.generator');
const userSchema = require('../schema/user.schema');

const registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        // Validate name
        const nameValidation = validateInput("name", name);
        if (!nameValidation.isValid) {
            return res.status(400).json({
                success: false,
                message: nameValidation.errors.name
            });
        }

        // Validate email
        const emailValidation = validateInput("email", email);
        if (!emailValidation.isValid) {
            return res.status(400).json({
                success: false,
                message: emailValidation.errors.email
            });
        }

        // Validate password
        const passwordValidation = validateInput("password", password);
        if (!passwordValidation.isValid) {
            return res.status(400).json({
                success: false,
                message: passwordValidation.errors.password
            });
        }

        // Check if user already exists
        const existingUser = await userSchema.findOne({ email });
        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "User already exists"
            });
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create and save the user
        const newUser = new userSchema({
            name,
            email,
            password: hashedPassword,
        });

        await newUser.save();

        res.status(201).json({
            success: true,
            message: 'User registered successfully'
        });

    } catch (error) {
        res.status(500).send({
            success: false,
            message: error.message
        });
    }
};


const loginUser = async (req, res) => {
    let { email, password } = req.body;
    try {
        // Validate email
        const emailValidation = validateInput("email", email);
        if (!emailValidation.isValid) {
            return res.status(400).json({
                success: false,
                message: emailValidation.errors.email
            });
        }

        // Validate password
        const passwordValidation = validateInput("password", password);
        if (!passwordValidation.isValid) {
            return res.status(400).json({
                success: false,
                message: passwordValidation.errors.password
            });
        }

        // Check user existence
        const user = await userSchema.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        // Compare password
        const isPasswordCorrect = await bcrypt.compare(password, user.password);
        if (!isPasswordCorrect) {
            return res.status(400).json({
                success: false,
                message: "Password mismatch"
            });
        }

        let { name, email: userEmail, _id } = user;

        const payload = { name, email: userEmail, _id };


        const refreshToken = generateToken(payload, REFERECE_TOKEN_SECRET_KEY, REFRESH_TOKEN_EXPIRY);
        // const accessToken = generateToken(payload, REFERECE_TOKEN_SECRET_KEY, ACCESS_TOKEN_EXPIRY)

        // Set cookie
        res.cookie('token', refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: 'None',
            maxAge: 7 * 24 * 60 * 60 * 1000
        });

        res.status(200).json({
            success: true,
            accessToken: refreshToken,
            user: payload,
            message: 'User logged in successfully'
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


const logoutUser = (req, res) => {
    res.clearCookie("token", {
        path: "/",
        secure: true,
        httpOnly: true,
        sameSite: "None",
    });
    res.status(200).send({
        success: true,
        message: "Logged out successfully",
    });
};

// const generateReferenceToken = async (req, res) => {
//     try {


//         const token = req.cookies.token;
//         if (!token) {
//             return res.status(401).send({
//                 status: true,
//                 message: "Illigle hitting"
//             });
//         }

//         const userDetails = await jwt.decode(token);

//         if (!userDetails) {
//             return res.status(401).send({
//                 status: true,
//                 message: "Your session is expired!. Please Login"
//             })
//         }

//         const { iat, exp, ...rest } = userDetails;

//         const accessToken = generateToken(rest, ACCESS_TOKEN_SECRET_KEY, ACCESS_TOKEN_EXPIRY);

//         res.status(200).send({
//             status: true,
//             accessToken,
//             user: userDetails,
//             message: "Token generated success"
//         })
//     } catch (error) {
//         res.status(500).json({
//             message: error.message
//         })
//     }
// }

const generateReferenceToken = async (req, res) => {
    // console.log(req.cookies.token);

    try {


        const token = req.cookies.token;
        if (!token) {
            return res.status(401).send({
                status: true,
                message: "Illigle hitting"
            });
        }

        const userDetails = await jwt.decode(token);
        // console.log(userDetails)

        if (!userDetails) {
            return res.status(401).send({
                status: true,
                message: "Your session is expired!. Please Login"
            })
        }

        const { iat, exp, ...rest } = userDetails;

        const accessToken = generateToken(rest, ACCESS_TOKEN_SECRET_KEY, ACCESS_TOKEN_EXPIRY);

        res.status(200).send({
            status: true,
            accessToken,
            user: userDetails,
            message: "Token generated success"
        })
    } catch (error) {
        console.log(error)
        res.status(500).json({
            message: error.message
        })
    }
}

module.exports = {
    registerUser,
    loginUser,
    logoutUser,
    generateReferenceToken
};
