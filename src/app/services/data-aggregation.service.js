angular.module('creditCardApp').service('dataAggregationService', ['creditCardDataFactory', 'kpiCalculationService', '$q', function(creditCardDataFactory, kpiCalculationService, $q) {
this.fetchCreditCardData = function() {
const deferred = $q.defer();
creditCardDataFactory.getCreditCards().then(function(cards) {
const kpis = kpiCalculationService.calculateKPIs(cards);
deferred.resolve({cards: cards, kpis: kpis});
}, function(error) {
deferred.reject(error);
});
return deferred.promise;
};
}]);