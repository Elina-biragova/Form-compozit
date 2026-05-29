<template>
	<section class="tests">
		<div class="container">
			<h2 class="tests__title">Испытания</h2>
			<div class="tests__wrapper">
				<div class="tests__text">
					<div class="tests__items">
						<div class="tests__item" v-for="test in object.tests">
							<h4 class="tests__item-title">{{ test.title }}</h4>
							<span class="tests__item-num">{{ test.num }}</span>
							<div class="tests__item-line"></div>
						</div>
					</div>
					<a class="tests__allTests" href="#">
						<p>Все испытания</p>
						<img src="@/assets/svg/compozit-productArrow.svg">
					</a>
				</div>
				<div class="tests__image">
					<h4 class="tests__image-title">Испытание системы опорных композитных кабельных конструкций</h4>
					<a class="tests__more" href="#">Подробнее об испытании</a>
				</div>
			</div>
			<div class="tests__wrapper-mob">
				<div class="tests__items-mob g-flex" @scroll="onScroll">
					<div class="tests__item-mob" v-for="(testMob, index) in testsMob">
						<p class="tests__item-title-mob">{{ testMob.text }}</p>
						<div class="tests__item-wrap-mob g-flex">
							<div class="tests__item-data-mob">{{ testMob.data }}</div>
							<div class="tests__item-arrow-mob">
								<img :src="testMob.img" :alt="testMob.alt">
							</div>
						</div>
					</div>
				</div>
				<div class="tests__dots g-flex">
			        <div class="tests__dot" v-for="(testMob, index) in testsMob" :class="{ 'active': currentSlide === index }"
			        ></div>
			    </div>
			    <a class="tests__allTests" href="#">
					<p>Все испытания</p>
					<img src="@/assets/svg/compozit-productArrow.svg">
				</a>
			</div>
		</div>
	</section>
</template>

<script setup>
	import { ref } from "vue"
	import { useMainDataStore } from '@/store/mainData.js'
	const object = useMainDataStore()

	import testArrowImg from '@/assets/svg/compozit-productArrow.svg'

	const testsMob = ref([
		{
			text: 'Испытание монтажных систем из нового каталога продукции',
			data: '10.08.23',
			img: testArrowImg,
			alt: '→'
		},
		{
			text: 'Испытание монтажных систем из нового каталога продукции',
			data: '10.08.23',
			img: testArrowImg,
			alt: '→'
		},
		{
			text: 'Испытание монтажных систем из нового каталога продукции',
			data: '10.08.23',
			img: testArrowImg,
			alt: '→'
		},
		{
			text: 'Испытание монтажных систем из нового каталога продукции',
			data: '10.08.23',
			img: testArrowImg,
			alt: '→'
		},
		{
			text: 'Испытание монтажных систем из нового каталога продукции',
			data: '10.08.23',
			img: testArrowImg,
			alt: '→'
		},
	])

	const currentSlide = ref(0);

	const onScroll = (event) =>
	{
	    const container = event.target;
    	const scrollLeft = container.scrollLeft; 
    	const itemWidth = container.offsetWidth;
   
    	currentSlide.value = Math.round(scrollLeft / itemWidth);
	};

</script>

<style lang="scss" scoped>
	@use "tests.scss"
</style>