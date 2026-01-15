<script>
// import feather from 'feather-icons';
// import ProjectsFilter from './ProjectsFilter.vue';
import SkillSingle from "./SkillSingle.vue";
import skills from "../../data/skills";

export default {
  components: { SkillSingle },
  data: () => {
    return {
      skills,
      skillsHeading: "My Skills",
      selectedCategory: "",
      searchProject: "",
    };
  },
  computed: {
    // Get the filtered projects
    // filteredProjects() {
    // 	if (this.selectedCategory) {
    // 		return this.filterProjectsByCategory();
    // 	} else if (this.searchProject) {
    // 		return this.filterProjectsBySearch();
    // 	}
    // 	return this.projects;
    // },
  },
  methods: {
    // Filter projects by category
  },
  mounted() {
    // feather.replace();
    // console.log(this.skills);
  },
};
</script>

<template>
  <!-- Projects grid -->
  <section class="pt-10 sm:pt-14">
    <!-- Skills grid title -->
    <div class="text-center mb-12">
      <h2 class="font-general-semibold text-3xl md:text-4xl font-bold text-center text-ternary-dark dark:text-primary-light mb-4">
        {{ skillsHeading }}
      </h2>
      <div class="w-24 h-1.5 bg-gradient-to-r from-indigo-500 to-purple-600 mx-auto rounded-full"></div>
    </div>

    <!-- Projects grid -->
    <div
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 mt-8 sm:gap-10"
    >
      <SkillSingle v-for="skill in skills" :key="skill.id" :skill="skill" />
    </div>
  </section>
</template>

<style scoped>


</style>
