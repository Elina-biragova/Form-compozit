import { defineStore } from 'pinia'
import { ref } from 'vue'

import imgPartner1 from '@/assets/svg/compozit-partner1.svg';
import imgPartner2 from '@/assets/svg/compozit-partner2.svg';
import imgPartner3 from '@/assets/svg/compozit-partner3.svg';
import imgPartner4 from '@/assets/svg/compozit-partner4.svg';
import imgPartner5 from '@/assets/svg/compozit-partner5.svg';
import imgProduct1 from "@/assets/images/compozit-product1.png";
import imgProduct2 from "@/assets/images/compozit-product2.png";
import imgProduct3 from "@/assets/images/compozit-product3.png";
import imgProduct4 from "@/assets/images/compozit-product4.png";
import imgProduct5 from "@/assets/images/compozit-product5.png";
import imgProduct6 from "@/assets/images/compozit-product6.png";
import productArrow from "@/assets/svg/compozit-productArrow.svg";
import newsArrow from '@/assets/svg/compozit-productArrow.svg';

export const useMainDataStore = defineStore('mainData', () => {

    const items = ref([
        { title: 'Проекты', },
        { title: 'Испытания', },
        { title: 'Карьера', },
        { title: 'Новости', },
        { title: 'Проектировщику', },
        { title: 'Контакты', },
    ])

    const partners = ref([
        {
            image: imgPartner1,
            alt: 'партнер'
        },
        {
            image: imgPartner2,
            alt: 'партнер'
        },
        {
            image: imgPartner3,
            alt: 'партнер'
        },
        {
            image: imgPartner4,
            alt: 'партнер'
        },
        {
            image: imgPartner5,
            alt: 'партнер'
        }
    ])

    const products = ref([
        {
            image: imgProduct1,
            text: 'Композитные кабельные лотки',
            arrow: productArrow,
            altArrow: '→'
        },
        {
            image: imgProduct2,
            text: 'Крепежные изделия',
            arrow: productArrow,
            altArrow: '→'
        },
        {
            image: imgProduct3,
            text: 'Композитные монтажные системы',
            arrow: productArrow,
            altArrow: '→'
        },
        {
            image: imgProduct4,
            text: 'Высоковольтные кабельные крепления',
            arrow: productArrow,
            altArrow: '→'
        },
        {
            image: imgProduct5,
            text: 'Настилы',
            arrow: productArrow,
            altArrow: '→'
        },
        {
            image: imgProduct6,
            text: 'Анкерный крепеж',
            arrow: productArrow,
            altArrow: '→'
        }
    ])
    const tests = ref([
        {
            title: 'Испытание монтажных систем из нового каталога продукции',
            num: '10.08.2023'
        },
        {
            title: 'Испытание системы опорных композитных кабельных конструкций',
            num: '14.06.2022'
        },
        {
            title: 'Испытание кабельных монтажных систем №2',
            num: '23.04.2022'
        },
        {
            title: 'Испытание кабельных монтажных систем №1',
            num: '12.01.2022'
        },
        {
            title: 'Испытание монтажных систем из нового каталога продукции'
        },
    ])
    const navigation = ref([
        { name: 'О компании', },
        { name: 'Проекты', },
        { name: 'Продукция', },
        { name: 'Испытания', },
        { name: 'Карьера', },
        { name: 'Новости', },
        { name: 'Документация', },
        { name: 'Проектировщику', },
        { name: 'Контакты', }
    ])
    const production = ref([
        { name: 'Композитные кабельные лотки', },
        { name: 'Композитные монтажные системы', },
        { name: 'Крепежные изделия', },
        { name: 'Высоковольтные кабельные крепления', },
        { name: 'Анкерный крепеж', },
        { name: 'Настилы', },
    ])
    const newsItems = ref([
        {
            text: 'Обновлённый каталог продукции 2023',
            subText: 'Мы рады сообщить, что компания "Формкомпозит" успешно испытала систему опорных композитных кабельных конструкций согласно ГОСТ 52868-2007!',
            data: '01.09.23',
            arrow: newsArrow,
            arrowAlt: '→'
        },
        {
            text: 'Успешное завершение испытаний по ГОСТ 52868-2007',
            subText: 'Мы рады сообщить, что компания "Формкомпозит" успешно испытала систему опорных композитных кабельных конструкций согласно ГОСТ 52868-2007!',
            data: '29.03.2022',
            arrow: newsArrow,
            arrowAlt: '→'
        },
        {
            text: 'Успешное завершение испытаний по ГОСТ 52868-2007',
            subText: 'Мы рады сообщить, что компания "Формкомпозит" успешно испытала систему опорных композитных кабельных конструкций согласно ГОСТ 52868-2007!',
            data: '04.08.2022',
            arrow: newsArrow,
            arrowAlt: '→'
        },
        {
            text: 'Формкомпозит теперь на YouTube!',
            subText: 'Мы рады сообщить, об открытии официального канала компании "Формкомпозит" на платформе видео-хостинга YouTube',
            data: '04.08.2022',
            arrow: newsArrow,
            arrowAlt: '→'
        },
        {
            text: 'Запуск производства монтажного страт-профиля',
            data: '04.08.2022',
            arrow: newsArrow,
            arrowAlt: '→'
        }
    ])

    return { items, partners, products, tests, navigation, production, newsItems }
})