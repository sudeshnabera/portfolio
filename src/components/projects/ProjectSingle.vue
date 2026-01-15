<script>
export default {
  props: ["project"],
};
</script>

<template>
  <div
    class="rounded-2xl shadow-lg hover:shadow-2xl cursor-pointer mb-10 sm:mb-0 bg-secondary-light dark:bg-ternary-dark transition-transform duration-300 hover:-translate-y-2"
  >
    <div class="overflow-hidden rounded-t-2xl">
      <img
        :src="project.img"
        :alt="project.title"
        class="border-none transition-transform duration-500 hover:scale-110 object-cover w-full h-full"
      />
    </div>
    <div class="text-center px-4 py-8">
      <p
        class="font-general-semibold text-xl text-ternary-dark dark:text-ternary-light font-bold mb-2"
      >
        {{ project.title }}
      </p>
      <span
        class="font-general-medium text-lg text-gray-500 dark:text-gray-300"
        >{{ project.category }}</span
      >
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
