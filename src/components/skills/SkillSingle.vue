<script>
export default {
  props: ["skill"],
};
</script>

<template>
  <div
    class="rounded-xl shadow-md hover:shadow-xl cursor-pointer mb-10 sm:mb-0 bg-secondary-light dark:bg-ternary-dark transition-all duration-300 hover:-translate-y-2 border border-slate-100 dark:border-slate-800"
  >
    <div class="text-center px-4 py-8">
      <div class="mb-4 text-indigo-500 dark:text-indigo-400 transform transition-transform duration-300 hover:scale-110">
        <i :class="skill.icon" class="text-5xl inline-block"></i>
      </div>
      <p
        class="font-general-semibold text-xl text-ternary-dark dark:text-ternary-light font-bold"
      >
        {{ skill.name }}
      </p>
    </div>
  </div>
</template>

<style >
.card {
  position: relative;
  width: 190px;
  height: 254px;
  background-color: #000;
  display: flex;
  flex-direction: column;
  justify-content: end;
  padding: 12px;
  gap: 12px;
  border-radius: 8px;
  cursor: pointer;
  color: white;
}

.card::before {
  content: "";
  position: absolute;
  inset: 0;
  left: -5px;
  margin: auto;
  width: 200px;
  height: 264px;
  border-radius: 10px;
  background: linear-gradient(-45deg, #e81cff 0%, #40c9ff 100%);
  z-index: -10;
  pointer-events: none;
  transition: all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}

.card::after {
  content: "";
  z-index: -1;
  position: absolute;
  inset: 0;
  background: linear-gradient(-45deg, #fc00ff 0%, #00dbde 100%);
  transform: translate3d(0, 0, 0) scale(0.95);
  filter: blur(20px);
}

.card:hover::after {
  filter: blur(30px);
}

.card:hover::before {
  transform: rotate(-90deg) scaleX(1.34) scaleY(0.77);
}
</style>
