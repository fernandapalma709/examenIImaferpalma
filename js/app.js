var $$ = Dom7;

var app = new Framework7({
    id: 'com.app',
    root: '#app', 
    theme: 'md',  
    
    view: {
        pushState: true, 
        stackPages: true 
    },
    
    cache: false,
    cacheDuration: 0,
    modalTitle: 'Order',
    
    panel: {
        swipe: true, 
    },
    
    routes: [
        {
            path: '/home/',
            url: 'index.html',
            name: 'home',
        },
        {
            path: '/categories/',
            url: 'categories.html', 
            name: 'categories',
        }
    ],
    
    popup: { closeOnEscape: true, backdrop: false },
    sheet: { closeOnEscape: true },
    popover: { closeOnEscape: true },
    actions: { closeOnEscape: true }
});

var mainView = app.views.create('.view-main', {
    url: '/'
});

$$(document).on('click', '.panel-close', function () {
    app.panel.close();
});
