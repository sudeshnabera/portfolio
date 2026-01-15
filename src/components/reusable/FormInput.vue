<script>
export default {
	props: {
		label: {
			type: String,
			default: '',
		},
		inputIdentifier: {
			type: String,
			default: '',
		},
		val: {
			type: [String, Number],
			default: '',
		},
		inputType: {
			type: String,
			default: 'text',
		},
	},
};
</script>

<template>
	<div>
		<label
			class="block mb-2 text-lg text-primary-dark dark:text-primary-light font-medium"
			:for="label"
			>{{ label }}</label
		>
		<input
			class="w-full px-5 py-3 border border-gray-200 dark:border-secondary-dark rounded-xl text-md bg-secondary-light dark:bg-ternary-dark text-primary-dark dark:text-ternary-light shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
			:id="inputIdentifier"
			:name="inputIdentifier"
			:placeholder="label"
			:aria-label="inputIdentifier"
			:value="val"
			:type="inputType"
			v-bind="$attrs"
			@input="$emit('update:val', $event.target.value)"
			required
		/>
	</div>
</template>

<style lang="scss" scoped></style>
