const express = require('express');
const app = express();
const jwt = require('jsonwebtoken');
const cookieParse = require('cookie-parser');
const bcrypt = require('bcrypt');

const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/courseev');
const studentModel = require('./model/student');
const courseModel = require('./model/courses');
const student = require('./model/student');

app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(express.static('./public'));
app.use(cookieParse())

const redirectIfLogin = (req, res, next)=>{
    if(req.cookies.token){
        return res.redirect('/dashboard');
    }
    next();
}
const isLoggedIn = (req, res, next) => {
    if(req.cookies.token){
        next();
    }else{
        res.redirect('/admin');
    }

}
app.use((req, res, next) => {
    res.set('Cache-Control', 'no-store');
    next();
});

app.get('/', (req, res)=>{
    res.render('index');
})
app.get('/form', (req, res)=>{
    res.render('form');
})
app.get('/admin', redirectIfLogin, (req, res)=>{
    res.render('admin');
})
app.post('/adminLogin', async (req, res)=>{
    if("a@gmail.com" == req.body.email && "123" == req.body.password){
        let token = jwt.sign({email: "a@gmail.com"}, '1111')
        res.cookie('token', token)
        res.redirect('/dashboard');
    }else{
        res.redirect('/admin');
    }
})
app.get('/dashboard', isLoggedIn, (req, res)=>{
    res.render('dashboard');
})
app.post('/createStudent', async (req, res)=>{
    const student = await studentModel.create({
       studentID: req.body.studentID,
       name: req.body.name,
       level: req.body.level,
       term: req.body.term
    })
    res.redirect('dashboard');
})
app.post('/createCourse', async (req, res)=>{
    const course = await courseModel.create({
        courseTitle: req.body.courseTitle,
        courseName: req.body.courseName,
        teacherName: req.body.teacherName,
        teacherDesignation: req.body.teacherDesignation
    })
    res.redirect('dashboard');
})
app.get('/logout', (req, res)=>{
    res.clearCookie('token');
    res.redirect('/admin');
})

app.listen(3000);