<template>
	<section class="news">
		<div class="container">
			<div class="news__titleWrap g-flex">
				<h2 class="news__title">Новости</h2>
				<img src="@/assets/svg/compozit-news-clickImg.svg">
			</div>
			<div class="news__wrap">
				<div class="news__mainItem">
					<h4>Обновлённый каталог продукции 2023</h4>
					<div class="news__item-wrap g-flex">
						<span>01.09.23</span>
						<div class="news__item-arrow">
							<img src="@/assets/svg/compozit-productArrow.svg" alt="→">
						</div>
					</div>
				</div>
				<div class="news__items">
					<div class="news__item" v-for="newItem in object.newsItems">
						<div class="news__item-textWrap">
							<p class="news__item-text">{{ newItem.text }}</p>
							<p class="news__item-subText">{{ newItem.subText }}</p>
						</div>
						<div class="news__item-wrap g-flex">
							<span>{{ newItem.data }}</span>
							<div class="news__item-image">
								<img :src="newItem.arrow" :alt="newItem.arrowAlt">
							</div>
						</div>
					</div>
				</div>
			</div>
			<a class="news__allNews g-flex" href="#">
				<p>Все новости</p>
				<img src="@/assets/svg/compozit-allNews.svg">
			</a>
		</div>
	</section>
</template>

<script setup>
	import { ref } from "vue"
	import { useMainDataStore } from '@/store/mainData.js'
	const object = useMainDataStore()
</script>

<style lang="scss" scoped>
	@use "news.scss"
</style>