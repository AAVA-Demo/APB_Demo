(function(){
'use strict';
angular.module('creditCardApp').constant('API_CONFIG',{baseUrl:'/api',endpoints:{cards:'/cards',cardsSummary:'/cards/summary',transactions:'/transactions',monthlyTransactions:'/transactions/monthly-summary',cardTransactions:'/transactions/card',categorySpending:'/analytics/category-spending',monthlyTrends:'/analytics/monthly-trends'}});
})();