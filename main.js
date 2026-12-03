Game.registerMod('GoldenEagles', {
    init: function () {
        AddLanguage('EN', 'English', {
            'Cookies': 'Golden Eagles',
            'cookie': 'Golden Eagle',
            'Cookies in bank:': 'Golden Eagles in bank:',
            'Cookies per second:': 'Golden Eagles per second:'
        }, true);

        Game.Notify(
            'Golden Eagles',
            'Your new mod is working!',
            [0, 0]
        );
    }
});
