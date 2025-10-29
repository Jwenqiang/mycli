<template>
  <div class="test">
    <h1>{{ msg }} Page</h1>
  </div>
</template>

<script>
  export default {
    name: 'Test',
    components: {

    },
    mixins: [],
    props: {
      msg: {
        type: String,
        default: 'Test'
      }
    },
    data: function () {
      return {

      }
    },
    computed: {

    },
    watch: {

    },
    created() {

    },
    mounted() {

    },
    methods: {

    }
  }
</script>

<style scoped>
  .test {}
</style>
