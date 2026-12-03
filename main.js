Game.registerMod('GoldenEagles', {
    init: function () {
        setInterval(function () {
            const el = document.getElementById('cookies');

            if (el && el.firstChild) {
                el.firstChild.nodeValue =
                    el.firstChild.nodeValue.replace(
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
