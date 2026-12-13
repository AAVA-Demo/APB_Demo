(function(){
'use strict';
angular.module('creditCardApp').constant('API_CONFIG',{BASE_URL:'https://api.creditcard.demo',ENDPOINTS:{CARDS:'/api/cards',CARDS_SUMMARY:'/api/cards/summary',TRANSACTIONS_MONTHLY:'/api/transactions/monthly',ANALYTICS_SPENDING:'/api/analytics/spending',CARD_ANALYTICS:'/api/cards/:cardId/analytics'}});
})();