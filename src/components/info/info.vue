<template>
	<section class="info">
		<div class="info__wrapper container g-flex">
			<div class="info__wrap">
				<p class="info__text">Формкомпозит — российская компания, производящая несущие и крепёжные системы из композиционных стеклопластиков методом пултрузии</p>
				<a class="info__btn" href="#">Подробнее о компании</a>
			</div>
			<div class="info__wrap">
				<div class="info__solutions">
					<p class="info__solutions-text">Наши решения подходят для кабельной прокладки и крепления в агрессивных средах, где не справляются даже металл или бетон:</p>
					<ul class="info__list">
						<li>Химическая промышленность</li>
						<li>Энергетическая промышленность</li>
						<li>Металлургическая промышленность</li>
					</ul>
				</div>
				<div class="info__partners g-flex">
					<img class="info__partner" v-for="partner in object.partners" :src="partner.image" :alt="partner.alt">
				</div>
			</div>
			<a class="info__btn info__btn-mob" href="#">Подробнее о компании</a>
		</div>
	</section>
</template>

<script setup>
	import { ref } from "vue"
	import { useMainDataStore } from '@/store/mainData.js'
	const object = useMainDataStore()
</script>

<style lang="scss" scoped>
	@use "info.scss"
</style>