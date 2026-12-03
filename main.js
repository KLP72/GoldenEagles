Game.registerMod('GoldenEagles', {
    init: function () {
        setInterval(function () {
            const cookies = document.getElementById('cookies');

            if (cookies && cookies.firstChild) {
                cookies.firstChild.nodeValue =
                    cookies.firstChild.nodeValue.replace(
                        /cookies/gi,
                        'Golden Eagles'
                    );
            }
        }, 500);

        Game.Notify(
            'Golden Eagles',
            'Currency rename active!',
            [0, 0]
        );
    }
});
