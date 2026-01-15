<script>
export default {
	props: {
		label: {
			type: String,
			default: '',
		},
		textareaIdentifier: {
			type: String,
			default: '',
		},
		val: {
			type: [String, Number],
			default: '',
		},
	},
};
</script>

<template>
	<div>
		<label
			class="block text-lg text-primary-dark dark:text-primary-light mb-2 font-medium"
			:for="textareaIdentifier"
			>{{ label }}</label
		>
		<textarea
			class="w-full px-5 py-2 border border-gray-200 dark:border-secondary-dark rounded-xl text-md bg-secondary-light dark:bg-ternary-dark text-primary-dark dark:text-ternary-light shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all duration-300"
			:id="textareaIdentifier"
			:name="textareaIdentifier"
			:aria-label="textareaIdentifier"
			:placeholder="label"
			v-bind="$attrs"
			@input="$emit('update:val', $event.target.value)"
			cols="14"
			rows="6"
		></textarea>
	</div>
</template>

<style lang="scss" scoped></style>
