import * as bootstrap from 'bootstrap'

window.addEventListener('DOMContentLoaded', () => {

    const navbarShrink = () => {
        const navbarCollapsible = document.querySelector('#mainNav')
        if (!navbarCollapsible) return

        if (window.scrollY === 0) {
            navbarCollapsible.classList.remove('navbar-shrink')
        } else {
            navbarCollapsible.classList.add('navbar-shrink')
        }
    }

    navbarShrink()
    document.addEventListener('scroll', navbarShrink)

    const mainNav = document.querySelector('#mainNav')
    if (mainNav) {
        new bootstrap.ScrollSpy(document.body, {
            target: '#mainNav',
            rootMargin: '0px 0px -40%',
        })
    }

    const navbarToggler = document.querySelector('.navbar-toggler')
    const responsiveNavItems = document.querySelectorAll('#navbarResponsive .nav-link')

    responsiveNavItems.forEach(item => {
        item.addEventListener('click', () => {
            if (navbarToggler && window.getComputedStyle(navbarToggler).display !== 'none') {
                navbarToggler.click()
            }
        })
    })
})
