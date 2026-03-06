<template>
  <div>

    <h2>Get all courses</h2>

    <p>
      <button @click="navigateTo('/courses/create')">
        สร้าง Course
      </button>
    </p>

    <h4>จำนวน course {{ courses.length }}</h4>

    <div v-for="course in courses" :key="course.id">

      <p>id: {{ course.id }}</p>
      <p>Title: {{ course.title }}</p>
      <p>Description: {{ course.description }}</p>
      <p>Instructor: {{ course.instructor }}</p>
      <p>Price: {{ course.price }}</p>
      <p>Duration: {{ course.duration }}</p>

      <p>
        <button @click="navigateTo('/courses/' + course.id)">
          ดูข้อมูล
        </button>
      </p>

      <p>
        <button @click="navigateTo('/courses/edit/' + course.id)">
          แก้ไข
        </button>
      </p>

      <p>
        <button @click="deleteCourse(course)">
          ลบข้อมูล
        </button>
      </p>

      <hr>

    </div>

  </div>
</template>

<script>
import CoursesService from '../../services/CoursesService'

export default {

  data() {
    return {
      courses: []
    }
  },

  async created() {

    try {

      this.courses = (await CoursesService.index()).data

    } catch (error) {

      console.log(error)

    }

  },

  methods: {

    navigateTo(route) {
      this.$router.push(route)
    },

    async deleteCourse(course) {

      const result = confirm("Want to delete?")

      if (result) {

        await CoursesService.delete(course)
        this.refreshData()

      }

    },

    async refreshData() {

      this.courses = (await CoursesService.index()).data

    }

  }

}
</script>