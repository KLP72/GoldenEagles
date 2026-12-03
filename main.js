
Game.registerMod('GoldenEagles', {
    init: function () {
        AddLanguage('EN', 'English', {
            'cookie': 'Golden Eagle',
            'Cookies': 'Golden Eagles',
            'Cookies in bank:': 'Golden Eagles in bank:',
            'Cookies baked (this ascension):': 'Golden Eagles earned (this ascension):',
            'Cookies baked (all time):': 'Golden Eagles earned (all time):',
            'Cookies forfeited by ascending:': 'Golden Eagles forfeited by ascending:',
            'Cookies per second:': 'Golden Eagles per second:',
            'Raw cookies per second:': 'Raw Golden Eagles per second:',
            'Cookies per click:': 'Golden Eagles per click:',
            'Cookie clicks:': 'Golden Eagle clicks:',
            'Hand-made cookies:': 'Hand-made Golden Eagles:'
        }, true);

        Game.Notify(
            'Golden Eagles',
            'Currency renamed successfully!',
            [0, 0]
        );
    }
});
