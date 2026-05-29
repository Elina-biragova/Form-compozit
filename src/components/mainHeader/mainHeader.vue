<template>
	<header class="mainHeader">
		<div class="container g-flex">
			<a href="/" class="mainHeader__logo">
				<img src="@/assets/svg/compozit-logo.svg" alt="Logo">
			</a>
			<div class="mainHeader__items g-flex">
				<div class="mainHeader__item">
					<a @click="funcShow('company')" href="#">О компании</a>
					<img src="@/assets/svg/compozit-array.svg" :class="{'active': isShow === 'company'}">
					<div class="mainHeader__item-list" :class="{'active': isShow === 'company'}">
						<a href="#">Лицензии</a>
						<a href="#">Сертификаты</a>
					</div>
				</div>
				<div class="mainHeader__item">
					<a @click="funcShow('products')" href="#">Продукция</a>
					<img src="@/assets/svg/compozit-array.svg" :class="{'active': isShow === 'products'}">
					<div class="mainHeader__item-list" :class="{'active': isShow === 'products'}">
						<a href="#">Лицензии</a>
						<a href="#">Сертификаты</a>
						<a href="#">:P</a>
					</div>
				</div>
				<a class="mainHeader__item mainHeader__item-p" href="#" v-for="item in object.items">{{ item.title }}</a>
			</div>
			<div class="mainHeader__wrapper">
				<a class="mainHeader__tel" href="tel:+74952155512">
					<img src="@/assets/svg/compozit-tel.svg">
					<p>+7 (495) 21-555-12</p>
				</a>
				<div class="mainHeader__burger" @click="showBurger" :class="{'active': isShow }">
					<div class="mainHeader__burger-line"></div>
					<div class="mainHeader__burger-line"></div>
				</div>
				<div class="mainHeader__navMenu" :class="{'active': isShow }">
					<div class="mainHeader__items-mob g-flex">
						<div class="mainHeader__item">
							<div class="mainHeader__item-main">
								<a @click="funcShow('company')" href="#">О компании</a>
								<img src="@/assets/svg/compozit-array.svg" :class="{'active': isShow === 'company'}">
							</div>
							<div class="mainHeader__item-list" :class="{'active': isShow === 'company'}">
								<a href="#">Лицензии</a>
								<a href="#">Сертификаты</a>
							</div>
						</div>
						<div class="mainHeader__item">
							<div class="mainHeader__item-main">
								<a @click="funcShow('products')" href="#">Продукция</a>
								<img src="@/assets/svg/compozit-array.svg" :class="{'active': isShow === 'products'}">
							</div>
							<div class="mainHeader__item-list" :class="{'active': isShow === 'products'}">
								<a href="#">Лицензии</a>
								<a href="#">Сертификаты</a>
								<a href="#">:P</a>
							</div>
						</div>
						<a class="mainHeader__item mainHeader__item-p" href="#" v-for="item in object.items">{{ item.title }}</a>
					</div>
					<a class="mainHeader__tel mainHeader__tel-mob" href="tel:+74952155512">
						<img src="@/assets/svg/compozit-tel.svg">
						<p>+7 (495) 21-555-12</p>
					</a>
				</div>
			</div>
		</div>
	</header>
</template>

<script setup>
	import { ref } from "vue"
	import { useMainDataStore } from '@/store/mainData.js'
	const object = useMainDataStore()

	const isShow = ref(null)
	const showBurger = () => { isShow.value = !isShow.value }

	const funcShow = (el) =>
	{
		if (isShow.value === el) { isShow.value = null; }
    	else { isShow.value = el; }
	}
</script>

<style lang="scss">
	@use "mainHeader.scss"
</style>