<template>
  <div>

    <h2>สร้าง Course</h2>

    <form @submit.prevent="createCourse">

      <p>Title</p>
      <input type="text" v-model="course.title">

      <p>Description</p>
      <textarea v-model="course.description"></textarea>

      <p>Instructor</p>
      <input type="text" v-model="course.instructor">

      <p>Price</p>
      <input type="number" v-model="course.price">

      <p>Duration</p>
      <input type="number" v-model="course.duration">

      <br><br>

      <button type="submit">Create</button>

    </form>

  </div>
</template>

<script>
import CoursesService from '../../services/CoursesService'

export default {

  data() {
    return {

      course: {
        title: '',
        description: '',
        instructor: '',
        price: '',
        duration: ''
      }

    }
  },

  methods: {

    async createCourse() {

      try {

        await CoursesService.post(this.course)

        this.$router.push('/courses')

      } catch (error) {

        console.log(error)

      }

    }

  }

}
</script>