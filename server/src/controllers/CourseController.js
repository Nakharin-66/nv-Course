const { Course } = require('../models')

module.exports = {

  async index(req,res){
    const courses = await Course.findAll()
    res.send(courses)
  },

  async create(req,res){
    const course = await Course.create(req.body)
    res.send(course)
  },

  async show(req,res){
    const course = await Course.findByPk(req.params.courseId)
    res.send(course)
  },

  async put(req,res){
    await Course.update(req.body,{
      where:{ id:req.params.courseId }
    })
    res.send(req.body)
  },

  async remove(req,res){
    const course = await Course.findByPk(req.params.courseId)
    await course.destroy()
    res.send(course)
  }

}