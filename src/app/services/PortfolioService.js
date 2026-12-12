angular.module('creditCardApp').service('PortfolioService', ['CardDataService', 'TransactionDataService', 'KPICalculator', '$q', function(CardDataService, TransactionDataService, KPICalculator, $q) {
this.getPortfolioKPIs = function() {
return $q.all({
cards: CardDataService.getCards(),
transactions: TransactionDataService.getRecentTransactions()
}).then(function(result) {
const kpis = KPICalculator.calculate(result.cards, result.transactions);
return {
kpis: kpis,
cards: result.cards
};
}).catch(function(error) {
console.error('Error fetching portfolio data:', error);
return $q.reject(error);
});
};
}]);