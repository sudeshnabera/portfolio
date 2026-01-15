<script>
export default {
	setup() {
		return {
			bios: [
				{
					id: 1,
					bio:
						"Enthusiastic and driven software developer with a strong foundation in computer science and hands-on experience in building full-stack web applications. Passionate about leveraging modern technologies—such as JavaScript, Vue.js, React.js, Node.js, PostgreSQL, and Odoo—to create impactful digital solutions. Eager to continuously expand my technical skill set and embrace new challenges, I thrive in collaborative environments where learning and innovation are valued. Committed to delivering high-quality, user-focused products while actively pursuing opportunities for professional growth and knowledge enhancement.",
				},
				
			],
		};
	},
};
</script>

<template>
	<div class="block sm:flex sm:gap-10 mt-10 sm:mt-20">
		<!-- About profile image -->
		<div class="w-full sm:w-1/4 mb-7 sm:mb-0">
			<img
				src="@/assets/images/sudeshna.jpg"
				class="rounded-xl w-96"
				alt=""
			/>
		</div>

		<!-- About details -->
		<div class="w-full sm:w-3/4 text-left">
			<p
				v-for="bio in bios"
				:key="bio.id"
				class="font-general-regular mb-4 text-ternary-dark dark:text-ternary-light text-lg"
			>
				{{ bio.bio }}
			</p>
		</div>
	</div>
</template>
