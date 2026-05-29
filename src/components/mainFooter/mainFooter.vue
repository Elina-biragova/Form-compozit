<template>
	<footer class="mainFooter">
		<div class="container">
			<div class="mainfooter__wrap g-flex">
				<a href="#" class="mainFooter__logo">
					<img src="@/assets/svg/compozit-footerLogo.svg" alt="Лого">
				</a>
				<div class="mainFooter__info">
					<a class="mainFooter__tel" href="tel:+74952155512">+7 (495) 21-555-12</a>
					<a class="mainFooter__email" href="mailto:info@formcomposite.ru">info@formcomposite.ru</a>
				</div>
			</div>
			<div class="mainfooter__line"></div>
			<div class="mainfooter__wrap">
				<div class="mainfooter__lists">
					<div class="mainfooter__navigation">
						<h4 class="mainfooter__navigation-title">НАВИГАЦИЯ</h4>
						<a href="#" v-for="el in object.navigation">{{ el.name }}</a>
					</div>
					<div class="mainfooter__production">
						<h4 class="mainfooter__production-title">ПРОДУКЦИЯ</h4>
						<a href="#" v-for="el in object.production">{{ el.name }}</a>
					</div>
				</div>
				<div class="mainfooter__company">
					<div class="mainfooter__company-wrap">
						<p class="mainfooter__company-address">ООО «Формкомпозит», 127549, город Москва, улица Бибиревская, дом 2, корпус 1 ИНН: 9715321930, КПП: 771501001, ОГРН: 1187746801230</p>
						<a href="#">Политика конфиденциальности</a>
					</div>
					<div class="mainfooter__company-wrap g-flex">
						<p class="mainFooter__firm">Разработано<span>akcent.agency</span></p>
						<p class="mainFooter__site">© Формкомпозит, 2017</p>
					</div>
				</div>
			</div>
		</div>
	</footer>
</template>

<script setup>
	import { ref } from "vue"
	import { useMainDataStore } from '@/store/mainData.js'
	const object = useMainDataStore()
</script>

<style lang="scss" scoped>
	@use "mainFooter.scss"
</style>