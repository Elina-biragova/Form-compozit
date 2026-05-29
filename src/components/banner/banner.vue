<template>
	<section class="banner">
		<div class="banner__wrapper container">
			<p class="banner__subTitle">Формкомпозит</p>
			<h1 class="compozit__title">Производство несущих и крепёжных систем</h1>
			<div class="banner__media g-flex">
				<div class="banner__media-wrap">
					<div class="banner__media-num">
						<p>01</p> <p>/</p> <p>03</p>
					</div>
					<div class="banner__media-line"></div>
				</div>
				<div class="banner__media-wrap">
					<div class="banner__media-pause">
						<img src="@/assets/svg/compozit-pause.svg">
					</div>
					<div class="banner__media-arrows g-flex">
						<img src="@/assets/svg/compozit-prevArrow.svg">
						<img src="@/assets/svg/compozit-nextArrow.svg">
					</div>
				</div>
			</div>
			<div class="banner__media-line banner__media-line-mob"></div>
		</div>
	</section>
</template>

<style lang="scss" scoped>
	@use "banner.scss"
</style>