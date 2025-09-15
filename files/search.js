document.addEventListener('DOMContentLoaded', function () {
	const searchBtn = document.querySelector('.navigation-icon-search');
	const clearBtn = document.querySelector('.header-bottom-mob-search__clear');
	const searchBlock = document.querySelector('.header-bottom-mob-search');

	if (searchBtn && searchBlock) {
		searchBtn.addEventListener('click', function () {
			if (window.innerWidth > 992) {
				searchBlock.classList.add('search-open');
			}
		});
	}

	if (clearBtn && searchBlock) {
		clearBtn.addEventListener('click', function () {
			if (window.innerWidth > 992) {
				searchBlock.classList.remove('search-open');
			}
		});
	}
});

