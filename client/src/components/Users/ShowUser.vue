<template>
  <div>

    <h2>รายละเอียด Course</h2>

    <p>id: {{ course.id }}</p>

    <p>ชื่อ Course: {{ course.title }}</p>

    <p>รายละเอียด: {{ course.description }}</p>

    <p>Instructor: {{ course.instructor }}</p>

    <p>Price: {{ course.price }}</p>

    <p>Duration: {{ course.duration }}</p>

    <p>
      <button v-on:click="navigateTo('/courses')">
        กลับ
      </button>
    </p>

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

      let courseId = this.$route.params.id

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