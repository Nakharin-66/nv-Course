<template>
  <div>
    <h2>แก้ไข Course</h2>

    <form v-on:submit.prevent="updateCourse">

      <p>ชื่อ Course</p>
      <input type="text" v-model="course.title" />

      <p>รายละเอียด</p>
      <textarea v-model="course.description"></textarea>

      <p>Instructor</p>
      <input type="text" v-model="course.instructor" />

      <p>Price</p>
      <input type="number" v-model="course.price" />

      <p>Duration</p>
      <input type="number" v-model="course.duration" />

      <br /><br />

      <button type="submit">Update</button>

    </form>
  </div>
</template>

<script>
import CoursesService from "../../services/CoursesService";

export default {
  data() {
    return {
      course: {},
    };
  },

  async created() {
    try {

      let courseId = this.$route.params.id;

      this.course = (await CoursesService.show(courseId)).data;

    } catch (error) {
      console.log(error);
    }
  },

  methods: {

    async updateCourse() {

      try {

        await CoursesService.put(this.course);

        this.$router.push({
          name: "courses",
        });

      } catch (error) {

        console.log(error);

      }

    },

  },

};
</script>