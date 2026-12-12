(function() {
'use strict';
angular.module('dashboard').service('aggregationService', ['creditCardService', 'kpiCalculationFactory', function(creditCardService, kpiCalculationFactory) {
this.getDashboardData = function(userId) {
return creditCardService.getCreditCards(userId).then(function(cards) {
var kpis = kpiCalculationFactory.calculateKPIs(cards);
return {
kpis: kpis,
cards: cards
};
});
};
}]);
})();