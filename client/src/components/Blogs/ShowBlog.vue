<template>
  <div>

    <h2>รายละเอียด Course</h2>

    <p>ID: {{ course.id }}</p>
    <p>Title: {{ course.title }}</p>
    <p>Description: {{ course.description }}</p>
    <p>Instructor: {{ course.instructor }}</p>
    <p>Price: {{ course.price }}</p>
    <p>Duration: {{ course.duration }}</p>

    <br>

    <button @click="navigateTo('/courses')">
      กลับ
    </button>

  </div>
</template>

<script>
import CoursesService from '../../services/CoursesService'

export default {

  data() {
    return {
      course: {}
    }
  },

  async created() {

    try {

      const courseId = this.$route.params.id

      this.course = (await CoursesService.show(courseId)).data

    } catch (error) {

      console.log(error)

    }

  },

  methods: {

    navigateTo(route) {
      this.$router.push(route)
    }

  }

}
</script>