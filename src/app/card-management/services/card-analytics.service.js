(function() {
'use strict';
angular.module('creditCard.management').factory('CardAnalyticsService', ['$http', 'API_CONFIG', function($http, API_CONFIG) {
const service = {
getCardSpend: getCardSpend
};
return service;
function getCardSpend(cardId) {
const url = API_CONFIG.baseUrl + API_CONFIG.endpoints.cardAnalytics.replace(':cardId', cardId);
return $http.get(url).then(response => response.data).catch(error => {
const mockData = {
cardId: cardId,
monthlySpend: 5420.50,
transactionCount: 23,
topCategory: 'Food & Dining',
spendTrend: 'increasing',
categoryBreakdown: [
{category:'Food & Dining',amount:1850,percentage:34},
{category:'Shopping',amount:1200,percentage:22},
{category:'Fuel',amount:980,percentage:18},
{category:'Entertainment',amount:750,percentage:14},
{category:'Utilities',amount:640.50,percentage:12}
]
};
return mockData;
});
}
}]);
})();