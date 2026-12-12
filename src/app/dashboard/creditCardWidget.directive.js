(function() {
    'use strict';
    angular.module('creditCardApp').directive('creditCardWidget', [function() {
        return {
            restrict: 'E',
            scope: {
                card: '<'
            },
            templateUrl: 'src/app/dashboard/creditCardWidget.html',
            link: function(scope, element, attrs) {
                scope.utilizationPercentage = function() {
                    if (!scope.card || !scope.card.creditLimit) return 0;
                    return ((scope.card.creditLimit - scope.card.availableCredit) / scope.card.creditLimit * 100).toFixed(1);
                };
            }
        };
    }]);
})();