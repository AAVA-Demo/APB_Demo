(function() {
'use strict';
angular.module('creditCardDashboard').service('DashboardService', ['CreditCardAPI', '$q', function(CreditCardAPI, $q) {
const calculateKPIs = (cards) => {
return {
totalMonthlySpend: cards.reduce((sum, card) => sum + card.monthlySpend, 0),
totalCreditLimit: cards.reduce((sum, card) => sum + card.creditLimit, 0),
totalAvailableCredit: cards.reduce((sum, card) => sum + card.availableCredit, 0),
totalOutstanding: cards.reduce((sum, card) => sum + card.outstandingAmount, 0),
cards: cards
};
};
this.getKPIs = function() {
return CreditCardAPI.fetchAllCards().then(cards => calculateKPIs(cards));
};
}]);
})();