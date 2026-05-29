<template>
  <lay>
    <banner />
    <info />
    <products />
    <news />
    <tests />
    <questions />
  </lay>
</template>

<script setup>
  import lay from "@/layouts/lay.vue"
  import banner from "@/components/banner/banner.vue"
  import info from "@/components/info/info.vue"
  import products from "@/components/products/products.vue"
  import news from "@/components/news/news.vue"
  import tests from "@/components/tests/tests.vue"
  import questions from "@/components/questions/questions.vue"
</script>