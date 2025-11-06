const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { clientRedis } = require('../config/redis');

const APP_ID = process.env.APP_ID;

const register = async (req, res) => {
    try {
        const { phoneNumber, email, password, displayName } = req.body;

        if (!phoneNumber || !email || !password || !displayName) {
            return res.status(400).json({ success: false, message: "Vui lòng điền đầy đủ thông tin" });
        }

        const existingUser = await User.findOne({ phoneNumber });
        if (existingUser) {
            return res.status(400).json({ success: false, message: "Số điện thoại đã tồn tại" });
        }

        const initial = displayName.split(' ')[0];

        const avatar = `https://ui-avatars.com/api/?name=${initial}&background=random&color=fff`;
        const cover = `https://ui-avatars.com/api/?name=${initial}&background=random&color=fff`;

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({ phoneNumber, email, password: hashedPassword, displayName, avatar, cover });
        await newUser.save();
        res.status(201).json({ success: true, message: "Đăng ký thành công" });
    }
    catch (error) {
        console.error('Đăng ký thất bại:', error);
        res.status(500).json({ success: false, message: "Đăng ký thất bại" });
    }
}

const login = async (req, res) => {
    try {
        const { phoneNumber, password } = req.body;
        if (!phoneNumber || !password) {
            return res.status(400).json({ success: false, message: "Vui lòng điền đầy đủ thông tin" });
        }

        const user = await User.findOne({ phoneNumber });
        if (!user) {
            return res.status(400).json({ success: false, message: "Số điện thoại hoặc mật khẩu không chính xác" });
        }

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(400).json({ success: false, message: "Số điện thoại hoặc mật khẩu không chính xác" });
        }

        const accessToken = jwt.sign({ userId: user._id }, process.env.JWT_ACCESS_SECRET, { expiresIn: '30m' });
        const refreshToken = jwt.sign({ userId: user._id }, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
        const key = `${APP_ID}:refreshToken:${user._id}`;
        await clientRedis.set(key, refreshToken, { EX: 7 * 24 * 60 * 60 });
        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
            maxAge: 7 * 24 * 60 * 60 * 1000,
            path: "/"
        });
        res.cookie("accessToken", accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: process.env.NODE_ENV === "production" ? "none" : "strict",
            maxAge: 60 * 60 * 1000,
            path: "/"
        });
        res.status(200).json({
            success: true,
            message: "Đăng nhập thành công",
            user: {
                _id: user._id,
                displayName: user.displayName,
                email: user.email,
                phoneNumber: user.phoneNumber,
                avatar: user.avatar,
                cover: user.cover
            }
        });
    }
    catch (error) {
        console.error('Đăng nhập thất bại:', error);
        res.status(500).json({ success: false, message: "Đăng nhập thất bại" });
    }
}

const logout = async (req, res) => {
    try {
        const refreshToken = req.cookies.refreshToken;
        const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
        const user = await User.findById(decoded.userId);
        if (!user) {
            return res.status(400).json({ success: false, message: "Người dùng không tồn tại" });
        }
        const key = `${APP_ID}:refreshToken:${user._id}`;
        await clientRedis.del(key);
        res.clearCookie("refreshToken", { path: "/" });
        res.clearCookie("accessToken", { path: "/" });
        res.status(200).json({ success: true, message: "Đăng xuất thành công" });
    }
    catch (error) {
        console.error('Đăng xuất thất bại:', error);
        res.status(500).json({ success: false, message: "Đăng xuất thất bại" });
    }
}

module.exports = {
    register,
    login,
    logout
}