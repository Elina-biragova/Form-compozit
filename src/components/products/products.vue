<template>
	<section class="products">
		<div class="container">
			<div class="products__wrap g-flex">
				<h2 class="products__title">Продукция</h2>
				<a class="products__download g-flex" href="#">
					<p>Скачать каталог продукции в PDF</p>
					<img src="@/assets/svg/compozit-downloadСat.svg">
				</a>
			</div>
			<div class="products__items">
				<a class="products__item" v-for="product in object.products" href="#">
					<img :src="product.image">
					<div class="products__item-text g-flex">
						<p>{{ product.text }}</p>
						<img :src="product.arrow" :alt="product.altArrow">
					</div>
				</a>
			</div>
			<a class="products__download products__download-mob g-flex" href="#">
				<p>Скачать каталог продукции в PDF</p>
				<img src="@/assets/svg/compozit-downloadСat.svg">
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
	@use "products.scss"
</style>