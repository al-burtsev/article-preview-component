const tooltip = document.querySelector('#tooltip')
const tooltipAnchor = document.querySelector('#tooltip-anchor')

const showTooltip = () => {
    tooltipAnchor?.classList.add('share-btn--active')
    tooltip.classList.remove('hidden')
}

const hideTooltip = () => {
    tooltip.classList.add('hidden')
    tooltipAnchor?.classList.remove('share-btn--active')
}

tooltipAnchor?.addEventListener('mousedown', e => e.preventDefault());

tooltipAnchor?.addEventListener('click', () => {
    if (tooltipAnchor?.classList.contains('share-btn--active')) {
        hideTooltip()
        return
    }
    showTooltip()
});

tooltipAnchor.addEventListener('focus', showTooltip)

tooltipAnchor.addEventListener('keydown', ({ key }) => {
    if (key === 'Escape') {
        hideTooltip()
    }
})

document.addEventListener('click', ({ target }) => {
    if (!target.closest('#tooltip') &&
        !target.closest('.tooltip-container')) {
        hideTooltip()
    }
})


const defineTooltipPosition = (boundingClientRect, intersectionRect) => {
    if (boundingClientRect.bottom > intersectionRect.bottom) {
        return 'top'
    } else if (boundingClientRect.right > intersectionRect.right) {
        return 'left'
    } else if (boundingClientRect.left < intersectionRect.left) {
        return 'right'
    } else if (boundingClientRect.top < intersectionRect.top) {
        return 'bottom'
    } else {
        return 'top'
    }
}

const observerOptions = {
    root: document,
    rootMargin: '-20px',
    threshold: 1
}

const observerCallback = (entries) => {
    entries.forEach(({ isIntersecting, boundingClientRect, intersectionRect }) => {

        if (!isIntersecting) {
            tooltip.dataset.position = defineTooltipPosition(boundingClientRect, intersectionRect)
        }
    })
}

const observer = new IntersectionObserver(observerCallback, observerOptions)

observer.observe(tooltip)
