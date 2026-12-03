
Game.registerMod('GoldenEagles', {
    init: function () {
        var replacements = {};

        for (var key in locStrings) {
            var value = locStrings[key];

            if (typeof value !== 'string') continue;

            // Behåll uttryck som handlar om golden cookies
            // och spelets namn.
            if (/golden cookie|cookie clicker/i.test(value)) continue;

            if (/cookie/i.test(value)) {
                replacements[key] = value
                    .replace(/cookies/gi, 'Golden Eagles')
                    .replace(/cookie/gi, 'Golden Eagle');
            }
        }

        AddLanguage('EN', 'English', replacements, true);

        Game.Notify(
            'Golden Eagles',
            'Currency renamed successfully!',
            [0, 0]
        );
    }
});
