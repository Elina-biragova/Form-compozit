<template>
	<section class="questions">
		<div class="questions__wrapper container g-flex">
			<div class="questions__wrap">
				<img src="@/assets/svg/compozit-questionsImg.svg">
				<div class="questions__titleWrap">
					<h3 class="questions__title">Есть вопросы?</h3>
					<p class="questions__subTitle">Для уточнения любой, интересующей Вас информации, заполните форму обратной связи, и мы обязательно Вам ответим!</p>
				</div>
			</div>
			<p class="questions__subTitle questions__subTitle-mob">Для уточнения любой, интересующей Вас информации, заполните форму обратной связи, и мы обязательно Вам ответим!</p>
			<a class="questions__btn" href="#">Задать вопрос</a>
		</div>
	</section>
</template>

<script setup>
	import { ref } from "vue"
</script>

<style lang="scss" scoped>
	@use "questions.scss"
</style>